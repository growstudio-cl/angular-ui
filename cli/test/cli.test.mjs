import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, before, beforeEach, describe, it } from 'node:test';

import { loadRegistry, resolveFiles, run, UserError } from '../src/cli.mjs';

const REGISTRY = join('dist', 'cli', 'registry');
const { version: VERSION } = JSON.parse(readFileSync(join('cli', 'package.json'), 'utf8'));
let project;
let output;

function cli(...args) {
  output = [];
  return run(args, { cwd: project, registryDir: REGISTRY, log: (line) => output.push(line) });
}

const read = (path) => readFileSync(join(project, path), 'utf8');

before(() => execFileSync('node', ['scripts/build-registry.mjs']));

beforeEach(() => {
  project = mkdtempSync(join(tmpdir(), 'angular-ui-'));
  writeFileSync(join(project, 'angular.json'), '{}');
  writeFileSync(join(project, 'package.json'), JSON.stringify({ dependencies: { '@angular/core': '22' } }));
  writeFileSync(join(project, 'styles.css'), "@import 'tailwindcss';\n\nbody {}\n");
});

afterEach(() => rmSync(project, { recursive: true, force: true }));

describe('registry', () => {
  const registry = loadRegistry(REGISTRY);

  it('pulls in what a component needs, and only that', () => {
    const files = resolveFiles(registry, ['select']);

    assert.ok(files.includes('select/select.html'));
    assert.ok(files.includes('field-error/field-error.ts'));
    assert.ok(files.includes('popover/anchored-panel.ts'));
    assert.ok(files.includes('field-classes.ts'));
    assert.ok(!files.some((file) => file.startsWith('button/')));
    assert.ok(!files.some((file) => file.endsWith('.spec.ts')));
  });

  it('takes a single shared file instead of a whole folder', () => {
    const files = resolveFiles(registry, ['sheet']);

    assert.ok(files.includes('dialog/modal-base.ts'));
    assert.ok(!files.includes('dialog/dialog.ts'));
  });

  it('adds tests only when asked', () => {
    assert.ok(resolveFiles(registry, ['button'], { withTests: true }).includes('button/button.spec.ts'));
  });

  it('every file it points to exists', () => {
    for (const key of Object.keys(registry.files)) assert.ok(existsSync(join(REGISTRY, 'files', key)), key);
  });
});

describe('init', () => {
  it('writes the config and the styles, and imports them after Tailwind', () => {
    cli('init', '--css', 'styles.css');

    assert.deepEqual(JSON.parse(read('angular-ui.json')), { version: VERSION, dir: 'src/app/ui', css: 'styles.css' });
    assert.ok(existsSync(join(project, 'src/app/ui/styles/theme.css')));
    assert.match(read('styles.css'), /^@import 'tailwindcss';\n@import '\.\/src\/app\/ui\/styles\/angular-ui\.css';/);
    assert.ok(output.some((line) => line.includes('npm install tailwindcss @tailwindcss/postcss')));
  });

  it('can run twice without duplicating the import', () => {
    cli('init', '--css', 'styles.css');
    cli('init');

    assert.equal(read('styles.css').match(/angular-ui\.css/g).length, 1);
  });

  it('keeps your styles unless you ask to overwrite them', () => {
    cli('init', '--css', 'styles.css');
    const theme = join(project, 'src/app/ui/styles/theme.css');
    writeFileSync(theme, '/* mío */');

    cli('init');
    assert.equal(readFileSync(theme, 'utf8'), '/* mío */');
    assert.ok(output.some((line) => line.includes('theme.css') && line.includes('--overwrite')));

    cli('init', '--overwrite');
    assert.notEqual(readFileSync(theme, 'utf8'), '/* mío */');
    assert.ok(output.some((line) => line.startsWith('↻') && line.includes('theme.css')));
    assert.equal(read('styles.css').match(/angular-ui\.css/g).length, 1);
  });

  it('refuses a folder that is not an Angular project', () => {
    rmSync(join(project, 'angular.json'));
    assert.throws(() => cli('init'), UserError);
  });
});

describe('add', () => {
  beforeEach(() => cli('init', '--css', 'styles.css', '--dir', 'src/ui'));

  it('copies a component with its dependencies into the chosen folder', () => {
    cli('add', 'button');

    assert.ok(existsSync(join(project, 'src/ui/button/button.ts')));
    assert.ok(existsSync(join(project, 'src/ui/spinner/spinner.ts')));
    assert.ok(!existsSync(join(project, 'src/ui/button/button.spec.ts')));
  });

  it('keeps your changes unless you ask to overwrite them', () => {
    cli('add', 'button');
    const file = join(project, 'src/ui/button/button.ts');
    writeFileSync(file, '// mío');

    cli('add', 'button');
    assert.equal(readFileSync(file, 'utf8'), '// mío');
    assert.ok(output.some((line) => line.includes('--overwrite')));

    cli('add', 'button', '--overwrite');
    assert.notEqual(readFileSync(file, 'utf8'), '// mío');
  });

  it('warns about missing packages and unknown names', () => {
    cli('add', 'input');
    assert.ok(output.some((line) => line.includes('@angular/forms')));

    assert.throws(() => cli('add', 'boton'), /No existe: boton/);
  });

  it('needs init first', () => {
    rmSync(join(project, 'angular-ui.json'));
    assert.throws(() => cli('add', 'button'), /init/);
  });
});

describe('list and diff', () => {
  beforeEach(() => cli('init', '--css', 'styles.css'));

  it('marks what is installed and reports edited files', () => {
    cli('add', 'badge');
    cli('list');
    assert.ok(output.includes('  ✓ badge'));
    assert.ok(output.includes('    button'));

    cli('diff');
    assert.equal(output[0], 'Tus archivos son iguales a los del catálogo.');

    writeFileSync(join(project, 'src/app/ui/badge/badge.ts'), '// cambio');
    assert.deepEqual(cli('diff'), ['badge/badge.ts']);
  });
});
