import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PALETTE =
  /(?<![\w-])(?:text|bg|border(?:-[trblxy])?|ring|outline|fill|stroke|from|to|via|accent|caret|decoration)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})(?![\w-])/g;
const LITERAL = /(?<![&\w])#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])|\bbg-\[#/g;

const THEME = join('projects', 'angular-ui', 'styles', 'theme.css');
const PALETTE_FILE = join('projects', 'angular-ui', 'src', 'lib', 'theme', 'palette.ts');

const files = ['projects/angular-ui', 'docs', '.storybook']
  .flatMap((folder) => readdirSync(folder, { recursive: true }).map((file) => join(folder, file)))
  .filter((file) => /\.(ts|html|css|mdx)$/.test(file) && file !== THEME && !file.endsWith('palette.spec.ts') && !file.includes('manager'));

const problems = files.flatMap((file) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .flatMap((line, index) =>
      [...line.matchAll(PALETTE), ...line.matchAll(LITERAL)].map((match) => `${file}:${index + 1}  ${match[0]}`),
    ),
);

const palette = readFileSync(PALETTE_FILE, 'utf8');
const undocumented = [...readFileSync(THEME, 'utf8').matchAll(/--color-([\w-]+):/g)]
  .map(([, name]) => name)
  .filter((name) => !palette.includes(`'${name}'`));

if (problems.length) console.error(`Colores fuera de theme.css:\n${problems.join('\n')}`);
if (undocumented.length) console.error(`Colores sin documentar en palette.ts: ${undocumented.join(', ')}`);
if (problems.length || undocumented.length) process.exit(1);
