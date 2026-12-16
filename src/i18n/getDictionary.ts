import en from "./dictionaries/en.json";
import type { Locale } from "./config";

/** English is the source of truth: every key the site uses lives in en.json. */
export type Dictionary = typeof en;

type DeepPartial<T> = T extends readonly unknown[] ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

/**
 * Fills keys missing from a translation with the English text, so a page can
 * ship in English first and be translated key by key in id.json later.
 * Arrays are replaced whole, never merged item by item.
 */
function withFallback<T>(base: T, override: DeepPartial<T> | undefined): T {
  if (override === undefined) return base;
  if (Array.isArray(base) || typeof base !== "object" || base === null) return override as T;
  const out = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
    out[key] = withFallback((base as Record<string, unknown>)[key], value as DeepPartial<unknown>);
  }
  return out as T;
}

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => en,
  id: () =>
    import("./dictionaries/id.json").then((m) => withFallback<Dictionary>(en, m.default as DeepPartial<Dictionary>)),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

/** Fills {placeholders} in a dictionary string. */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
