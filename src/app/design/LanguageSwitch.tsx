import NextLink from "next/link";
import { useRouter } from "next/router";

const languages = [
  { locale: "cs", short: "CZ", name: "Čeština" },
  { locale: "en", short: "EN", name: "English (prices in EUR)" },
];

/** Přepínač jazyka: zůstane na stejné stránce. */
export function LanguageSwitch() {
  const router = useRouter();
  const active = router.locale === "en" ? "en" : "cs";
  return (
    <div role="group" aria-label={active === "en" ? "Language" : "Jazyk"} className="flex shrink-0 items-center rounded-full border border-[#101014]/15 bg-white p-0.5 shadow-sm">
      {languages.map((l) => (
        <NextLink key={l.locale} href={router.asPath} locale={l.locale} hrefLang={l.locale} lang={l.locale} title={l.name} aria-label={`${l.short}, ${l.name}`} aria-current={active === l.locale ? "true" : undefined} scroll={false}
          className={`flex h-10 min-w-11 items-center justify-center rounded-full px-2.5 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${active === l.locale ? "bg-[#101014] text-white" : "text-[#52525b] hover:text-[#101014]"}`}>
          {l.short}
        </NextLink>
      ))}
    </div>
  );
}
