import { useEffect, useState } from "react";
import { CountUp, Reveal } from "../proposal/motion";
import { Compare, Estimator, HeroPhotos, Projects } from "../proposal/Interactive";
import { focus, h2, lead, primary, secondary, wrap } from "../proposal/ui";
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

const reasons = [
  { title: "Specializujeme se na interiéry", text: "Byty, domy, chodby SVJ i menší komerční prostory. Přijedeme připraveni na běžnou i náročnější zakázku." },
  { title: "Cenu znáte předem", text: "Přes kalkulačku získáte rychlou orientační cenu. Když je zakázka specifická, vše si potvrdíme osobně bez zbytečných překvapení." },
  { title: "Rychlý nástup i víkendy", text: "Když spěcháte, hledáme nejbližší možný termín. Umíme se přizpůsobit domácnosti i provozu firmy bez zbytečného zdržení." },
];

const details: Record<string, string[]> = {
  "malovani-bytu": ["Zakrytí nábytku a podlah", "Tmelení, broušení, penetrace", "Poradenství s barvami zdarma"],
  "malovani-pred-prodejem": ["Přemalování výrazných barev", "Drobné opravy a zatmelení", "Byt připravený na prohlídky"],
  "malovani-kancelari": ["Plán s ohledem na provoz", "Korporátní barvy", "Pojištění odpovědnosti do 5 mil. Kč"],
  "malovani-svj": ["Etapy v obydleném domě", "Koordinace s výborem", "Fotodokumentace"],
  "komercni-objekty": ["Společné prostory i pokoje", "Etapová realizace", "Fotodokumentace"],
  "dekorativni-sterky": ["Microcement a beton ciré", "Benátský štuk", "Vzorky a vizualizace zdarma"],
};

const techniques = [
  ["Microcement", "Stěny, podlahy i koupelny bez spár."],
  ["Benátský štuk", "Hladký, hluboký lesk ve více vrstvách."],
  ["Betonový efekt", "Surový vzhled betonu bez bourání."],
  ["Metalické povrchy", "Perleťové a kovové odstíny na akcentní stěnu."],
  ["Malby a tapetové motivy", "Krajiny, květiny a originální motivy na míru."],
];

const team = [
  ["marek", "Marek", "zakladatel"], ["albert", "Albert", "malíř"], ["vincent", "Vincent", "malíř"], ["lenka", "Lenka", "koordinace"], ["pavel", "Pavel", "malíř"],
];

const history = [
  ["~1995", "Marek začíná s malbou."],
  ["~2015", "Vzniká rodinná firma Malíři v černém."],
  ["2018", "Přidávají se synové Albert a Vincent."],
  ["2020", "Tým doplňují Lenka a Pavel."],
  ["2023", "Překonáváme 1000 dokončených zakázek."],
  ["2026", "Online kalkulačka a digitální procesy."],
];

const flatPrices = [
  ["1+kk", "od 5 500 Kč"],
  ["2+kk", "od 8 500 Kč"],
  ["3+kk nebo 3+1", "od 12 000 Kč"],
  ["4+kk a větší", "spočítáme individuálně"],
];

const steps = [
  { title: "Spočítáte si cenu a pošlete poptávku", text: "V kalkulačce vyplníte pár údajů. Ozveme se telefonicky nebo e-mailem, obvykle do 24 hodin.", you: "Plochu, stav zdí a termín." },
  { title: "Potvrdíme cenu a termín", text: "U specifických zakázek se přijedeme podívat. Probereme barvy a domluvíme, kdy začneme.", you: "Ukážete nám prostor." },
  { title: "Zakryjeme a připravíme", text: "Zakryjeme nábytek a podlahy, opravíme praskliny a díry, podle potřeby napenetrujeme.", you: "Uklidíte osobní věci z polic a stěn." },
  { title: "Vymalujeme", text: "Malujeme kvalitními barvami. Běžný byt zvládneme často za jeden den.", you: "Nic, jen počkáte." },
  { title: "Uklidíme, projdeme a předáme", text: "Společně zkontrolujeme výsledek, doladíme detaily a až potom zakázku uzavřeme.", you: "Zkontrolujete a zaplatíte fakturu." },
];

