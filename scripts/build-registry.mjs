import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative } from 'node:path';

const LIB = join('projects', 'angular-ui', 'src', 'lib');
const STYLES = join('projects', 'angular-ui', 'styles');
const OUT = join('dist', 'cli');
const INTERNAL = new Set(['popover', 'theme', 'field-classes', 'i18n']);
const SKIPPED = new Set(['theme']);

const IMPORT = /(?:from|import)\s+'([^']+)'/g;
const ASSET = /(?:templateUrl|styleUrl)\s*:\s*'([^']+)'/g;

function walk(folder) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function toKey(path) {
  return relative(LIB, path).split('\\').join('/');
}

function resolveImport(fromKey, specifier) {
  const target = posix.normalize(posix.join(posix.dirname(fromKey), specifier));
  return target.endsWith('.ts') ? target : `${target}.ts`;
}

export function buildIndex() {
  const keys = walk(LIB)
    .map(toKey)
    .filter((key) => !key.endsWith('.stories.ts') && !SKIPPED.has(key.split('/')[0]));
  const known = new Set(keys);
  const files = {};
  const packages = new Set();

  for (const key of keys) {
    const source = readFileSync(join(LIB, key), 'utf8');
    const needs = new Set();

    if (key.endsWith('.ts')) {
      for (const [, specifier] of source.matchAll(IMPORT)) {
        if (specifier.startsWith('.')) needs.add(resolveImport(key, specifier));
        else if (!key.endsWith('.spec.ts')) packages.add(specifier.split('/').slice(0, specifier.startsWith('@') ? 2 : 1).join('/'));
      }
      for (const [, asset] of source.matchAll(ASSET)) needs.add(posix.normalize(posix.join(posix.dirname(key), asset)));
    }

    for (const need of needs) {
      if (!known.has(need)) throw new Error(`${key} usa ${need}, que no existe`);
    }
    files[key] = { needs: [...needs].sort(), test: key.endsWith('.spec.ts') };
  }

  const components = {};
  for (const key of keys) {
    const [folder] = key.split('/');
    const name = key.includes('/') ? folder : key.replace(/\.ts$/, '');
    if (INTERNAL.has(name) || files[key].test || !key.endsWith('.ts')) continue;
    (components[name] ??= []).push(key);
  }

  return { files, components, packages: [...packages].sort() };
}

function build() {
  const index = buildIndex();
  const cli = JSON.parse(readFileSync(join('cli', 'package.json'), 'utf8'));

  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, 'registry'), { recursive: true });

  for (const key of Object.keys(index.files)) {
    const target = join(OUT, 'registry', 'files', key);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(join(LIB, key), target);
  }
  cpSync(STYLES, join(OUT, 'registry', 'styles'), { recursive: true });
  cpSync(join('cli', 'bin'), join(OUT, 'bin'), { recursive: true });
  cpSync(join('cli', 'src'), join(OUT, 'src'), { recursive: true });
  cpSync('LICENSE', join(OUT, 'LICENSE'));
  cpSync(join('cli', 'README.md'), join(OUT, 'README.md'));

  const version = cli.version;
  writeFileSync(join(OUT, 'registry', 'index.json'), `${JSON.stringify({ version, ...index }, null, 2)}\n`);
  writeFileSync(
    join(OUT, 'package.json'),
    `${JSON.stringify(cli, null, 2)}\n`,
  );

  console.log(`Catálogo ${version}: ${Object.keys(index.components).length} componentes, ${Object.keys(index.files).length} archivos.`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  if (!existsSync(LIB)) throw new Error('Ejecuta este script desde la raíz del repositorio');
  build();
}
