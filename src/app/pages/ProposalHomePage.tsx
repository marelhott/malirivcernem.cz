import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "react-router";
import { ArrowRightIcon, CalculatorIcon, PhoneIcon, PlusIcon } from "@heroicons/react/24/outline";
import { SITE } from "../seo/site";
import { trackConversion } from "@/lib/analytics";

const builder = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2Fac4f22b6755541c6871d8f6adda59355%2F${id}`;

const services = [
  { slug: "malovani-bytu", title: "Byty a domy", desc: "Od jednoho pokoje po celý rodinný dům.", price: "od 85 Kč/m²", image: "/YuSeW8kAj7srJw931dYFVht6BY.avif" },
  { slug: "malovani-pred-prodejem", title: "Před prodejem nebo pronájmem", desc: "Neutrální odstíny, hotovo obvykle za 1–2 dny.", price: "od 80 Kč/m²", image: builder("6f785ac818cd4504aa3ddbdcc553358c") },
  { slug: "malovani-kancelari", title: "Kanceláře", desc: "I o víkendu a mimo pracovní dobu.", price: "od 75 Kč/m²", image: "/optimized-safe/office.webp" },
  { slug: "malovani-svj", title: "Chodby a schodiště pro SVJ", desc: "Po etapách, aby dům mohl dál fungovat.", price: "cena podle prohlídky", image: "/svj/stazeny-soubor-4.jpeg" },
  { slug: "komercni-objekty", title: "Restaurace, penziony, hotely", desc: "S co nejmenším omezením provozu.", price: "cena podle prohlídky", image: "/kavarna/stazeny-soubor-20.jpeg" },
  { slug: "dekorativni-sterky", title: "Dekorativní stěrky", desc: "Betonový vzhled, limewash i originální malby.", price: "od 850 Kč/m²", image: "/optimized-safe/home/deco-2.webp" },
];

const flatPrices = [
  ["1+kk", "od 5 500 Kč"],
  ["2+kk", "od 8 500 Kč"],
  ["3+kk nebo 3+1", "od 12 000 Kč"],
  ["4+kk a větší", "spočítáme individuálně"],
];

const steps = [
  { title: "Spočítáte si cenu a pošlete poptávku", text: "V kalkulačce vyplníte pár údajů. Ozveme se telefonicky nebo e-mailem, obvykle do 24 hodin." },
  { title: "Přijedeme a vymalujeme", text: "Zakryjeme nábytek, opravíme drobné nedostatky zdí a vymalujeme bez chaosu kolem vás." },
  { title: "Společně projdeme výsledek", text: "Doladíme detaily a až potom zakázku uzavřeme a vystavíme fakturu." },
];

const reviews = [
  { text: "Profesionální přístup od začátku do konce. Precizně dodrželi termín a po sobě uklidili.", name: "Ing. Martin Krejčí", role: "předseda SVJ, Praha 7" },
  { text: "Hledali jsme spolehlivou firmu pro celou kancelář. Skvělá práce – rychle, čistě a za férovou cenu.", name: "Petra Novotná", role: "office manager" },
  { text: "Dekorativní stěrka v obýváku předčila naše očekávání.", name: "Tomáš a Lucie Dvořákovi", role: "byt, Praha 5" },
];

const faq = [
  ["Musím před malováním vystěhovat nábytek?", "Ne. Nábytek většinou přesuneme doprostřed místnosti a zakryjeme. Z polic a stěn prosím předem ukliďte osobní věci a dekorace."],
  ["Jak dlouho trvá výmalba bytu?", "Většinu bytů vymalujeme za jeden až dva dny, záleží na rozsahu."],
  ["Jak rychle můžete nastoupit?", "Podle aktuální vytíženosti. Často dokážeme nabídnout i expresní termín."],
  ["Kde pracujete?", "V Praze 1 až 10, Praze-západ a Praze-východ."],
];

const wrap = "mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10";
const h2 = "text-[32px] leading-[1.08] tracking-[-0.03em] font-medium text-[#101014] md:text-[48px] text-balance";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";
const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] ${focus}`;
const secondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#101014]/20 bg-white px-6 text-[15px] font-semibold text-[#101014] transition-colors hover:border-[#101014]/50 ${focus}`;

