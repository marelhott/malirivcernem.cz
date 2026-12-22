import { tr, perLocale } from "../../i18n";
import { useRef } from "react";
import { useParams, Link, Navigate } from "react-router";
import { motion, useInView } from "motion/react";
import { ArrowRight, ArrowLeft, Check, Phone, Send, Calculator, Paintbrush, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { serviceSeoContent } from "../data/serviceSeoContent";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

const servicesData: Record<string, { title: string; tag: string; image: string; heroDesc: string; features: string[]; process: { step: string; desc: string; icon: typeof Send }[]; priceHint: string; cta: string }> = perLocale(() => ({
  "malovani-bytu": { title: tr("Malování bytů a domů"), tag: tr("Rezidenční"), image: "/YuSeW8kAj7srJw931dYFVht6BY.avif", heroDesc: tr("Kompletní malířské služby pro byty a rodinné domy. Od jednopokojových bytů po luxusní rezidence – každý prostor si zaslouží precizní péči."), features: [tr("Kompletní zakrytí nábytku a podlah fóliemi"), tr("Příprava povrchů — tmelení, broušení, penetrace"), tr("Malování stěn a stropů prémiovými barvami"), tr("Dekorativní lemy, bordury a barevné kombinace"), tr("Finální kontrola kvality a úklid"), tr("Poradenství při výběru barev zdarma")], process: [{ step: tr("Prohlídka"), desc: tr("Bezplatná návštěva a posouzení stavu"), icon: Send }, { step: tr("Kalkulace"), desc: tr("Detailní cenová nabídka do 24 hodin"), icon: Calculator }, { step: tr("Realizace"), desc: tr("Precizní provedení v dohodnutém termínu"), icon: Paintbrush }, { step: tr("Předání"), desc: tr("Kontrola, úklid a spokojenost"), icon: CheckCircle2 }], priceHint: tr("Od 85 Kč/m² stěn"), cta: tr("Poptat malování bytu") },
  "malovani-pred-prodejem": { title: tr("Malování před prodejem nebo pronájmem"), tag: tr("Osobní"), image: "https://cdn.builder.io/api/v1/image/assets%2Fac4f22b6755541c6871d8f6adda59355%2F6f785ac818cd4504aa3ddbdcc553358c", heroDesc: tr("Rychlé a efektivní malování, které připraví váš byt či dům na prodej nebo nový pronájem. Vytvoříme neutrální prostředí a pomůžeme nemovitost lépe prezentovat."), features: [tr("Přemalování výrazných barev do neutrálních odstínů"), tr("Příprava zdí pro čistý a rovnoměrný výsledek"), tr("Opravy a zatmelení drobných nedostatků"), tr("Svěží prostředí připravené na prohlídky"), tr("Rychlá realizace — obvykle 1–2 dny"), tr("Lepší prezentace nemovitosti")], process: [{ step: tr("Obhlídka"), desc: tr("Posouzení stavu a potřeb"), icon: Send }, { step: tr("Strategie"), desc: tr("Doporučení barev a časový plán"), icon: Calculator }, { step: tr("Realizace"), desc: tr("Rychlé a efektivní provedení"), icon: Paintbrush }, { step: tr("Kontrola"), desc: tr("Finální příprava na prodej/pronájem"), icon: CheckCircle2 }], priceHint: tr("Od 85 Kč/m² stěn"), cta: tr("Poptat malování na prodej") },
  "malovani-kancelari": { title: tr("Malování kanceláří"), tag: tr("Komerční"), image: "/optimized-safe/office.webp", heroDesc: tr("Profesionální malování komerčních prostor s minimálním narušením provozu. Pracujeme také o víkendech a po dohodě mimo běžnou pracovní dobu."), features: [tr("Realizace mimo pracovní dobu"), tr("Plán s minimálním omezením provozu"), tr("Antigraffiti a odolné nátěry"), tr("Korporátní barvy podle CI"), tr("Výškové práce podle podmínek objektu"), tr("Pojištění odpovědnosti do 5 mil. Kč")], process: [{ step: tr("Konzultace"), desc: tr("Posouzení prostor a požadavků"), icon: Send }, { step: tr("Plán"), desc: tr("Harmonogram s ohledem na provoz"), icon: Calculator }, { step: tr("Realizace"), desc: tr("Efektivní provedení"), icon: Paintbrush }, { step: tr("Kontrola"), desc: tr("Inspekce a dokumentace"), icon: CheckCircle2 }], priceHint: tr("Od 85 Kč/m² stěn"), cta: tr("Poptat malování kanceláří") },
  "malovani-svj": { title: tr("Malování společných prostor domů (SVJ)"), tag: tr("SVJ / Developers"), image: "https://cdn.builder.io/api/v1/image/assets%2Fac4f22b6755541c6871d8f6adda59355%2Fb9f6d6ba78a64aac8ceef99230e436ae", heroDesc: tr("Společné prostory jsou tváří každého domu. Jsme odborníci na malování chodeb, schodišť a dalších prostor spravovaných SVJ a bytovými družstvy."), features: [tr("Etapová realizace v obydlených domech"), tr("Bezpečnostní opatření během práce"), tr("Hromadné slevy pro SVJ"), tr("Koordinace s výborem SVJ"), tr("Kompletní fotodokumentace"), tr("Minimální hluk a prach")], process: [{ step: tr("Obhlídka"), desc: tr("Bezplatná prohlídka všech prostor"), icon: Send }, { step: tr("Nabídka"), desc: tr("Detailní rozpočet a harmonogram"), icon: Calculator }, { step: tr("Koordinace"), desc: tr("Komunikace s SVJ a majiteli"), icon: Paintbrush }, { step: tr("Realizace"), desc: tr("Etapové provedení s minimem obtíží"), icon: CheckCircle2 }], priceHint: tr("Individuální kalkulace"), cta: tr("Poptat pro SVJ") },
  "dekorativni-sterky": { title: tr("Dekorativní úprava zdí"), tag: tr("Speciální"), image: "https://images.unsplash.com/photo-1719194981461-fa0ec450999e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNvcmF0aXZlJTIwY29uY3JldGUlMjBtaWNyb2NlbWVudCUyMHdhbGwlMjB0ZXh0dXJlfGVufDF8fHx8MTc3MTMyNzE1OXww&ixlib=rb-4.1.0&q=80&w=1080", heroDesc: tr("Vytvořte unikátní interiér. Microcement, benátský štuk a desítky moderních povrchových úprav."), features: [tr("Microcement (stěny, podlahy, koupelny)"), tr("Benátský štuk — Stucco Veneziano"), tr("Betonový efekt — Beton Ciré"), tr("Metalické a perleťové povrchy"), tr("Voděodolné úpravy pro wellness"), tr("Vzorky a vizualizace zdarma")], process: [{ step: tr("Inspirace"), desc: tr("Výběr materiálu a vzorování"), icon: Send }, { step: tr("Příprava"), desc: tr("Profesionální podkladové vrstvy"), icon: Calculator }, { step: tr("Aplikace"), desc: tr("Ruční nanášení ve 2–4 vrstvách"), icon: Paintbrush }, { step: tr("Finalizace"), desc: tr("Ochranné vrstvy a zapečetění"), icon: CheckCircle2 }], priceHint: tr("Od 850 Kč/m²"), cta: tr("Poptat dekorativní úpravu zdí") },
  "komercni-objekty": { title: tr("Komerční objekty"), tag: tr("SVJ / Developers"), image: "https://images.unsplash.com/photo-1768270181430-3e3672a32283?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBsb2JieSUyMGludGVyaW9yfGVufDF8fHx8MTc3MTMyNzE1OXww&ixlib=rb-4.1.0&q=80&w=1080", heroDesc: tr("Velkoplošné projekty pro SVJ, bytové domy a developery."), features: [tr("Malování společných prostor"), tr("Fasádní nátěry a opravy"), tr("Koordinace v obydlených objektech"), tr("Etapová realizace"), tr("Hromadné slevy pro SVJ"), tr("Kompletní fotodokumentace")], process: [{ step: tr("Obhlídka"), desc: tr("Bezplatná prohlídka objektu"), icon: Send }, { step: tr("Nabídka"), desc: tr("Detailní rozpočet"), icon: Calculator }, { step: tr("Koordinace"), desc: tr("Komunikace s SVJ"), icon: Paintbrush }, { step: tr("Realizace"), desc: tr("Etapové provedení"), icon: CheckCircle2 }], priceHint: tr("Individuální kalkulace"), cta: tr("Poptat pro SVJ / developer") },
}));

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicesData[slug] : null;
  const seoContent = slug ? serviceSeoContent[slug] : null;
  if (!service) return <Navigate to="/sluzby" replace />;

  return (
    <>
      <section className="relative pt-32 pb-20 noise-overlay" style={{ background: "linear-gradient(180deg, var(--s1) 0%, var(--s2) 100%)" }}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
          <div className="relative rounded-[10px] overflow-hidden" style={{ background: "#e9ecf2", padding: "40px 60px", marginLeft: "-30px" }}>
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-[70px] items-center" style={{ marginLeft: "30px" }}>
              {/* Image */}
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                <div className="rounded-[16px] overflow-hidden">
                  <ImageWithFallback src={service.image} alt={service.title} className="w-full h-[400px] object-cover" />
                </div>
              </motion.div>

              {/* Content */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="flex flex-col gap-8">
                {/* Tag */}
                <div>
                  <span className="inline-block px-3 py-1.5 rounded-full bg-foreground/10 text-foreground font-sans" style={{ fontSize: "12px", fontWeight: 600 }}>
                    {service.tag}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h1 className="font-[family-name:var(--font-display)] text-foreground m-0" style={{ fontSize: "42px", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                    {service.title}
                  </h1>
                </div>

                {/* Description */}
                <p className="font-sans text-foreground m-0" style={{ fontSize: "18px", lineHeight: 1.5, color: "#3d3d47" }}>
                  {service.heroDesc}
                </p>

                {/* Quote */}
                <div className="flex items-start gap-5">
                  <span className="text-foreground flex-shrink-0 font-bold" style={{ fontSize: "56px", lineHeight: 0.8 }}>"</span>
                  <p className="font-sans text-foreground m-0" style={{ fontSize: "18px", lineHeight: 1.4, color: "#3d3d47" }}>
                    {service.tag === tr("Rezidenční") ? tr("Při práci v obydleném interiéru chráníme vybavení, držíme se domluveného postupu a věnujeme pozornost detailům i závěrečnému úklidu.") : tr("Postup a harmonogram přizpůsobujeme prostoru tak, aby realizace co nejméně zasáhla do běžného provozu.")}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <p className="font-sans text-foreground m-0" style={{ fontSize: "16px", fontWeight: 400, color: "#6b7785" }}>
                    {service.tag === tr("Rezidenční") ? tr("Náš přístup k rezidenčním zakázkám") : tr("Náš přístup ke komerčním zakázkám")}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 noise-overlay" style={{ background: "linear-gradient(180deg, var(--s1) 0%, var(--s2) 50%, var(--s1) 100%)" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          {seoContent ? (
            <Reveal>
              <div className="mb-12 rounded-[28px] p-8 md:p-10" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 18px 48px rgba(15,23,42,0.05)" }}>
                <h2 className="font-[family-name:var(--font-display)] text-foreground mb-5" style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}>
                  {seoContent.heading}
                </h2>
                <p className="font-sans mb-4" style={{ fontSize: "16px", lineHeight: 1.75, color: "rgba(61, 61, 71, 1)", fontWeight: 400 }}>
                  {seoContent.intro}
                </p>
                <p className="font-sans" style={{ fontSize: "16px", lineHeight: 1.75, color: "rgba(61, 61, 71, 1)", fontWeight: 400 }}>
                  {seoContent.body}
                </p>
              </div>
            </Reveal>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-foreground mb-8" style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{tr("Co zahrnuje")}</h2>
                <div className="flex flex-col gap-4">
                  {service.features.map((f, i) => (
                    <motion.div key={f} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center mt-0.5"><Check size={12} className="text-accent" strokeWidth={2.5} /></div>
                      <span className="text-foreground/70 font-sans" style={{ fontSize: "15px", lineHeight: 1.6 }}>{f}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-foreground mb-8" style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{tr("Jak postupujeme")}</h2>
                <div className="flex flex-col gap-6">
                  {service.process.map((p, i) => (
                    <motion.div key={p.step} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-foreground/8 to-foreground/3 flex items-center justify-center group-hover:from-accent/20 group-hover:to-accent/5 transition-all duration-300">
                        <p.icon size={16} className="text-accent" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="block font-[family-name:var(--font-display)] text-foreground mb-0.5" style={{ fontSize: "16px", fontWeight: 600 }}>{p.step}</span>
                        <span className="text-foreground/40 font-sans" style={{ fontSize: "14px", lineHeight: 1.5 }}>{p.desc}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="relative rounded-[10px] overflow-hidden" style={{ background: "#e9ecf2", padding: "40px 60px", marginTop: "40px" }}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[70px] items-center" style={{ marginLeft: "30px" }}>
                {/* Left side - Pricing info */}
                <div>
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="font-[family-name:var(--font-display)] text-foreground/50 block mb-2" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{tr("Orientační ceník")}</span>
                      <span className="text-foreground font-[family-name:var(--font-display)]" style={{ fontSize: "42px", fontWeight: 500, lineHeight: 1.1 }}>
                        {service.priceHint}
                      </span>
                    </div>
                    <p className="font-sans text-foreground" style={{ fontSize: "16px", lineHeight: 1.6, color: "#3d3d47" }}>{tr("Finální cenu upřesníme po osobní prohlídce prostor a detailního seznámení se všemi požadavky.")}</p>
                  </div>
                </div>

                {/* Right side - CTA buttons */}
                <div className="flex flex-col gap-4">
                  <Link to="/kalkulacka" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-white transition-all duration-300 hover:shadow-lg" style={{ background: "#1a1a1a", fontSize: "15px", fontWeight: 600 }}>
                    {service.cta} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a href="tel:+420732333550" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-foreground border transition-all duration-300 hover:bg-white/80" style={{ fontSize: "15px", fontWeight: 600, borderColor: "#d0d0d0", backgroundColor: "#ffffff", color: "#0f172a" }}>
                    <Phone size={16} />{" "}{tr("Zavolat")}</a>
                </div>
              </div>
            </div>
          </Reveal>

          {seoContent ? (
            <Reveal delay={0.25}>
              <div className="mt-10 rounded-[28px] p-8 md:p-10" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 18px 48px rgba(15,23,42,0.05)" }}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-start">
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-foreground mb-6" style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700, lineHeight: 1.1 }}>{tr("Časté dotazy k této službě")}</h2>
                    <div className="grid gap-4">
                      {seoContent.faq.map((item) => (
                        <article key={item.q} className="rounded-2xl p-5" style={{ background: "rgba(15,23,42,0.04)" }}>
                          <h3 className="mb-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: "18px", fontWeight: 700, letterSpacing: "-0.03em", color: "#0f172a" }}>
                            {item.q}
                          </h3>
                          <p className="m-0 font-sans" style={{ fontSize: "15px", lineHeight: 1.7, color: "rgba(61, 61, 71, 1)", fontWeight: 400 }}>
                            {item.a}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