const reviews = [
  { text: "Profesionální přístup od začátku do konce. Precizně dodrželi termín a po sobě uklidili.", name: "Ing. Martin Krejčí", role: "předseda SVJ, Praha 7" },
  { text: "Hledali jsme spolehlivou firmu pro celou kancelář. Skvělá práce – rychle, čistě a za férovou cenu.", name: "Petra Novotná", role: "office manager" },
  { text: "Dekorativní stěrka v obýváku předčila naše očekávání. Výsledek vypadá jako z designového časopisu.", name: "Tomáš a Lucie Dvořákovi", role: "byt, Praha 5" },
  { text: "Spolupracujeme opakovaně. Vždy precizní práce, dodržení harmonogramu a perfektní komunikace.", name: "Jakub Horák", role: "project manager, development" },
];

const decor = [
  "/optimized-safe/home/deco-1.webp", "/optimized-safe/home/deco-2.webp", "/optimized-safe/home/deco-3.webp",
  "https://cdn.builder.io/api/v1/image/assets%2Fcb820ce0540248488dff0352bdbc18eb%2F45daeaf8447042f7babe540d7bf198f5",
];

const faq = [
  ["Musím před malováním vystěhovat nábytek?", "Ne. Nábytek většinou přesuneme doprostřed místnosti a zakryjeme. Z polic a stěn prosím předem ukliďte osobní věci a dekorace."],
  ["Jak dlouho trvá výmalba bytu?", "Většinu bytů vymalujeme za jeden až dva dny, záleží na rozsahu."],
  ["Jak rychle můžete nastoupit?", "Podle aktuální vytíženosti. Často dokážeme nabídnout i expresní termín."],
  ["Používáte vlastní barvy?", "Ano, používáme kvalitní osvědčené barvy. Pokud máte vlastní preferenci, rádi se přizpůsobíme."],
  ["Pomůžete mi s výběrem barev?", "Ano. Pomůžeme vybrat odstín, který bude v interiéru dobře fungovat, a v případě zájmu připravíme jednoduchou vizualizaci."],
  ["Jak rychle odpovíte na poptávku?", "Obvykle do 24 hodin, telefonicky nebo e-mailem."],
  ["Kde pracujete?", "V Praze 1 až 10, Praze-západ a Praze-východ."],
];

