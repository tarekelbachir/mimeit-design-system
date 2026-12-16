import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { read, root, scales, theme } from './tokens.mjs';

const pkg = JSON.parse(read('package.json'));
const modes = { light: theme('light'), dark: theme('dark') };
const HEADER = 'Generated from tokens/design-tokens.json. Do not edit.';
const DARK = ":root[data-theme='dark'], :root.dark, :root.ion-palette-dark";

const write = (path, content) => {
  const url = new URL(path, root);
  mkdirSync(dirname(fileURLToPath(url)), { recursive: true });
  writeFileSync(url, content);
};
const block = (selector, entries) =>
  `${selector} {\n${entries.map(([name, value]) => `  --${name}: ${value};`).join('\n')}\n}\n`;
const toCss = (value) => {
  if (!Array.isArray(value)) return value;
  return typeof value[0] === 'number' ? `cubic-bezier(${value.join(', ')})` : value.join(', ');
};
const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (from, to, amount) =>
  `#${toRgb(from).map((c, i) => Math.round(c + (toRgb(to)[i] - c) * amount).toString(16).padStart(2, '0')).join('')}`;
const camel = (name) => name.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const pascal = (name) => camel(`-${name}`);

rmSync(new URL('dist/', root), { recursive: true, force: true });

// ── Web: variables, then optional layers ────────────────────────────────────
const colors = (mode) => Object.entries(modes[mode]).map(([name, value]) => [`mime-color-${name}`, value]);
const tokensCss = `/* ${HEADER} */\n${block(':root', [
  ...scales.map(([name, value]) => [`mime-${name}`, toCss(value)]),
  ...colors('light'),
])}\n${block(DARK, colors('dark'))}
:root { color-scheme: light; }
${DARK} { color-scheme: dark; }
`;
write('dist/tokens.css', tokensCss);
for (const layer of ['fonts', 'base', 'components']) write(`dist/${layer}.css`, read(`css/${layer}.css`));

// ── Tailwind v4 (names match shadcn/ui) ─────────────────────────────────────
const tailwind = {
  background: 'bg', foreground: 'text',
  card: 'surface', 'card-foreground': 'text',
  popover: 'surface', 'popover-foreground': 'text',
  primary: 'action', 'primary-foreground': 'on-action',
  secondary: 'energy', 'secondary-foreground': 'on-energy',
  muted: 'surface-sunken', 'muted-foreground': 'text-muted',
  accent: 'surface-sunken', 'accent-foreground': 'text',
  destructive: 'danger', 'destructive-foreground': 'on-danger',
  success: 'success', 'success-foreground': 'on-success',
  border: 'outline-control', input: 'outline-control', ring: 'focus',
  'text-accent': 'text-accent', 'text-success': 'text-success', 'text-danger': 'text-danger',
};
write('dist/tailwind.css', `/* ${HEADER} Import after "tailwindcss" and tokens.css. */
${block('@theme inline', [
  ...Object.entries(tailwind).map(([name, role]) => [`color-${name}`, `var(--mime-color-${role})`]),
  ['font-sans', 'var(--mime-font-body)'],
  ['font-display', 'var(--mime-font-display)'],
  ['radius-md', 'var(--mime-radius-control)'],
  ['radius-lg', 'var(--mime-radius-card)'],
])}`);

// ── Ionic 8 ─────────────────────────────────────────────────────────────────
const ionicColors = {
  primary: ['action', 'on-action'], secondary: ['energy', 'on-energy'], tertiary: ['energy', 'on-energy'],
  success: ['success', 'on-success'], warning: ['action', 'on-action'], danger: ['danger', 'on-danger'],
  light: ['surface-sunken', 'text'], medium: ['text-muted', 'bg'], dark: ['text', 'bg'],
};
const ionic = (mode) => {
  const c = modes[mode];
  const palette = Object.entries(ionicColors).flatMap(([name, [fill, on]]) => [
    [`ion-color-${name}`, c[fill]],
    [`ion-color-${name}-rgb`, toRgb(c[fill]).join(', ')],
    [`ion-color-${name}-contrast`, c[on]],
    [`ion-color-${name}-contrast-rgb`, toRgb(c[on]).join(', ')],
    [`ion-color-${name}-shade`, mix(c[fill], '#000000', 0.12)],
    [`ion-color-${name}-tint`, mix(c[fill], '#ffffff', 0.1)],
  ]);
  const steps = Array.from({ length: 19 }, (_, i) => (i + 1) * 50).flatMap((step) => [
    [`ion-background-color-step-${step}`, mix(c.bg, c.text, step / 1000)],
    [`ion-text-color-step-${step}`, mix(c.text, c.bg, step / 1000)],
  ]);
  return [
    ['ion-background-color', c.bg], ['ion-background-color-rgb', toRgb(c.bg).join(', ')],
    ['ion-text-color', c.text], ['ion-text-color-rgb', toRgb(c.text).join(', ')],
    ['ion-card-background', c.surface], ['ion-item-background', c.surface], ['ion-toolbar-background', c.bg],
    ...palette, ...steps,
  ];
};
const IONIC_DARK = ':root.ion-palette-dark, :root.ion-palette-dark.ios, :root.ion-palette-dark.md';
write('dist/ionic.css', `/* ${HEADER} Import after Ionic's own CSS and tokens.css. */
${block(':root', [['ion-font-family', 'var(--mime-font-body)'], ...ionic('light')])}
${block(IONIC_DARK, ionic('dark'))}
${block(':root.ion-palette-dark ion-modal', [['ion-background-color', modes.dark.bg], ['ion-toolbar-background', modes.dark.bg]])}`);

