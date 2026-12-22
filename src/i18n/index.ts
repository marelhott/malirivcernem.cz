import EN from "./en.json";
import { money, rate } from "../lib/money";

export type Locale = "cs" | "en";

// Stránky se vykreslují synchronně, jazyk se nastaví na začátku vykreslení v _app.
let current: Locale = "cs";
export const setLocale = (locale?: string) => { current = locale === "en" ? "en" : "cs"; };
export const getLocale = (): Locale => current;

const dictionary = EN as Record<string, string>;
const fill = (text: string) =>
  text.replace(/\{eur:(\d+)\}/g, (_, czk) => (Number(czk) < 2000 ? rate(Number(czk), "en") : money(Number(czk), "en")));

/** Český text je klíčem; anglická verze je v en.json (nebo jako druhý argument). */
export function tr(cs: string, en?: string): string {
  if (current !== "en") return cs;
  return fill(en ?? dictionary[cs] ?? cs);
}

/** Data definovaná mimo komponentu se vyhodnotí zvlášť pro každý jazyk. */
export function perLocale<T extends object>(factory: () => T): T {
  const cache: Partial<Record<Locale, T>> = {};
  const value = () => (cache[current] ??= factory());
  const before = current;
  current = "cs";
  const base = value();
  current = before;
  return new Proxy(base, {
    get(_, key) {
      const target = value() as any;
      const member = target[key];
      return typeof member === "function" ? member.bind(target) : member;
    },
  });
}
