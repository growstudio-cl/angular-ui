import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

export const CONFIG_FILE = 'angular-ui.json';
const DEFAULT_DIR = 'src/app/ui';
const DEFAULT_CSS = 'src/styles.css';
const STYLE_FILES = ['theme.css', 'angular-ui.css'];
const ALWAYS = ['field-classes.ts'];
const TAILWIND_IMPORT = /^@import\s+['"]tailwindcss['"].*$/m;

const HELP = `Uso: npx @growstudio/angular-ui <comando> [opciones]

Comandos
  init                 Prepara el proyecto: crea ${CONFIG_FILE} y agrega los estilos
  add <nombres...>     Copia componentes y lo que necesitan a tu proyecto
  list                 Muestra los componentes y cuáles ya tienes
  diff [nombres...]    Muestra qué archivos cambiaste respecto del catálogo

Opciones
  --dir <carpeta>      Carpeta de los componentes (init). Por defecto: ${DEFAULT_DIR}
  --css <archivo>      Hoja de estilos global (init). Por defecto: ${DEFAULT_CSS}
  --all                Agrega todos los componentes (add)
  --overwrite          Reemplaza los archivos que ya existen (add, y los estilos en init)
  --with-tests         Copia también las pruebas (add)
  -h, --help           Muestra esta ayuda
  -v, --version        Muestra la versión`;

export function defaultRegistry() {
  return join(dirname(fileURLToPath(import.meta.url)), '..', 'registry');
}

export function loadRegistry(folder) {
  return { folder, ...JSON.parse(readFileSync(join(folder, 'index.json'), 'utf8')) };
}

export function resolveFiles(registry, names, { withTests = false } = {}) {
  const unknown = names.filter((name) => !registry.components[name]);
  if (unknown.length) throw new UserError(`No existe: ${unknown.join(', ')}. Usa "list" para ver los nombres.`);

  const pending = names.flatMap((name) => registry.components[name]);
  if (withTests) {
    const folders = new Set(names);
    pending.push(...Object.keys(registry.files).filter((key) => registry.files[key].test && folders.has(key.split('/')[0])));
  }
  pending.push(...ALWAYS.filter((key) => registry.files[key]));

  const seen = new Set();
  while (pending.length) {
    const key = pending.pop();
    if (seen.has(key)) continue;
    seen.add(key);
    pending.push(...registry.files[key].needs);
  }
  return [...seen].sort();
}

export class UserError extends Error {}

function readConfig(cwd) {
  const path = join(cwd, CONFIG_FILE);
  if (!existsSync(path)) throw new UserError(`No encontré ${CONFIG_FILE}. Ejecuta primero "npx @growstudio/angular-ui init".`);
  return JSON.parse(readFileSync(path, 'utf8'));
}

function readPackages(cwd) {
  const path = join(cwd, 'package.json');
  if (!existsSync(path)) return new Set();
  const manifest = JSON.parse(readFileSync(path, 'utf8'));
  return new Set(Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }));
}

function cssImportPath(cssFile, target) {
  const path = posix.relative(posix.dirname(cssFile), target);
  return path.startsWith('.') ? path : `./${path}`;
}

function init(cwd, registry, options, log) {
  if (!existsSync(join(cwd, 'angular.json'))) throw new UserError('Esta carpeta no parece un proyecto Angular: falta angular.json.');

  const config = existsSync(join(cwd, CONFIG_FILE))
    ? readConfig(cwd)
    : { dir: options.dir ?? DEFAULT_DIR, css: options.css ?? DEFAULT_CSS };
  writeFileSync(join(cwd, CONFIG_FILE), `${JSON.stringify({ version: registry.version, ...config }, null, 2)}\n`);
  log(`✓ ${CONFIG_FILE}`);

  for (const file of STYLE_FILES) {
    const source = readFileSync(join(registry.folder, 'styles', file));
    const target = join(cwd, config.dir, 'styles', file);
    const shown = posix.join(config.dir, 'styles', file);

    if (!existsSync(target)) {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, source);
      log(`✓ ${shown}`);
    } else if (readFileSync(target).equals(source)) {
      log(`· ${shown} ya está al día`);
    } else if (options.overwrite) {
      writeFileSync(target, source);
      log(`↻ ${shown}`);
    } else {
      log(`· ${shown} es distinto del catálogo, no lo toqué (usa --overwrite para reemplazarlo)`);
    }
  }

  const cssPath = join(cwd, config.css);
  const css = existsSync(cssPath) ? readFileSync(cssPath, 'utf8') : '';
  const line = `@import '${cssImportPath(config.css, posix.join(config.dir, 'styles', 'angular-ui.css'))}';`;
  if (css.includes(line)) {
    log(`· ${config.css} ya importa los estilos`);
  } else {
    const match = css.match(TAILWIND_IMPORT);
    const next = match
      ? css.replace(match[0], `${match[0]}\n${line}`)
      : `@import 'tailwindcss';\n${line}\n${css ? `\n${css}` : ''}`;
    mkdirSync(dirname(cssPath), { recursive: true });
    writeFileSync(cssPath, next);
    log(`✓ ${config.css}`);
  }

  const packages = readPackages(cwd);
  const missing = ['tailwindcss', '@tailwindcss/postcss'].filter((name) => !packages.has(name));
  if (missing.length) log(`\n! Falta instalar: npm install ${missing.join(' ')}`);
  log(`\nListo. Agrega componentes con: npx @growstudio/angular-ui add button`);
}

