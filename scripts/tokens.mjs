import { readFileSync } from 'node:fs';

export const root = new URL('../', import.meta.url);
export const read = (path, encoding = 'utf8') => readFileSync(new URL(path, root), encoding);
export const tokens = JSON.parse(read('tokens/design-tokens.json'));

/** Yields [name, value] for every token below `group`, e.g. ["space-4", "1rem"]. */
export function* walk(group, prefix = []) {
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$')) continue;
    if ('$value' in node) yield [[...prefix, key].join('-'), node.$value];
    else yield* walk(node, [...prefix, key]);
  }
}

/** Follows "{color.ink.900}" references to the final value. */
export function resolve(value) {
  const path = /^\{(.+)\}$/.exec(value)?.[1];
  if (!path) return value;
  const node = path.split('.').reduce((current, key) => current?.[key], tokens);
  if (!node || !('$value' in node)) throw new Error(`Unknown token reference: ${value}`);
  return resolve(node.$value);
}

export const theme = (mode) =>
  Object.fromEntries([...walk(tokens.theme[mode])].map(([name, value]) => [name, resolve(value)]));

/** Every non-color token as [name, value]. Raw colors are internal: apps only get roles. */
export const scales = Object.keys(tokens)
  .filter((group) => group !== 'color' && group !== 'theme')
  .flatMap((group) => [...walk(tokens[group], [group])]);
