/** Pevný kurz pro anglickou verzi: ČNB 22. 12. 2026 (24,435 Kč/€), zaokrouhleno. */
export const CZK_PER_EUR = 24.4;

type Lang = "cs" | "en";
const nbsp = "\u00a0";
const group = (n: number, separator: string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator);

/** Celková cena. V angličtině v celých eurech. */
export function money(czk: number, lang: Lang): string {
  if (lang === "cs") return `${group(czk, nbsp)}${nbsp}Kč`;
  const eur = czk / CZK_PER_EUR;
  return `€${group(eur > 100000 ? Math.round(eur / 1000) * 1000 : Math.round(eur), ",")}`;
}

/** Sazba za m². V angličtině zaokrouhlená na 10 centů. */
export function rate(czk: number, lang: Lang): string {
  if (lang === "cs") return `${czk}${nbsp}Kč`;
  return `€${(Math.round((czk / CZK_PER_EUR) * 10) / 10).toFixed(2)}`;
}
