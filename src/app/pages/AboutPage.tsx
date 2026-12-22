import { tr, perLocale } from "../../i18n";
import { SectionHead } from "../design/design";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { HeartIcon, CogIcon, UserGroupIcon, CheckCircleIcon, SparklesIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

/* Real team members matching the Figma design */
const team = perLocale(() => ([
  {
    name: "MAREK",
    role: tr("Zakladatel"),
    image: "/optimized-safe/team/marek.webp",
  },
  {
    name: "ALBERT",
    role: tr("Malíř"),
    image: "/optimized-safe/team/albert.webp",
  },
  {
    name: "VINCENT",
    role: tr("Malíř"),
    image: "/optimized-safe/team/vincent.webp",
  },
  {
    name: "LENKA",
    role: tr("Koordinace"),
    image: "/optimized-safe/team/lenka.webp",
  },
  {
    name: "PAVEL",
    role: tr("Malíř"),
    image: "/optimized-safe/team/pavel.webp",
  },
]));

const timeline = perLocale(() => ([
  { year: "~1995", title: tr("Začátky Marka"), desc: tr("Zakladatel firmy Marek začíná s malbou – postupně získává zkušenosti, které dnes čítají přes 30 let.") },
  { year: "~2015", title: tr("Založení firmy"), desc: tr("Marek zakládá firmu Malíři v černém s vizí rodinného podniku a moderního přístupu k tradičnímu řemeslu.") },
  { year: "2018", title: tr("Synové se přidávají"), desc: tr("Albert a Vincent, Markovi synové, se postupně zapojují do firmy a přinášejí novou energii.") },
  { year: "2020", title: tr("Rozšíření týmu"), desc: tr("K rodinné firmě se přidávají blízcí přátelé – Lenka a Pavel. Tým roste a kapacita se zvyšuje.") },
  { year: "2023", title: tr("1500+ zakázek"), desc: tr("Překonáváme hranici 1500 úspěšně dokončených zakázek. Důkaz poctivé manuální práce.") },
  { year: "2026", title: tr("Nová éra"), desc: tr("Online kalkulačka, digitální procesy a neustálý růst. Za námi je přes 30 let zkušeností.") },
]));

const values = perLocale(() => ([
  { icon: CogIcon, title: tr("Preciznost"), desc: tr("Každý detail se počítá."), gradient: "from-[#1e3a5f]/25" },
  { icon: HeartIcon, title: tr("Vášeň"), desc: tr("Poctivá manuální práce nás baví."), gradient: "from-[#c08050]/25" },
  { icon: UserGroupIcon, title: tr("Rodinné hodnoty"), desc: tr("Jsme rodina — a tak přistupujeme i ke klientům."), gradient: "from-[#8a9a7a]/25" },
  { icon: ShieldCheckIcon, title: tr("Spolehlivost"), desc: tr("Na naše slovo se můžete spolehnout."), gradient: "from-accent/25" },
  { icon: SparklesIcon, title: tr("Kvalita"), desc: tr("Pouze ověřené materiály a profesionální vybavení."), gradient: "from-[#1e3a5f]/25" },
  { icon: CheckCircleIcon, title: tr("Tradice"), desc: tr("Přes 30 let zkušeností zakladatele."), gradient: "from-[#c08050]/25" },
]));

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-100px" });
  const heroTitleStyle = {
    fontSize: "clamp(32px, 4vw, 56px)",
    fontWeight: 600,
    lineHeight: 1.2,
    fontFamily: "'Sora', sans-serif",
    letterSpacing: "-0.045em",
  } as const;

  const heroAccentStyle = {
    color: "#2563eb",
    fontFamily: "'Sora', sans-serif",
    fontWeight: 400,
    fontStyle: "italic",
    letterSpacing: "-0.045em",
  } as const;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-6 noise-overlay overflow-hidden" style={{ background: "linear-gradient(160deg, #ffffff 0%, #f4f8ff 52%, #ffffff 100%)" }}>
        <div className="absolute w-[700px] h-[700px] -top-[200px] -right-[200px] rounded-full blur-[200px] animate-float-slow pointer-events-none" style={{ background: "rgba(37,99,235,0.10)" }} />
        <div className="absolute w-[400px] h-[400px] bottom-0 -left-[100px] rounded-full blur-[150px] animate-float-reverse pointer-events-none" style={{ background: "rgba(124,58,237,0.08)" }} />
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <SectionHead h1 id="page-title" label={tr("O nás")} title={tr("Česká rodinná firma, která společně")} accent={tr("má přes 30 let zkušeností")} lead={<>{tr("Naše firma se věnuje tradičnímu řemeslu. Zakladatel firmy, Marek, má s malbou jako takovou zkušenosti už přes 30 let. Jeho dva synové Albert a Vincent a blízcí přátelé se postupně přidali. Poctivá, manuální práce nás baví a důkazem toho je přes 1500 úspěšně dokončených zakázek.")}</>} />
        </div>
      </section>

      {/* Team — matching the Figma design with 5 members in a row */}
      <section className="relative py-12 md:py-20 noise-overlay" style={{ background: "linear-gradient(180deg, var(--s1) 0%, var(--s2) 100%)" }}>
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-[200px] pointer-events-none" style={{ background: "var(--orb-accent)" }} />
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center group"
                >
                  <div className="relative w-full aspect-[3/4] rounded-[24px] overflow-hidden mb-5" style={{ border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 16px 40px rgba(15,23,42,0.06)" }}>
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <span className="text-foreground font-[family-name:var(--font-display)] tracking-widest" style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em" }}>
                    {member.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 md:mt-16"><SectionHead id="about-team" label={tr("Náš tým")} title={tr("Jsme Malíři")} accent={tr("v černém")} /></div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-12 md:py-20 noise-overlay" ref={timelineRef} style={{ background: "linear-gradient(180deg, var(--s2) 0%, var(--s1) 50%, var(--s2) 100%)" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <Reveal>
            <SectionHead id="about-path" label={tr("Naše cesta")} title={tr("Přes 30 let")} accent={tr("vývoje")} />
          </Reveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-foreground/8">
              <motion.div className="w-full origin-top" style={{ background: "linear-gradient(180deg, var(--accent), transparent)" }} initial={{ scaleY: 0 }} animate={timelineInView ? { scaleY: 1 } : {}} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }} />
            </div>
            <div className="flex flex-col gap-12">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.1}>
                  <div className={`relative flex items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} pl-12 md:pl-0`}>
                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-1 w-3 h-3 rounded-full bg-accent shadow-lg shadow-accent/30 z-10" />
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                      <span className="font-[family-name:var(--font-display)] text-accent block mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>{item.year}</span>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "20px", fontWeight: 600 }}>{item.title}</h3>
                      <p className="font-sans" style={{ fontSize: "14px", lineHeight: 1.7, color: "#5b6877", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 500 }}>{item.desc}</p>
                    </div>
                    <div className="hidden md:block flex-1" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-12 md:py-20 noise-overlay" style={{ background: "linear-gradient(180deg, var(--s2) 0%, var(--s1) 100%)" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <Reveal>
            <SectionHead id="about-values" label={tr("Hodnoty")} title={tr("Na čem")} accent={tr("stavíme")} />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group p-7 rounded-[26px] transition-all duration-500 hover:-translate-y-1" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 16px 42px rgba(15,23,42,0.05)" }}>
                  <div className="mb-5">
                    <v.icon className="w-5 h-5 text-[#2563eb]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.035em", color: "#0f172a" }}>{v.title}</h3>
                  <p className="font-sans" style={{ fontSize: "14px", lineHeight: 1.7, color: "#5b6877", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 500 }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