function add(cwd, registry, names, options, log) {
  const config = readConfig(cwd);
  const wanted = options.all ? Object.keys(registry.components) : names;
  if (!wanted.length) throw new UserError('Indica qué componentes agregar, por ejemplo: add button input');

  const files = resolveFiles(registry, wanted, { withTests: options['with-tests'] });
  const summary = { created: 0, same: 0, kept: 0, replaced: 0 };

  for (const key of files) {
    const source = readFileSync(join(registry.folder, 'files', key));
    const target = join(cwd, config.dir, key);
    const shown = posix.join(config.dir, key);

    if (!existsSync(target)) {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, source);
      summary.created++;
      log(`✓ ${shown}`);
    } else if (readFileSync(target).equals(source)) {
      summary.same++;
    } else if (options.overwrite) {
      writeFileSync(target, source);
      summary.replaced++;
      log(`↻ ${shown}`);
    } else {
      summary.kept++;
      log(`· ${shown} tiene cambios tuyos, no lo toqué (usa --overwrite para reemplazarlo)`);
    }
  }

  const packages = readPackages(cwd);
  const missing = registry.packages.filter((name) => !packages.has(name));
  if (missing.length) log(`\n! Falta instalar: npm install ${missing.join(' ')}`);

  log(
    `\n${summary.created} creados, ${summary.same} iguales, ${summary.kept} sin tocar${summary.replaced ? `, ${summary.replaced} reemplazados` : ''}.`,
  );
  return summary;
}

function installed(cwd, config, registry, name) {
  return registry.components[name].every((key) => existsSync(join(cwd, config.dir, key)));
}

function list(cwd, registry, log) {
  const config = existsSync(join(cwd, CONFIG_FILE)) ? readConfig(cwd) : null;
  log(`Componentes de @growstudio/angular-ui ${registry.version}\n`);
  for (const name of Object.keys(registry.components).sort()) {
    const mark = config && installed(cwd, config, registry, name) ? '✓' : ' ';
    log(`  ${mark} ${name}`);
  }
}

function diff(cwd, registry, names, log) {
  const config = readConfig(cwd);
  const targets = names.length ? names : Object.keys(registry.components).filter((name) => installed(cwd, config, registry, name));
  const changed = resolveFiles(registry, targets).filter((key) => {
    const target = join(cwd, config.dir, key);
    return existsSync(target) && !readFileSync(target).equals(readFileSync(join(registry.folder, 'files', key)));
  });

  if (!changed.length) log('Tus archivos son iguales a los del catálogo.');
  else log(`Archivos distintos del catálogo ${registry.version}:\n${changed.map((key) => `  ${posix.join(config.dir, key)}`).join('\n')}`);
  return changed;
}

export function run(argv, { cwd = process.cwd(), registryDir = defaultRegistry(), log = console.log } = {}) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      dir: { type: 'string' },
      css: { type: 'string' },
      all: { type: 'boolean' },
      overwrite: { type: 'boolean' },
      'with-tests': { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  });
  const registry = loadRegistry(registryDir);
  const [command, ...names] = positionals;
  const root = resolve(cwd);

  if (values.version) return log(registry.version);
  if (values.help || !command) return log(HELP);
  if (command === 'init') return init(root, registry, values, log);
  if (command === 'add') return add(root, registry, names, values, log);
  if (command === 'list') return list(root, registry, log);
  if (command === 'diff') return diff(root, registry, names, log);
  throw new UserError(`Comando desconocido: ${command}\n\n${HELP}`);
}