const call = (placement: string) => () => trackConversion("phone_clicked", { placement });

function Compare() {
  const [pos, setPos] = useState(50);
  const sizes = "(min-width: 1320px) 1240px, 100vw";
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] md:aspect-[16/9] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#2563eb]">
      <Image src="/cernosice/stazeny-soubor-9.jpeg" alt="Obývací pokoj po vymalování" fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src="/cernosice/stazeny-soubor-8.jpeg" alt="Stejný pokoj před vymalováním" fill sizes={sizes} className="object-cover" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1.5 text-[13px] font-semibold text-white">Před</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#101014]">Po</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[18px] text-[#101014] shadow-md" aria-hidden="true">↔</span>
      </div>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Porovnání před a po vymalování"
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}

export default function ProposalHomePage() {
  // Kulaté tlačítko se schová, dokud jsou vidět tlačítka v úvodu nebo v závěru, aby je nepřekrývalo.
  const [ctaVisible, setCtaVisible] = useState(true);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCtaVisible(visible.size > 0);
    });
    document.querySelectorAll("[data-cta]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white pt-[88px] text-[#101014]" style={{ fontFamily: "'Manrope', var(--font-sans)" }}>
      <div className="border-y border-[#101014]/8 text-[13px] text-[#52525b]">
        <div className={`${wrap} flex min-h-11 items-center justify-between gap-4`}>
          <ul className="flex gap-6">
            <li>Praha a okolí</li>
            <li className="hidden md:block">Víkendy po domluvě</li>
            <li className="hidden lg:block">Po práci uklidíme</li>
          </ul>
          <p className="whitespace-nowrap">
            <a href={`tel:${SITE.phoneE164}`} onClick={call("proposal_strip")} className={`inline-flex min-h-11 items-center font-semibold text-[#101014] ${focus}`}>{SITE.phoneDisplay}</a>
            <span className="hidden sm:inline">, denně 7–22</span>
          </p>
        </div>
      </div>

      {/* Úvod: nadpis stojí na prázdné stěně fotografie */}
      <section className={`${wrap} pt-3 md:pt-5`} aria-labelledby="hero-title">
        <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-[#f3ece4] lg:block lg:aspect-[16/9] lg:max-h-[calc(100svh-180px)] lg:min-h-[560px] lg:w-full">
          <div className="relative aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto">
            <Image src="/optimized-safe/hero/hero-man-window.webp" alt="Malíř v černém tričku s válečkem v čerstvě vymalovaném pražském bytě" fill priority sizes="(min-width: 1320px) 1240px, 100vw" className="object-cover object-[68%_50%] lg:object-[70%_50%]" />
          </div>
          <div className="relative p-6 md:p-10 lg:flex lg:h-full lg:w-[52%] lg:flex-col lg:justify-center lg:p-10 lg:pr-0 xl:p-14 xl:pr-0">
            <h1 id="hero-title" className="text-[40px] font-medium leading-[1.02] tracking-[-0.04em] text-balance md:text-[56px] lg:text-[46px] xl:text-[68px]">
              Vymalováno čistě. Často za jediný den.
            </h1>
            <p className="mt-5 max-w-[34ch] text-[17px] leading-relaxed text-[#3f3f46] lg:max-w-[29ch] xl:max-w-[32ch]">
              Byty, domy a společné prostory v Praze. Zakryjeme nábytek, opravíme drobnosti a uklidíme po sobě.
            </p>
            <div data-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/kalkulacka" className={primary}>Spočítat cenu</Link>
              <a href={`tel:${SITE.phoneE164}`} onClick={call("proposal_hero")} className={secondary}><PhoneIcon className="h-4 w-4" aria-hidden="true" />Zavolat</a>
            </div>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4 md:py-10">
          {[["30+", "let zkušeností"], ["1000+", "hotových zakázek"], ["98 %", "spokojených klientů"], ["24 h", "do odpovědi na poptávku"]].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[14px] text-[#52525b]">{label}</dt>
              <dd className="text-[30px] font-medium tracking-[-0.03em] md:text-[40px]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="services-title">
        <div className="mb-8 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="services-title" className={h2}>Co vymalujeme</h2>
          <p className="max-w-[40ch] text-[15px] leading-relaxed text-[#52525b]">Ceny jsou orientační. Přesnou potvrdíme podle stavu zdí.</p>
        </div>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/sluzby/${s.slug}`} className={`group block rounded-[20px] ${focus}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f5f6f8]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#52525b]">{s.desc}</p>
                <div className="mt-3 flex items-center justify-between border-t border-[#101014]/10 pt-3">
                  <span className="text-[17px] font-medium">{s.price}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f2f4] transition-colors group-hover:bg-[#2563eb] group-hover:text-white" aria-hidden="true"><ArrowRightIcon className="h-4 w-4" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="compare-title">
        <h2 id="compare-title" className={`${h2} mb-3`}>Ze staveniště obývák</h2>
        <p className="mb-8 max-w-[52ch] text-[16px] leading-relaxed text-[#52525b]">Rodinný dům v Černošicích. Posuňte dělicí čáru a porovnejte stav před a po.</p>
        <Compare />
        <Link to="/realizace" className={`mt-6 ${secondary}`}>Další realizace</Link>
      </section>

      <section className="bg-[#f5f6f8] py-14 md:py-24" aria-labelledby="price-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20`}>
          <div>
            <h2 id="price-title" className={h2}>Kolik stojí vymalovat byt</h2>
            <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-[#52525b]">Cena závisí na velikosti, stavu zdí a přípravných pracích. V kalkulačce ji spočítáte pro svůj byt.</p>
            <Link to="/kalkulacka" className={`mt-6 ${primary}`}>Spočítat cenu</Link>
          </div>
          <dl className="rounded-[20px] bg-white px-5 md:px-8">
            {flatPrices.map(([size, price]) => (
              <div key={size} className="flex items-baseline justify-between gap-4 border-b border-[#101014]/10 py-5 last:border-b-0">
                <dt className="text-[17px]">{size}</dt>
                <dd className="text-right text-[18px] font-semibold md:text-[22px]">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} py-14 md:py-24`} aria-labelledby="steps-title">
        <h2 id="steps-title" className={`${h2} mb-8 md:mb-12`}>Jak to probíhá</h2>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[48px_1fr] gap-x-3 border-t border-[#101014]/10 py-7 md:grid-cols-[96px_2fr_3fr] md:gap-x-6 md:py-9">
              <span className="text-[22px] text-[#52525b]" aria-hidden="true">{`0${i + 1}`}</span>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-balance md:text-[24px]">{s.title}</h3>
              <p className="col-start-2 mt-2 max-w-[60ch] text-[16px] leading-relaxed text-[#52525b] md:col-start-3 md:mt-0">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="reviews-title">
        <h2 id="reviews-title" className={`${h2} mb-8 md:mb-12`}>Co říkají klienti</h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col justify-between gap-6 border-t-2 border-[#101014] pt-5">
                <blockquote className="text-[20px] leading-snug tracking-[-0.01em]">„{r.text}“</blockquote>
                <figcaption className="text-[14px] text-[#52525b]"><strong className="block text-[#101014]">{r.name}</strong>{r.role}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} grid gap-8 py-12 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-20`} aria-labelledby="faq-title">
        <h2 id="faq-title" className={h2}>Časté otázky</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q} className="group border-b border-[#101014]/10">
              <summary className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                {q}
                <PlusIcon className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="max-w-[60ch] pb-5 text-[16px] leading-relaxed text-[#52525b]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-24 pt-8`} aria-labelledby="cta-title">
        <div className="rounded-[24px] bg-[#101014] px-6 py-12 text-white md:px-14 md:py-16">
          <h2 id="cta-title" className="max-w-[18ch] text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-balance md:text-[48px]">Pošlete nám, co chcete vymalovat</h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-white/75">Ozveme se obvykle do 24 hodin a domluvíme termín.</p>
          <div data-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/kalkulacka" className={primary}>Spočítat cenu</Link>
            <a href={`tel:${SITE.phoneE164}`} onClick={call("proposal_footer_cta")} className={secondary}>{SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>

      {!ctaVisible && <Link to="/kalkulacka" aria-label="Spočítat cenu v kalkulačce" className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#101014] text-white shadow-lg ${focus}`}>
        <CalculatorIcon className="h-6 w-6" aria-hidden="true" />
      </Link>}
    </div>
  );
}