const call = (placement: string) => () => trackConversion("phone_clicked", { placement });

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
    <div className="overflow-x-clip bg-white pt-[88px] text-[#101014]" style={{ fontFamily: "'Manrope', var(--font-sans)" }}>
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
          <HeroPhotos />
          <div className="pointer-events-none relative p-6 md:p-10 [&_a]:pointer-events-auto lg:flex lg:h-full lg:w-[52%] lg:flex-col lg:justify-center lg:p-10 lg:pr-0 xl:p-14 xl:pr-0">
            <h1 id="hero-title" className="text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-balance md:text-[56px] lg:text-[42px] xl:text-[68px]">
              <span className="proposal-paint" style={{ animationDelay: "150ms" }}>Vymalováno čistě.</span>{" "}
              <span className="proposal-paint" style={{ animationDelay: "500ms" }}>Často za jediný den.</span>
            </h1>
            <p style={{ animationDelay: "950ms" }} className="proposal-rise mt-5 max-w-[34ch] text-[17px] leading-relaxed text-[#3f3f46] lg:max-w-[29ch] xl:max-w-[32ch]">
              Byty, domy a společné prostory v Praze. Zakryjeme nábytek, opravíme drobnosti a uklidíme po sobě.
            </p>
            <div data-cta style={{ animationDelay: "1100ms" }} className="proposal-rise mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/kalkulacka" className={primary}>Spočítat cenu</Link>
              <a href={`tel:${SITE.phoneE164}`} onClick={call("proposal_hero")} className={secondary}><PhoneIcon className="h-4 w-4" aria-hidden="true" />Zavolat</a>
            </div>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4 md:py-10">
          {([[30, "+", "let zkušeností"], [1000, "+", "hotových zakázek"], [98, " %", "spokojených klientů"], [24, " h", "do odpovědi na poptávku"]] as const).map(([to, suffix, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[14px] text-[#52525b]">{label}</dt>
              <dd className="text-[30px] font-medium tracking-[-0.03em] md:text-[40px]"><CountUp to={to} suffix={suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${wrap} py-14 md:py-24`} aria-labelledby="why-title">
        <Reveal from="wipe"><h2 id="why-title" className={`${h2} mb-8 md:mb-12`}>Proč si nás lidé objednávají</h2></Reveal>
        <ul className="grid gap-5 md:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="h-full rounded-[20px] bg-[#f5f6f8] p-6 md:p-8">
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-balance">{r.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#52525b]">{r.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="services-title">
        <div className="mb-8 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <Reveal from="wipe"><h2 id="services-title" className={h2}>Co vymalujeme</h2></Reveal>
          <p className="max-w-[40ch] text-[15px] leading-relaxed text-[#52525b]">Ceny jsou orientační. Přesnou potvrdíme podle stavu zdí.</p>
        </div>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 120}>
              <Link to={`/sluzby/${s.slug}`} className={`group block rounded-[20px] ${focus}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f5f6f8]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#52525b]">{s.desc}</p>
                <ul className="mt-3 space-y-1.5 text-[14px]">
                  {details[s.slug].map((d) => (
                    <li key={d} className="flex gap-2"><span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />{d}</li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-[#101014]/10 pt-3">
                  <span className="text-[17px] font-medium">{s.price}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f2f4] transition-colors group-hover:bg-[#2563eb] group-hover:text-white" aria-hidden="true"><ArrowRightIcon className="h-4 w-4" /></span>
                </div>
              </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="compare-title">
        <Reveal>
          <Reveal from="wipe"><h2 id="compare-title" className={`${h2} mb-3`}>Před a po</h2></Reveal>
          <p className={`${lead} mb-6`}>Vyberte zakázku a posuňte dělicí čáru.</p>
          <Compare />
        </Reveal>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="projects-title">
        <Reveal from="wipe"><h2 id="projects-title" className={`${h2} mb-3`}>Zakázky s cenou a dobou trvání</h2></Reveal>
        <p className={`${lead} mb-6`}>Ať si uděláte představu, kolik to stálo a jak dlouho to trvalo.</p>
        <Projects />
      </section>

      <section className="bg-[#f5f6f8] py-14 md:py-24" aria-labelledby="price-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20`}>
          <div>
            <Reveal from="wipe"><h2 id="price-title" className={h2}>Kolik stojí vymalovat byt</h2></Reveal>
            <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-[#52525b]">Cena závisí na velikosti, stavu zdí a přípravných pracích. V kalkulačce ji spočítáte pro svůj byt.</p>
            <Link to="/kalkulacka" className={`mt-6 ${primary}`}>Spočítat cenu</Link>
          </div>
          <dl className="rounded-[20px] bg-white px-5 md:px-8">
            {flatPrices.map(([size, price], i) => (
              <div key={size} className="border-b border-[#101014]/10 last:border-b-0">
                <Reveal from="right" delay={i * 110} className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-[17px]">{size}</dt>
                <dd className="text-right text-[18px] font-semibold md:text-[22px]">{price}</dd>
                </Reveal>
              </div>
            ))}
          </dl>
        </div>
        <div className={`${wrap} mt-12 md:mt-16`}>
          <Reveal>
            <h3 className="mb-5 text-[24px] font-semibold tracking-[-0.02em] md:text-[30px]">Vyzkoušejte si to hned</h3>
            <Estimator />
          </Reveal>
        </div>
      </section>

      <section className={`${wrap} py-14 md:py-24`} aria-labelledby="steps-title">
        <Reveal from="wipe"><h2 id="steps-title" className={`${h2} mb-8 md:mb-12`}>Jak to probíhá</h2></Reveal>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-[#101014]/10">
              <Reveal from="right" className="grid grid-cols-[48px_1fr] gap-x-3 py-7 md:grid-cols-[96px_2fr_3fr] md:gap-x-6 md:py-9">
              <span className="text-[22px] text-[#52525b]" aria-hidden="true">{`0${i + 1}`}</span>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-balance md:text-[24px]">{s.title}</h3>
              <div className="col-start-2 mt-2 md:col-start-3 md:mt-0">
                <p className="max-w-[60ch] text-[16px] leading-relaxed text-[#52525b]">{s.text}</p>
                <p className="mt-3 text-[14px]"><strong className="font-semibold">Od vás:</strong> {s.you}</p>
              </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#101014] py-14 text-white md:py-24" aria-labelledby="decor-title">
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
            <div>
              <Reveal from="wipe"><h2 id="decor-title" className={h2}>Dekorativní a umělecká úprava stěn</h2></Reveal>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-white/75">Když nechcete jen čistou výmalbu. Navrhneme a zrealizujeme výraznější řešení pro byty, domy, showroomy i reprezentativní prostory. Od 850 Kč/m².</p>
              <Link to="/sluzby/dekorativni-sterky" className={`mt-6 ${primary}`}>Chci vědět víc</Link>
            </div>
            <dl>
              {techniques.map(([name, text], i) => (
                <div key={name} className="border-b border-white/15">
                <Reveal from="right" delay={i * 90} className="grid gap-1 py-4 md:grid-cols-[2fr_3fr] md:gap-6">
                  <dt className="text-[18px] font-semibold">{name}</dt>
                  <dd className="text-[15px] leading-relaxed text-white/75">{text}</dd>
                </Reveal>
                </div>
              ))}
            </dl>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {decor.map((src, i) => (
              <li key={src}>
                <Reveal delay={i * 100}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[16px]">
                    <Image src={src} alt={`Ukázka dekorativní úpravy stěny ${i + 1}`} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.05] motion-reduce:transition-none" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-14 md:py-24`} aria-labelledby="team-title">
        <Reveal from="wipe"><h2 id="team-title" className={`${h2} mb-3`}>Kdo k vám přijde</h2></Reveal>
        <p className={`${lead} mb-8`}>Rodinná firma: Marek, jeho synové Albert a Vincent a blízcí přátelé Lenka a Pavel.</p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {team.map(([file, name, role], i) => (
            <li key={file}>
              <Reveal delay={i * 90}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-[#f5f6f8]">
                  <Image src={`/optimized-safe/team/${file}.webp`} alt="" fill sizes="(min-width: 1024px) 240px, 50vw" className="object-cover" />
                </div>
                <p className="mt-3 text-[18px] font-semibold">{name}</p>
                <p className="text-[14px] text-[#52525b]">{role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <ol className="mt-12 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
          {history.map(([year, text], i) => (
            <li key={year}>
              <Reveal from="left" delay={i * 100} className="border-t-2 border-[#101014] pt-4">
              <p className="text-[26px] font-medium tracking-[-0.02em]">{year}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-[#52525b]">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Link to="/o-nas" className={`mt-8 ${secondary}`}>Víc o nás</Link>
      </section>

      <section className={`${wrap} py-12 md:py-20`} aria-labelledby="reviews-title">
        <Reveal from="wipe"><h2 id="reviews-title" className={`${h2} mb-8 md:mb-12`}>Co říkají klienti</h2></Reveal>
        <ul className="grid gap-8 md:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.name}>
              <Reveal from={i % 2 ? "right" : "left"} className="h-full">
              <figure className="flex h-full flex-col justify-between gap-6 border-t-2 border-[#101014] pt-5">
                <blockquote className="text-[20px] leading-snug tracking-[-0.01em]">„{r.text}“</blockquote>
                <figcaption className="text-[14px] text-[#52525b]"><strong className="block text-[#101014]">{r.name}</strong>{r.role}</figcaption>
              </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} grid gap-8 py-12 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-20`} aria-labelledby="faq-title">
        <Reveal from="wipe"><h2 id="faq-title" className={h2}>Časté otázky</h2></Reveal>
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
        <Reveal>
        <div className="rounded-[24px] bg-[#101014] px-6 py-12 text-white md:px-14 md:py-16">
          <Reveal from="wipe"><h2 id="cta-title" className="max-w-[18ch] text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-balance md:text-[48px]">Pošlete nám, co chcete vymalovat</h2></Reveal>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-white/75">Ozveme se obvykle do 24 hodin a domluvíme termín.</p>
          <div data-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/kalkulacka" className={primary}>Spočítat cenu</Link>
            <a href={`tel:${SITE.phoneE164}`} onClick={call("proposal_footer_cta")} className={secondary}>{SITE.phoneDisplay}</a>
          </div>
        </div>
        </Reveal>
      </section>

      <section className={`${wrap} -mt-12 pb-24`} aria-label="Kontaktní údaje">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Telefon", SITE.phoneDisplay, `tel:${SITE.phoneE164}`],
            ["E-mail", SITE.email, `mailto:${SITE.email}`],
            ["Pracovní doba", "Po–Ne 7:00–22:00", ""],
            ["Kde působíme", "Praha, Praha-západ a Praha-východ", ""],
          ].map(([k, v, href]) => (
            <div key={k} className="border-t border-[#101014]/10 pt-4">
              <dt className="text-[14px] text-[#52525b]">{k}</dt>
              <dd className="text-[17px] font-semibold break-words">{href ? <a href={href} className={`inline-flex min-h-11 items-center ${focus}`}>{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {!ctaVisible && <Link to="/kalkulacka" aria-label="Spočítat cenu v kalkulačce" className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#101014] text-white shadow-lg ${focus}`}>
        <CalculatorIcon className="h-6 w-6" aria-hidden="true" />
      </Link>}
    </div>
  );
}