// ── TypeScript / JavaScript ─────────────────────────────────────────────────
const groups = {};
for (const [name, value] of scales) {
  const [group, ...rest] = name.split('-');
  (groups[group] ??= {})[camel(rest.join('-'))] = toCss(value);
}
const color = Object.fromEntries(
  Object.entries(modes).map(([mode, roles]) => [mode, Object.fromEntries(Object.entries(roles).map(([k, v]) => [camel(k), v]))]),
);
const union = (keys) => keys.map((key) => JSON.stringify(key)).join(' | ');
write('dist/index.js', `// ${HEADER}\nexport const tokens = ${JSON.stringify({ color, ...groups }, null, 2)};\n`);
write('dist/index.d.ts', `// ${HEADER}
export type ThemeMode = 'light' | 'dark';
export type ColorRole = ${union(Object.keys(color.light))};
export declare const tokens: {
  readonly color: Readonly<Record<ThemeMode, Readonly<Record<ColorRole, string>>>>;
${Object.entries(groups).map(([group, values]) => `  readonly ${group}: Readonly<Record<${union(Object.keys(values))}, string>>;`).join('\n')}
};
`);

// ── Unity package. Packages installed from git need .meta files with stable ids. ──
const meta = (path, importer) => write(`${path}.meta`, `fileFormatVersion: 2
guid: ${createHash('md5').update(`com.mimeit.design/${path}`).digest('hex')}
${importer}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
`);
const DEFAULT = 'DefaultImporter:\n  externalObjects: {}';
const MONO = 'MonoImporter:\n  externalObjects: {}\n  serializedVersion: 2\n  defaultReferences: []\n  executionOrder: 0\n  icon: {instanceID: 0}';
const USS = 'ScriptedImporter:\n  internalIDToNameTable: []\n  externalObjects: {}\n  serializedVersion: 2';
const USS_TAIL = '  script: {fileID: 12385, guid: 0000000000000000e000000000000000, type: 0}\n  disableValidation: 0\n';

write('dist/unity/package.json', `${JSON.stringify({
  name: 'com.mimeit.design',
  version: pkg.version,
  displayName: 'Mime It Design',
  description: 'Mime It colors and measures for Unity, generated from the shared design tokens.',
  unity: '2022.3',
}, null, 2)}\n`);
meta('dist/unity/package.json', 'PackageManifestImporter:\n  externalObjects: {}');
meta('dist/unity/Runtime', `folderAsset: yes\n${DEFAULT}`);

write('dist/unity/Runtime/MimeIt.Design.asmdef', `${JSON.stringify({ name: 'MimeIt.Design', rootNamespace: 'MimeIt.Design', autoReferenced: true }, null, 2)}\n`);
meta('dist/unity/Runtime/MimeIt.Design.asmdef', 'AssemblyDefinitionImporter:\n  externalObjects: {}');

const rgba = (hex) => `new Color32(${toRgb(hex).join(', ')}, 255)`;
const roles = Object.keys(modes.light);
write('dist/unity/Runtime/MimeColors.cs', `// ${HEADER}
using UnityEngine;

namespace MimeIt.Design
{
    /// <summary>Mime It color roles. Use <see cref="Light"/> or <see cref="Dark"/>.</summary>
    public sealed class MimeColors
    {
${roles.map((role) => `        public Color ${pascal(role)} { get; private set; }`).join('\n')}

        private MimeColors() { }

${Object.entries(modes).map(([mode, c]) => `        public static readonly MimeColors ${pascal(mode)} = new MimeColors
        {
${roles.map((role) => `            ${pascal(role)} = ${rgba(c[role])},`).join('\n')}
        };`).join('\n\n')}
    }
}
`);
meta('dist/unity/Runtime/MimeColors.cs', MONO);

// USS has no rem or clamp(): keep fixed rem sizes as px and leave fluid ones to the app.
const ussScales = scales
  .filter(([, value]) => typeof value === 'string' && /^[\d.]+(rem|px)$/.test(value))
  .map(([name, value]) => [`mime-${name}`, value.endsWith('rem') ? `${parseFloat(value) * 16}px` : value]);
write('dist/unity/Runtime/MimeTokens.uss', `/* ${HEADER} Add the mime-dark class to the root element for the dark theme. */
${block(':root', [...ussScales, ...colors('light')])}
${block('.mime-dark', colors('dark'))}`);
write('dist/unity/Runtime/MimeTokens.uss.meta', `fileFormatVersion: 2
guid: ${createHash('md5').update('com.mimeit.design/MimeTokens.uss').digest('hex')}
${USS}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
${USS_TAIL}  unsupportedSelectorAction: 0
`);

// ── Assets and preview ──────────────────────────────────────────────────────
cpSync(new URL('assets/', root), new URL('dist/assets/', root), { recursive: true });
const layers = ['fonts', 'base', 'components'].map((layer) => read(`css/${layer}.css`)).join('\n');
const font = `data:font/ttf;base64,${read('assets/fonts/Bangers-Regular.ttf', 'base64')}`;
write('dist/preview.html', read('preview/preview.html')
  .replace('/* @styles */', () => `${tokensCss}\n${layers}`.replace('./assets/fonts/Bangers-Regular.ttf', font))
  .replace('/* @tokens */', () => `const TOKENS = ${JSON.stringify({ ...modes, scales })};`)
  .replaceAll('<!-- @logo -->', () => read('assets/logo.svg')));

console.log(`Built @mimeit/design-system ${pkg.version}`);
