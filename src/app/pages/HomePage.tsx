import { getLocale, tr, perLocale } from "../../i18n";
import { webPrice } from "@/lib/pricing";
import { useEffect, useState } from "react";
import { CountUp, Reveal } from "../design/motion";
import { Compare, Estimator, HeroPhotos, Projects } from "../design/Interactive";
import { focus, primary, secondary, wrap } from "../design/ui";
import { Band, SectionHead, display, serif } from "../design/design";
import Image from "next/image";
import { Link } from "react-router";
import { ArrowRightIcon, BoltIcon, CalculatorIcon, ClockIcon, HomeIcon, MinusIcon, PaintBrushIcon, PhoneIcon, PlusIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { SITE } from "../seo/site";
import { trackConversion } from "@/lib/analytics";

const builder = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2Fac4f22b6755541c6871d8f6adda59355%2F${id}`;

const services = perLocale(() => ([
  { slug: "malovani-bytu", tag: tr("Rezidenční"), title: tr("Malování bytů a domů"), desc: tr("Kompletní malování bytů a rodinných domů – rychle, čistě a bez starostí."), price: tr("od 85 Kč/m² stěn"), image: "/YuSeW8kAj7srJw931dYFVht6BY.avif" },
  { slug: "malovani-pred-prodejem", tag: tr("Osobní"), title: tr("Malování před prodejem nebo pronájmem"), desc: tr("Rychlé malování, které pomůže byt či dům připravit na prodej nebo nový pronájem."), price: tr("od 85 Kč/m² stěn"), image: builder("6f785ac818cd4504aa3ddbdcc553358c") },
  { slug: "malovani-kancelari", tag: tr("Komerční"), title: tr("Malování kanceláří a komerčních prostor"), desc: tr("Profesionální malování kanceláří a dalších pracovních prostor, i mimo pracovní dobu."), price: tr("od 85 Kč/m² stěn"), image: "/optimized-safe/office.webp" },
  { slug: "komercni-objekty", tag: tr("Komerční"), title: tr("Malování restaurací, penzionů a menších hotelů"), desc: tr("Malování pokojů i společných prostor s minimálním omezením provozu."), price: tr("cena podle prohlídky"), image: builder("777a96af1fb9479da463a4976a62771f") },
  { slug: "malovani-svj", tag: tr("Odborné"), title: tr("Malování společných prostor domů (SVJ)"), desc: tr("Chodby, schodiště a další prostory bytových domů – od přípravy zdí až po finální úklid."), price: tr("cena podle prohlídky"), image: builder("b9f6d6ba78a64aac8ceef99230e436ae") },
  { slug: "dekorativni-sterky", tag: "Design", title: tr("Dekorativní úprava zdí"), desc: tr("Designové úpravy stěn – betonové stěrky, limewash i originální malby."), price: tr("od 850 Kč/m²"), image: builder("ef84eec608ae45b68efe710c13fa7d1a") },
]));

const reasons = perLocale(() => ([
  { title: tr("Specializujeme se na interiéry"), text: tr("Byty, domy, chodby SVJ i menší komerční prostory. Přijedeme připraveni na běžnou i náročnější zakázku.") },
  { title: tr("Cenu znáte předem"), text: tr("Přes kalkulačku získáte rychlou orientační cenu. Když je zakázka specifická, vše si potvrdíme osobně bez zbytečných překvapení.") },
  { title: tr("Rychlý nástup i víkendy"), text: tr("Když spěcháte, hledáme nejbližší možný termín. Umíme se přizpůsobit domácnosti i provozu firmy bez zbytečného zdržení.") },
]));

const details: Record<string, string[]> = perLocale(() => ({
  "malovani-bytu": [tr("Zakrytí nábytku a podlah"), tr("Tmelení, broušení, penetrace"), tr("Poradenství s barvami zdarma")],
  "malovani-pred-prodejem": [tr("Přemalování výrazných barev"), tr("Drobné opravy a zatmelení"), tr("Byt připravený na prohlídky")],
  "malovani-kancelari": [tr("Plán s ohledem na provoz"), tr("Korporátní barvy"), tr("Pojištění odpovědnosti do 5 mil. Kč")],
  "malovani-svj": [tr("Etapy v obydleném domě"), tr("Koordinace s výborem"), tr("Fotodokumentace")],
  "komercni-objekty": [tr("Společné prostory i pokoje"), tr("Etapová realizace"), tr("Fotodokumentace")],
  "dekorativni-sterky": [tr("Microcement a beton ciré"), tr("Benátský štuk"), tr("Vzorky a vizualizace zdarma")],
}));

const techniques = perLocale(() => ([
  ["Microcement", tr("Stěny, podlahy i koupelny bez spár.")],
  [tr("Benátský štuk"), tr("Hladký, hluboký lesk ve více vrstvách.")],
  [tr("Betonový efekt"), tr("Surový vzhled betonu bez bourání.")],
  [tr("Metalické povrchy"), tr("Perleťové a kovové odstíny na akcentní stěnu.")],
  [tr("Malby a tapetové motivy"), tr("Krajiny, květiny a originální motivy na míru.")],
]));

const team = perLocale(() => ([
  ["marek", "Marek", "zakladatel"], ["albert", "Albert", tr("malíř")], ["vincent", "Vincent", tr("malíř")], ["lenka", "Lenka", "koordinace"], ["pavel", "Pavel", tr("malíř")],
]));

const history = perLocale(() => ([
  ["~1995", tr("Marek začíná s malbou.")],
  ["~2015", tr("Vzniká rodinná firma Malíři v černém.")],
  ["2018", tr("Přidávají se synové Albert a Vincent.")],
  ["2020", tr("Tým doplňují Lenka a Pavel.")],
  ["2023", tr("Překonáváme 1500 dokončených zakázek.")],
  ["2026", tr("Online kalkulačka a digitální procesy.")],
]));

const flatPrices = perLocale(() => ([
  ["1+kk, 30 m²", webPrice(30, {}, getLocale())],
  ["2+kk, 50 m²", webPrice(50, {}, getLocale())],
  ["3+kk, 75 m²", webPrice(75, {}, getLocale())],
  [tr("4+kk a větší"), tr("spočítáme individuálně")],
]));

const steps = perLocale(() => ([
  { title: tr("Spočítáte si cenu a pošlete poptávku"), text: tr("V kalkulačce vyplníte pár údajů. Ozveme se telefonicky nebo e-mailem, obvykle do 24 hodin."), you: tr("Plochu, stav zdí a termín.") },
  { title: tr("Potvrdíme cenu a termín"), text: tr("U specifických zakázek se přijedeme podívat. Probereme barvy a domluvíme, kdy začneme."), you: tr("Ukážete nám prostor.") },
  { title: tr("Zakryjeme a připravíme"), text: tr("Zakryjeme nábytek a podlahy, opravíme praskliny a díry, podle potřeby napenetrujeme."), you: tr("Uklidíte osobní věci z polic a stěn.") },
  { title: tr("Vymalujeme"), text: tr("Malujeme kvalitními barvami. Běžný byt zvládneme často za jeden den."), you: tr("Nic, jen počkáte.") },
  { title: tr("Uklidíme, projdeme a předáme"), text: tr("Společně zkontrolujeme výsledek, doladíme detaily a až potom zakázku uzavřeme."), you: tr("Zkontrolujete a zaplatíte fakturu.") },
]));

const reviews = perLocale(() => ([
  { text: tr("Profesionální přístup od začátku do konce. Precizně dodrželi termín a po sobě uklidili."), name: "Ing. Martin Krejčí", role: tr("předseda SVJ, Praha 7") },
  { text: tr("Hledali jsme spolehlivou firmu pro celou kancelář. Skvělá práce – rychle, čistě a za férovou cenu."), name: tr("Petra Novotná"), role: "office manager" },
  { text: tr("Dekorativní stěrka v obýváku předčila naše očekávání. Výsledek vypadá jako z designového časopisu."), name: tr("Tomáš a Lucie Dvořákovi"), role: "byt, Praha 5" },
  { text: tr("Spolupracujeme opakovaně. Vždy precizní práce, dodržení harmonogramu a perfektní komunikace."), name: "Jakub Horák", role: "project manager, development" },
]));

const decor = [
  "/optimized-safe/home/deco-1.webp", "/optimized-safe/home/deco-2.webp", "/optimized-safe/home/deco-3.webp",
  "https://cdn.builder.io/api/v1/image/assets%2Fcb820ce0540248488dff0352bdbc18eb%2F45daeaf8447042f7babe540d7bf198f5",
];

const link = (to: string, text: string) => <Link to={to} className="text-[#2563eb] underline underline-offset-4">{text}</Link>;

const faq: [string, React.ReactNode][] = perLocale(() => ([
  [tr("Musím před malováním vystěhovat nábytek?"), tr("Nábytek většinou přesuneme doprostřed místnosti a vše pečlivě zakryjeme. Prosíme ale, aby před naším příjezdem byly z polic, skříněk a stěn uklizené osobní věci a dekorace. Díky tomu můžeme s přípravou prostoru začít hned a práce proběhne rychleji.")],
  [tr("Jak dlouho trvá výmalba bytu?"), tr("Většinu bytů zvládneme vymalovat během jednoho až dvou dnů. Záleží na rozsahu zakázky. Rádi se přijedeme na byt podívat a vše s vámi probereme osobně.")],
  [tr("Jak rychle můžete nastoupit na zakázku?"), tr("Termín závisí na aktuální vytíženosti, ale často dokážeme nabídnout i expresní termín.")],
  [tr("Co a kde nejčastěji malujeme?"), <>{tr("Nejčastěji realizujeme")}{" "}{link("/sluzby/malovani-bytu", tr("malování bytů a pokojů"))}, {link("/sluzby/malovani-kancelari", tr("malování kanceláří"))}{tr(", zakázky pro")}{" "}{link("/sluzby/malovani-svj", tr("SVJ a bytové domy"))} i {link("/sluzby/dekorativni-sterky", tr("dekorativní stěrky"))}{tr(". Pracujeme v Praze 1 až 10, v Praze-západ a Praze-východ. Orientační cenu spočítá")}{" "}{link("/kalkulacka", tr("naše kalkulačka"))}{" "}{tr("a hotové práce najdete v")}{" "}{link("/realizace", tr("ukázkách realizací"))}.</>],
  [tr("Používáte vlastní barvy?"), tr("Ano, používáme kvalitní osvědčené barvy. Pokud máte vlastní preferenci, rádi se přizpůsobíme.")],
  [tr("Pomůžete mi s výběrem barev?"), tr("Ano. Rádi vám pomůžeme vybrat vhodný odstín tak, aby v interiéru dobře fungoval. V případě zájmu dokážeme připravit také jednoduchou vizualizaci.")],
]));

const reasonIcons = [PaintBrushIcon, ShieldCheckIcon, ClockIcon];
const stepImages = [
  "https://cdn.builder.io/api/v1/image/assets%2Fa5554564c4f74e77865d4ed815b30c3c%2Fe13cc55ca0b340e681ebe2d6bb1cc47a",
  "/optimized-safe/hero/hero-woman-window.webp",
  "https://cdn.builder.io/api/v1/image/assets%2Fcb820ce0540248488dff0352bdbc18eb%2Fcb2bd2fa6599496e8a6ec9403b9d57d3",
  "/optimized-safe/hero/hero-man-window.webp",
  "https://cdn.builder.io/api/v1/image/assets%2Fcb820ce0540248488dff0352bdbc18eb%2F0081dd0e872544d6a42580af05fa2101",
];
const faqPhoto = builder("9c2ece810aa148b88d5fdc4f6340d995");
const pricePhoto = "https://cdn.builder.io/api/v1/image/assets%2Fcb820ce0540248488dff0352bdbc18eb%2Fcba28610f57a4490a2d26303bb9db6f6";

const call = (placement: string) => () => trackConversion("phone_clicked", { placement });

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
      <Reveal from="left">
        <div className="relative aspect-[16/15] overflow-hidden rounded-[12px] shadow-[0_24px_60px_-30px_rgba(15,23,42,0.45)]">
          <Image src={faqPhoto} alt={tr("Tým Malířů v černém")} fill sizes="(min-width: 1024px) 660px, 100vw" className="object-cover" />
        </div>
      </Reveal>
      <Reveal from="right">
        {faq.map(([q, a], i) => (
          <div key={q} className="border-b border-[#dbdad9]">
            <h3>
              <button type="button" id={`faq-q-${i}`} aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className={`flex min-h-20 w-full items-center justify-between gap-5 py-5 text-left text-[18px] font-bold tracking-[-0.03em] text-[#0f172a] md:text-[20px] ${focus}`}>
                {q}
                {open === i ? <MinusIcon className="h-4 w-4 shrink-0" aria-hidden="true" /> : <PlusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 motion-reduce:transition-none ${open === i ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden"><p className="pb-7 text-[15px] leading-relaxed text-[#3d3d47]">{a}</p></div>
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

const card = "rounded-[16px] border border-[#0f172a]/8 bg-white shadow-[0_18px_50px_-34px_rgba(15,23,42,0.4)]";

export default function HomePage() {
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
    <div className="overflow-x-clip bg-white pt-[88px] text-[#101014]" style={{ fontFamily: "'Manrope', var(--font-sans)" }}>
      <div className="border-y border-[#101014]/8 text-[13px] text-[#52525b]">
        <div className={`${wrap} flex min-h-11 items-center justify-between gap-4`}>
          <ul className="flex gap-6">
            <li>{tr("Praha a okolí")}</li>
            <li className="hidden md:block">{tr("Víkendy po domluvě")}</li>
            <li className="hidden lg:block">{tr("Po práci uklidíme")}</li>
          </ul>
          <p className="whitespace-nowrap">
            <a href={`tel:${SITE.phoneE164}`} onClick={call("home_strip")} className={`inline-flex min-h-11 items-center font-semibold text-[#101014] ${focus}`}>{SITE.phoneDisplay}</a>
            <span className="hidden sm:inline">{tr(", denně 7–22")}</span>
          </p>
        </div>
      </div>

      {/* Úvod: nadpis stojí na prázdné stěně fotografie */}
      <section className={`${wrap} pt-3 md:pt-5`} aria-labelledby="hero-title">
        <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-[#f3ece4] shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)] lg:block lg:aspect-[16/9] lg:max-h-[calc(100svh-180px)] lg:min-h-[580px] lg:w-full">
          <HeroPhotos />
          <div className="pointer-events-none relative p-6 text-center md:p-10 [&_a]:pointer-events-auto lg:flex lg:h-full lg:w-[52%] lg:flex-col lg:justify-center lg:p-8 lg:pr-0 lg:text-left xl:p-14 xl:pr-0">
            <h1 id="hero-title" className={`${display} text-[31px] font-bold leading-[1.08] tracking-[-0.04em] md:text-[56px] lg:text-[40px] xl:text-[54px]`}>
              <span style={{ animationDelay: "50ms" }} className="hero-rise mb-5 block text-[11px] font-semibold uppercase leading-normal tracking-[0.16em] text-[#1d4ed8] md:text-[12px]">{tr("Malování bytů a domů v Praze")}</span>{" "}
              <span className="hero-paint" style={{ animationDelay: "150ms" }}>{tr("Vymalováno čistě.")}</span>{" "}
              <span className={`hero-paint ${serif} mt-1 text-[1.12em] text-[#2563eb]`} style={{ animationDelay: "500ms" }}>{tr("Často za jediný den.")}</span>
            </h1>
            <p style={{ animationDelay: "950ms" }} className="hero-rise mx-auto mt-5 max-w-[34ch] text-[17px] leading-relaxed text-[#3f3f46] lg:mx-0 lg:max-w-[29ch] xl:max-w-[36ch]">{tr("Byty, domy a společné prostory v Praze. Zakryjeme nábytek, opravíme drobnosti a uklidíme po sobě.")}</p>
            <div data-cta style={{ animationDelay: "1100ms" }} className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link to="/kalkulacka" className={primary}>{tr("Spočítat cenu")}</Link>
              <a href={`tel:${SITE.phoneE164}`} onClick={call("home_hero")} className={secondary}><PhoneIcon className="h-4 w-4" aria-hidden="true" />{tr("Zavolat")}</a>
            </div>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-y-8 pt-9 text-center md:grid-cols-4 md:pt-14">
          {([[30, "+", tr("let zkušeností")], [1500, "+", tr("hotových zakázek")], [98, " %", tr("spokojených klientů")], [24, " h", tr("do odpovědi na poptávku")]] as const).map(([to, suffix, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-2 text-[14px] text-[#52525b]">{label}</dt>
              <dd className={`${display} text-[clamp(40px,6vw,76px)] leading-none tracking-[-0.04em] text-[#2563eb]`}><CountUp to={to} suffix={suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <Band labelledBy="why-title">
        <SectionHead id="why-title" label={tr("Proč my")} title={tr("Proč si nás lidé")} accent={tr("objednávají")} />
        <ul className="grid gap-6 md:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = reasonIcons[i];
            return (
              <li key={r.title}>
                <Reveal delay={i * 120} className="h-full">
                  <div className={`${card} group h-full p-7 text-center transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(37,99,235,0.45)] motion-reduce:transition-none md:p-10`}>
                    <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eef4ff] text-[#2563eb] transition-colors group-hover:bg-[#2563eb] group-hover:text-white"><Icon className="h-7 w-7" aria-hidden="true" /></span>
                    <h3 className={`${display} text-[22px] font-semibold tracking-[-0.02em] text-balance`}>{r.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#3d3d47]">{r.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Band>

      <Band tint labelledBy="services-title">
        <SectionHead id="services-title" label={tr("Služby")} title={tr("Co pro vás")} accent={tr("můžeme udělat")} />
        <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 2) * 140} className="h-full">
                <Link to={`/sluzby/${s.slug}`} className={`group flex h-full flex-col gap-6 rounded-[16px] bg-[#e9ecf2] p-4 transition-shadow duration-300 hover:shadow-[0_28px_60px_-30px_rgba(15,23,42,0.5)] sm:p-6 xl:flex-row xl:gap-8 ${focus}`}>
                  <div className="relative aspect-[4/3] shrink-0 overflow-hidden rounded-[12px] xl:aspect-auto xl:min-h-[340px] xl:w-[260px]">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1280px) 260px, (min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <span className="rounded-full bg-[#2563eb] px-3 py-1.5 text-[12px] font-semibold text-white">{s.tag}</span>
                    <h3 className="mt-4 text-[26px] font-semibold leading-[1.12] tracking-[-0.03em]">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#3d3d47]">{s.desc}</p>
                    <ul className="mt-4 space-y-1.5 text-[14px]">
                      {details[s.slug].map((d) => (
                        <li key={d} className="flex gap-2"><span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />{d}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-3 pt-5">
                      <span className="text-[17px] font-semibold">{s.price}</span>
                      <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#334155] px-5 text-[14px] font-semibold text-white transition-colors group-hover:bg-[#2563eb]">{tr("Více info")}{" "}<ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>

      <Band labelledBy="projects-title">
        <SectionHead id="projects-title" label={tr("Realizace")} title={tr("Zakázky s cenou a")} accent={tr("dobou trvání")} lead={tr("Ať si uděláte představu, kolik to stálo a jak dlouho to trvalo.")} />
        <Projects />
      </Band>

      <Band tint labelledBy="price-title">
        <SectionHead id="price-title" label={tr("Cena")} title={tr("Kolik stojí")} accent={tr("malování?")} />
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal from="left" className="h-full">
            <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-[12px] lg:aspect-auto lg:min-h-[560px]">
              <Image src={pricePhoto} alt={tr("Výpočet ceny malování na kalkulačce")} fill sizes="(min-width: 1024px) 660px, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="flex flex-col">
            <p className="text-[16px] leading-relaxed text-[#3d3d47]">{tr("Cena malování závisí na velikosti bytu, stavu zdí a rozsahu přípravných prací. Ceny níže počítá naše kalkulačka: s barvou, posunem nábytku, zakrytím, úklidem a malými opravami, strop 250 cm.")}</p>
            <dl className="mt-6">
              {flatPrices.map(([size, price], i) => (
                <div key={size} className="border-b border-[#dbdad9]">
                  <Reveal from="right" delay={i * 110} className="flex min-h-20 items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-4 text-[18px] font-medium"><HomeIcon className="h-9 w-9 shrink-0" aria-hidden="true" />{size}</dt>
                    <dd className="text-right text-[18px] font-semibold text-[#2563eb] md:text-[22px]">{price}</dd>
                  </Reveal>
                </div>
              ))}
            </dl>
            <div className="mt-8 text-center">
              <p className="mb-4 text-[16px] text-[#3d3d47]">{tr("Přesnou cenu si spočítáte podle velikosti bytu a stavu zdí.")}</p>
              <Link to="/kalkulacka" className={primary}>{tr("Spočítat cenu")}{" "}<ArrowRightIcon className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <Reveal>
            <h3 className={`${display} mb-8 text-center text-[28px] font-bold tracking-[-0.03em] md:text-[36px]`}>{tr("Vyzkoušejte si to")}{" "}<em className={`${serif} text-[#2563eb]`}>{tr("hned")}</em></h3>
            <div className="rounded-[24px] shadow-[0_30px_70px_-35px_rgba(15,23,42,0.45)]"><Estimator /></div>
          </Reveal>
        </div>
      </Band>

      <Band labelledBy="steps-title">
        <SectionHead id="steps-title" label={tr("Proces")} title={tr("Jak to")} accent="funguje?" />
        <ol className="flex flex-wrap justify-center gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <Reveal delay={(i % 3) * 130} className="h-full">
                <div className="group flex h-full flex-col overflow-hidden rounded-[16px] bg-[#0a0f19] text-center text-white shadow-[0_20px_44px_-20px_rgba(0,0,0,0.6)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={stepImages[i]} alt="" fill sizes="(min-width: 1024px) 440px, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] text-balance">{s.title}</h3>
                    <p className="mt-4 flex-1 text-[14px] leading-relaxed text-slate-300">{s.text}</p>
                    <p className="mt-5 border-t border-white/15 pt-4 text-[14px]"><strong className="font-semibold text-[#8fb4ff]">{tr("Od vás:")}</strong> {s.you}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Band>

      <Band tint labelledBy="compare-title">
        <SectionHead id="compare-title" label={tr("Proměny")} title={tr("Před")} accent="a po" lead={tr("Vyberte zakázku a posuňte dělicí čáru.")} />
        <Reveal><Compare /></Reveal>
      </Band>

      <section className="bg-[#101014] py-12 text-white md:py-20" aria-labelledby="decor-title">
        <div className={wrap}>
          <SectionHead dark id="decor-title" label={tr("Nadstandard")} title={tr("Dekorativní a umělecká")} accent={tr("úprava stěn")} lead={tr("Když nechcete jen čistou výmalbu. Navrhneme a zrealizujeme výraznější řešení pro byty, domy, showroomy i reprezentativní prostory. Od 850 Kč/m².")} />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {decor.map((src, i) => (
              <li key={src}>
                <Reveal delay={i * 100}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[16px] lg:aspect-[3/5]">
                    <Image src={src} alt={tr(`Ukázka dekorativní úpravy stěny ${i + 1}`, `Decorative wall finish example ${i + 1}`)} fill sizes="(min-width: 768px) 340px, 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.05] motion-reduce:transition-none" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <dl className="mt-10 flex flex-wrap justify-center gap-4">
            {techniques.map(([name, text], i) => (
              <div key={name} className="w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <div className="h-full rounded-[16px] border border-white/15 bg-white/[0.04] p-6 text-center">
                    <dt className={`${display} text-[18px] font-semibold`}>{name}</dt>
                    <dd className="mt-2 text-[14px] leading-relaxed text-white/75">{text}</dd>
                  </div>
                </Reveal>
              </div>
            ))}
          </dl>
          <div className="mt-10 text-center"><Link to="/sluzby/dekorativni-sterky" className={primary}>{tr("Chci vědět víc")}</Link></div>
        </div>
      </section>

      <Band labelledBy="team-title">
        <SectionHead id="team-title" label={tr("Náš tým")} title={tr("Kdo k vám")} accent={tr("přijde")} lead={tr("Rodinná firma: Marek, jeho synové Albert a Vincent a blízcí přátelé Lenka a Pavel.")} />
        <ul className="grid grid-cols-2 gap-4 text-center sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {team.map(([file, name, role], i) => (
            <li key={file}>
              <Reveal delay={i * 90}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[16px] bg-[#f5f6f8]">
                  <Image src={`/optimized-safe/team/${file}.webp`} alt="" fill sizes="(min-width: 1024px) 260px, 50vw" className="object-cover" />
                </div>
                <p className={`${display} mt-4 text-[18px] font-semibold`}>{name}</p>
                <p className="text-[14px] text-[#52525b]">{role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <ol className="mt-14 grid gap-x-5 gap-y-8 text-center sm:grid-cols-2 lg:grid-cols-6">
          {history.map(([year, text], i) => (
            <li key={year}>
              <Reveal from="left" delay={i * 100} className="border-t-2 border-[#101014] pt-4">
                <p className={`${display} text-[28px] tracking-[-0.03em] text-[#2563eb]`}>{year}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-[#52525b]">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center"><Link to="/o-nas" className={secondary}>{tr("Víc o nás")}</Link></div>
      </Band>

      <Band tint labelledBy="reviews-title">
        <SectionHead id="reviews-title" label={tr("Reference")} title={tr("Co říkají")} accent={tr("naši klienti")} lead={tr("Lidé si nás objednávají hlavně proto, že dorazíme včas, pracujeme čistě a výsledek odpovídá tomu, co jsme slíbili.")} />
        <ul className="grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.name}>
              <Reveal from={i % 2 ? "right" : "left"} className="h-full">
                <figure className={`${card} flex h-full flex-col justify-between gap-6 p-7 md:p-9`}>
                  <div>
                    <p className="mb-4 text-[18px] tracking-[0.2em] text-[#2563eb]" role="img" aria-label={tr("Hodnocení 5 z 5")}>★★★★★</p>
                    <blockquote className="text-[18px] leading-relaxed text-[#27272a]">„{r.text}“</blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3 border-t border-[#0f172a]/8 pt-5 text-[13px] text-[#52525b]">
                    <span aria-hidden="true" className={`${display} flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e9ecf2] text-[13px] font-bold text-[#0f172a]`}>{r.name.replace("Ing. ", "").split(" ").filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join("")}</span>
                    <span><strong className={`${display} block text-[14px] text-[#101014]`}>{r.name}</strong>{r.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="faq" labelledBy="faq-title">
        <SectionHead id="faq-title" label={tr("Otázky & odpovědi")} title={tr("Často se nás")} accent={tr("ptáte?")} />
        <Faq />
      </Band>

      <section className={`${wrap} pb-12 pt-6`} aria-labelledby="cta-title">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#0f172a_0%,#1e3a8a_60%,#2563eb_130%)] px-6 py-14 text-center text-white md:px-14 md:py-24">
            <h2 id="cta-title" className={`${display} mx-auto max-w-[18ch] text-[clamp(34px,5vw,60px)] font-bold leading-[1.08] tracking-[-0.04em] text-balance`}>{tr("Pošlete nám, co chcete")}{" "}<em className={`${serif} text-[#bfd3ff]`}>{tr("vymalovat")}</em></h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-relaxed text-white/80">{tr("Ozveme se obvykle do 24 hodin a domluvíme termín.")}</p>
            <div data-cta className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/kalkulacka" className={primary}>{tr("Spočítat cenu")}</Link>
              <a href={`tel:${SITE.phoneE164}`} onClick={call("home_footer_cta")} className={secondary}>{SITE.phoneDisplay}</a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${wrap} pb-16`} aria-label={tr("Kontaktní údaje")}>
        <dl className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[
            [tr("Telefon"), SITE.phoneDisplay, `tel:${SITE.phoneE164}`],
            ["E-mail", SITE.email, `mailto:${SITE.email}`],
            [tr("Pracovní doba"), tr("Po–Ne 7:00–22:00"), ""],
            [tr("Kde působíme"), tr("Praha, Praha-západ a Praha-východ"), ""],
          ].map(([k, v, href]) => (
            <div key={k} className="border-t border-[#101014]/10 pt-4">
              <dt className="text-[14px] text-[#52525b]">{k}</dt>
              <dd className="text-[17px] font-semibold break-words">{href ? <a href={href} className={`inline-flex min-h-11 items-center ${focus}`}>{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {!ctaVisible && <Link to="/kalkulacka" aria-label={tr("Spočítat cenu v kalkulačce")} className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#101014] text-white shadow-lg ${focus}`}>
        <CalculatorIcon className="h-6 w-6" aria-hidden="true" />
      </Link>}
    </div>
  );
}
