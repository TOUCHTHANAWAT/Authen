export const locales = ["th", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "th";

export const isLocale = (
  value: unknown
): value is Locale =>
  typeof value === "string" &&
  (locales as readonly string[]).includes(value);