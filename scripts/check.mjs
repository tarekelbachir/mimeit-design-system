import { read, scales, theme } from './tokens.mjs';

const TEXT = 4.5;
const SHAPE = 3;
const pairs = [
  ...['bg', 'surface', 'surface-sunken'].flatMap((bg) => [
    ...['text', 'text-muted', 'text-accent', 'text-success', 'text-danger'].map((fg) => [fg, bg, TEXT]),
    ['focus', bg, SHAPE],
    ['outline-control', bg, SHAPE],
  ]),
  ...['action', 'energy', 'success', 'danger'].map((fill) => [`on-${fill}`, fill, TEXT]),
  ['text', 'wave', TEXT],
];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const problems = [];
for (const mode of ['light', 'dark']) {
  const colors = theme(mode);
  for (const [fg, bg, minimum] of pairs) {
    const ratio = contrast(colors[fg], colors[bg]);
    if (ratio < minimum) problems.push(`${mode}: ${fg} on ${bg} is ${ratio.toFixed(2)}, needs ${minimum}`);
  }
}

if (Object.keys(theme('light')).join() !== Object.keys(theme('dark')).join()) {
  problems.push('light and dark must define the same roles in the same order');
}

const defined = new Set([
  ...Object.keys(theme('light')).map((name) => `mime-color-${name}`),
  ...scales.map(([name]) => `mime-${name}`),
]);
const used = new Set();
for (const file of ['css/base.css', 'css/components.css']) {
  const css = read(file);
  for (const [, name] of css.matchAll(/--([\w-]+)\s*:/g)) defined.add(name);
  for (const [, name] of css.matchAll(/var\(--([\w-]+)/g)) {
    used.add(name);
    if (!defined.has(name)) problems.push(`${file}: --${name} is not defined`);
  }
  for (const [hex] of css.matchAll(/#[0-9a-f]{3,8}\b/gi)) problems.push(`${file}: raw color ${hex}, use a role token`);
}

for (const name of defined) if (!used.has(name)) problems.push(`--${name} is defined but never used`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${pairs.length * 2} color pairs pass, every CSS variable is defined and used, no raw colors.`);
