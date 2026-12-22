import { money } from "../../lib/money";
import { getLocale, tr, perLocale } from "../../i18n";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "react-router";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import { calculatePaintingPrice, DEFAULT_PRICING } from "@/lib/pricing";
import { portfolioProjects } from "../data/portfolioProjects";
import { chip, focus, primary, secondary } from "./ui";

const heroPhotos = perLocale(() => ([
  { src: "/optimized-safe/hero/hero-man-window.webp", alt: tr("Malíř s válečkem v čerstvě vymalovaném pražském bytě") },
  { src: "/optimized-safe/hero/hero-woman-window.webp", alt: tr("Malířka v černém tričku v bytě s vysokými stropy") },
  { src: "/optimized-safe/hero/hero-team.webp", alt: tr("Tým Malířů v černém") },
]));

export function HeroPhotos() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroPhotos.length), 5500);
    return () => window.clearInterval(id);
  }, [playing]);
  return (
    <div className="relative aspect-[4/3] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
      {heroPhotos.map((p, i) => (
        <Image key={p.src} src={p.src} alt={i === index ? p.alt : ""} aria-hidden={i !== index} fill priority={i === 0} sizes="(min-width: 1320px) 1240px, 100vw"
          className={`object-cover object-[68%_50%] transition-[opacity,scale] duration-[1200ms] ease-out motion-reduce:transition-none ${i === index ? "scale-100 opacity-100" : "scale-[1.05] opacity-0"}`} />
      ))}
      {/* závoj pod nadpisem, aby byl čitelný na všech fotkách */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(243,236,228,0.95)_0%,rgba(243,236,228,0.85)_34%,rgba(243,236,228,0)_56%)] lg:block" />
      <div className="absolute bottom-2 right-2 flex items-center rounded-full bg-black/45 md:bottom-4 md:right-4 backdrop-blur-sm">
        <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? tr("Zastavit střídání fotek") : tr("Spustit střídání fotek")} className={`flex h-11 w-11 items-center justify-center rounded-full text-white ${focus}`}>
          {playing ? <PauseIcon className="h-4 w-4" aria-hidden="true" /> : <PlayIcon className="h-4 w-4" aria-hidden="true" />}
        </button>
        {heroPhotos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => { setIndex(i); setPlaying(false); }} aria-label={`Fotka ${i + 1}`} aria-pressed={i === index} className={`hidden h-11 w-11 items-center justify-center md:flex ${focus}`}>
            <span className={`h-2 rounded-full bg-white transition-all ${i === index ? "w-5" : "w-2 opacity-60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

const repairs = ["Žádné", "Malé", "Střední", "Velké"] as const;
const extras = perLocale(() => ([
  { key: "material", label: tr("Barvu zajistíte vy (malíři)"), on: "Ano", off: "Ne" },
  { key: "covering", label: tr("Zakrytí a oblepení"), on: "Ano", off: "Ne" },
  { key: "furnitureMoving", label: tr("Posunutí nábytku"), on: "Ano", off: "Ne" },
  { key: "cleaning", label: tr("Úklid po práci"), on: "Potřebuji", off: "Nepotřebuji" },
]));

export function Estimator() {
  const [area, setArea] = useState(45);
  const [repairType, setRepair] = useState<string>(DEFAULT_PRICING.repairType);
  const [on, setOn] = useState<Record<string, boolean>>({ material: true, covering: true, furnitureMoving: true, cleaning: true });
  const price = calculatePaintingPrice({
    selectedWork: "Půdorys", totalArea: String(area), ceilingHeightForPrice: "250", repairType, paintType: "Bílá na bílou",
    material: on.material ? "Ano" : "Ne", covering: on.covering ? "Ano" : "Ne", furnitureMoving: on.furnitureMoving ? "Ano" : "Ne", cleaning: on.cleaning ? "Potřebuji" : "Nepotřebuji",
  });
  return (
    <div className="grid overflow-hidden rounded-[24px] bg-white lg:grid-cols-[3fr_2fr]">
      <div className="space-y-7 p-5 md:p-10">
        <div>
          <label htmlFor="est-area" className="flex items-baseline justify-between gap-4 text-[16px] font-semibold">{tr("Podlahová plocha")}{" "}<output className="text-[24px] font-medium">{area} m²</output>
          </label>
          <input id="est-area" type="range" min={15} max={200} step={5} value={area} onChange={(e) => setArea(Number(e.target.value))} className={`mt-2 h-11 w-full accent-[#2563eb] ${focus}`} />
        </div>
        <fieldset>
          <legend className="mb-3 text-[16px] font-semibold">{tr("Opravy zdí")}</legend>
          <div className="flex flex-wrap gap-2">
            {repairs.map((r) => <button key={r} type="button" aria-pressed={repairType === r} onClick={() => setRepair(r)} className={chip(repairType === r)}>{tr(r)}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[16px] font-semibold">{tr("Co k tomu")}</legend>
          <div className="flex flex-wrap gap-2">
            {extras.map((x) => <button key={x.key} type="button" aria-pressed={on[x.key]} onClick={() => setOn((s) => ({ ...s, [x.key]: !s[x.key] }))} className={chip(on[x.key])}>{x.key === "material" ? tr("Barva od nás") : x.label}</button>)}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col justify-between gap-8 bg-[#101014] p-6 text-white md:p-10">
        <div aria-live="polite">
          <p className="text-[15px] text-white/75">{tr("Orientační cena")}</p>
          <p className="mt-2 text-[44px] font-medium leading-none tracking-[-0.03em] tabular-nums md:text-[56px]">{money(price, getLocale())}</p>
          <p className="mt-4 text-[14px] leading-relaxed text-white/75">{tr("Bílá na bílou, strop 250 cm. Přesnou cenu potvrdíme podle stavu zdí.")}</p>
        </div>
        <Link to="/kalkulacka" className={primary}>{tr("Upřesnit v kalkulačce")}</Link>
      </div>
    </div>
  );
}

const pairs = perLocale(() => ([
  { name: tr("Rodinný dům Černošice"), before: "/cernosice/stazeny-soubor-8.jpeg", after: "/cernosice/stazeny-soubor-9.jpeg" },
  { name: tr("Kavárna Místo"), before: "/kavarna/stazeny-soubor-21.jpeg", after: "/kavarna/stazeny-soubor-20.jpeg" },
  { name: tr("Schodiště SVJ"), before: "/svj/stazeny-soubor-5.jpeg", after: "/svj/fa6feda6dfb794777f357a516a396d6f-topaz-upscale-4x.jpg" },
]));

export function Compare() {
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(0);
  const pair = pairs[active];
  const sizes = "(min-width: 1320px) 1240px, 100vw";
  return (
    <>
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {pairs.map((p, i) => <button key={p.name} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setPos(50); }} className={chip(i === active)}>{p.name}</button>)}
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#2563eb] md:aspect-[16/9]">
        <Image src={pair.after} alt={tr(`${pair.name} po vymalování`, `${pair.name} after painting`)} fill sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before} alt={tr(`${pair.name} během příprav`, `${pair.name} during preparation`)} fill sizes={sizes} className="object-cover" />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1.5 text-[13px] font-semibold text-white">{tr("Před")}</span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold">{tr("Po")}</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[18px] shadow-md">↔</span>
        </div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={tr("Porovnání před a po")} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
    </>
  );
}

