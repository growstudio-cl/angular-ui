import { COLOR_GROUPS, readColors } from './palette';

describe('color palette page', () => {
  it('reads each color with a readable value', () => {
    const css = `@theme static {
      --color-ink: black;
      --color-line: var(--color-zinc-200);
      --radius-xl: 14px;
    }`;

    expect(readColors(css)).toEqual([
      { name: 'ink', value: 'black' },
      { name: 'line', value: 'zinc-200' },
    ]);
  });

  it('reads the light and dark values separately', () => {
    const css = `@theme static {
      --color-ink: black;
    }
    .dark {
      --color-ink: white;
    }`;

    expect(readColors(css)).toEqual([{ name: 'ink', value: 'black' }]);
    expect(readColors(css, 'dark')).toEqual([{ name: 'ink', value: 'white' }]);
  });

  it('lists every color only once', () => {
    const names = COLOR_GROUPS.flatMap((group) => group.names);

    expect(new Set(names).size).toBe(names.length);
  });
});
