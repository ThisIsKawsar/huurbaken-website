import nl from './nl';
import en from './en';
import type { Lang } from './routes';

export * from './routes';
export type { Dict } from './nl';

const dicts = { nl, en };

export const useT = (lang: Lang) => dicts[lang];

/** Replace {placeholders} in a string. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