export function Projects() {
  const categories = [tr("Vše"), ...new Set(portfolioProjects.map((p) => p.category))];
  const [category, setCategory] = useState(tr("Vše"));
  const [all, setAll] = useState(false);
  const filtered = portfolioProjects.filter((p) => category === tr("Vše") || p.category === category);
  const shown = all || category !== tr("Vše") ? filtered : filtered.slice(0, 6);
  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={chip(c === category)}>{c}</button>)}
      </div>
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link to={`/realizace/${p.slug}`} className={`group block rounded-[20px] ${focus}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f5f6f8]">
                <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              </div>
              <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-1 text-[14px] text-[#52525b]">{p.location}</p>
              <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-[#101014]/10 pt-3 text-[15px] font-semibold">
                {[[tr("Plocha"), p.area], [tr("Trvání"), p.duration], [tr("Dle kalkulačky"), p.price]].map(([k, v]) => (
                  <div key={k}><dt className="text-[13px] font-normal text-[#52525b]">{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {category === tr("Vše") && filtered.length > 6 && <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className={secondary}>{all ? tr("Ukázat méně") : tr(`Ukázat všech ${filtered.length}`, `Show all ${filtered.length}`)}</button>}
        <Link to="/realizace" className={secondary}>{tr("Stránka realizací")}</Link>
      </div>
    </>
  );
}
