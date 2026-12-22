import { getLocale, tr, perLocale } from "../../i18n";
import { CZK_PER_EUR, money } from "../../lib/money";
import { SectionHead } from "../design/design";
import { ComponentType, SVGProps, useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  CalculatorIcon, HomeIcon, Cog6ToothIcon, CheckBadgeIcon, ChatBubbleLeftIcon,
  UserIcon, CheckIcon, XMarkIcon, PhoneIcon, EnvelopeIcon, MapPinIcon, CalendarIcon,
  PaperAirplaneIcon, SparklesIcon, CheckCircleIcon, ExclamationTriangleIcon, ArrowTopRightOnSquareIcon,
  Square3Stack3DIcon, PaintBrushIcon, ShieldCheckIcon, TrashIcon, ArrowPathIcon, ArrowsPointingOutIcon
} from "@heroicons/react/24/outline";
import { emailRegex, phoneRegex, type AreaType, type CeilingHeight, type RepairType, type YesNo, type CleaningType, type PaintType } from "@/lib/calculatorInquiry";
import { calculatePaintingPrice } from "@/lib/pricing";
import { trackConversion } from "@/lib/analytics";

interface FormState {
  selectedWork: AreaType;
  totalArea: string;
  ceilingHeightForPrice: CeilingHeight;
  repairType: RepairType;
  material: YesNo;
  paintType: PaintType;
  furnitureMoving: YesNo;
  covering: YesNo;
  cleaning: CleaningType;
  emptySpace: YesNo;
  carpets: YesNo;
  roomCount: string;
  spaceType: string;
  additionalInfo: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  realizationDate: string;
  website: string;
}

const faqItems = perLocale(() => ([
  {
    q: tr("Je cena z kalkulačky finální?"),
    a: tr("Ne. Kalkulačka slouží pro orientační nacenění. Přesnou cenu potvrzujeme po upřesnění detailů zakázky a stavu povrchů."),
  },
  {
    q: tr("Za jak dlouho dostanu odpověď na poptávku?"),
    a: tr("Poptávky zpracováváme průběžně a ve většině případů reagujeme nejpozději do 24 hodin telefonicky nebo emailem."),
  },
  {
    q: tr("Co když se formulář nepodaří odeslat?"),
    a: tr("Na stránce se zobrazí záložní kontakt. Můžete ihned zavolat nebo poslat email s předvyplněnou poptávkou."),
  },
]));

/* ─── HELPERS ─── */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const displayRef = useRef(value);
  useEffect(() => {
    const start = displayRef.current;
    const diff = value - start;
    if (diff === 0) return;
    const duration = 500;
    const t0 = performance.now();
    let frameId = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const nextValue = Math.round(start + diff * eased);
      displayRef.current = nextValue;
      setDisplay(nextValue);
      if (p < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);
  const shown = getLocale() === "en" ? Math.round(display / CZK_PER_EUR).toLocaleString("en-GB") : display.toLocaleString("cs-CZ");
  return <><b>{shown}</b></>;
}

/* ─── SUB-COMPONENTS ─── */

function RadioCard({
  selected,
  onClick,
  label,
  descriptions,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  descriptions?: string[];
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`relative w-full flex items-center gap-4 p-5 rounded-xl border text-left transition-all duration-300 ${
        selected
          ? "border-accent/30 bg-accent/8 shadow-lg shadow-accent/8"
          : "border-foreground/8 bg-foreground/[0.02] hover:border-foreground/10 hover:bg-foreground/[0.04]"
      }`}
    >
      <div
        className={`flex-shrink-0 w-5 h-5 rounded-full transition-all duration-300 ${
          selected ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" : "border border-foreground/20"
        }`}
      />
      <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {children}
          <span className="text-foreground font-sans" style={{ fontSize: "15px", fontWeight: 400 }}>
            {label}
          </span>
        </div>
        {descriptions && descriptions.length > 0 && (
          <>
            <div className="hidden sm:block w-px h-9 bg-foreground/8 flex-shrink-0" />
            <div className="flex flex-col gap-0.5 flex-1 pl-5 sm:pl-0">
              {descriptions.map((d) => (
                <span key={d} className="text-foreground/35 font-sans" style={{ fontSize: "12px", lineHeight: 1.3 }}>
                  {d}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </button>
  );
}

function ServiceToggle({
  selected,
  onClick,
  label,
  isPositive,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  isPositive: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`relative w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-300 ${
        selected
          ? "border-accent/30 bg-accent/8 shadow-lg shadow-accent/8"
          : "border-foreground/8 bg-foreground/[0.02] hover:border-foreground/10"
      }`}
    >
      <div
        className={`flex-shrink-0 w-2 h-2 rounded-full transition-all duration-300 ${
          selected ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" : "border border-foreground/20"
        }`}
      />
      <div className="flex items-center gap-2.5 flex-1">
        {isPositive ? (
          <CheckIcon className={`w-4 h-4 flex-shrink-0 transition-colors ${selected ? "text-blue-500" : "text-foreground/30"}`} />
        ) : (
          <XMarkIcon className={`w-4 h-4 flex-shrink-0 transition-colors ${selected ? "text-red-400" : "text-foreground/30"}`} />
        )}
        <span className="text-foreground font-sans" style={{ fontSize: "14px", fontWeight: 400 }}>
          {label}
        </span>
      </div>
    </button>
  );
}

function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
  delay = 0,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="p-7 md:p-8 rounded-[28px]" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 18px 48px rgba(15,23,42,0.05)" }}>
        <div className="flex items-center gap-3 mb-7">
          <Icon className="w-5 h-5 text-foreground flex-shrink-0" strokeWidth={1.5} />
          <div>
            <h2 className="text-foreground font-[family-name:var(--font-display)]" style={{ fontSize: "20px", fontWeight: 600 }}>
              {title}
            </h2>
            {subtitle && (
              <span className="text-foreground/35 font-sans" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>
                {subtitle}
              </span>
            )}
          </div>
        </div>
        {children}
      </div>
    </Reveal>
  );
}

/* ─── MAIN COMPONENT ─── */
export default function CalculatorPage() {
  const submissionIdRef = useRef<string | null>(null);
  const [form, setForm] = useState<FormState>({
    selectedWork: "Půdorys",
    totalArea: "",
    ceilingHeightForPrice: "250",
    repairType: "Malé",
    material: "Ano",
    paintType: "Bílá na bílou",
    furnitureMoving: "Ano",
    covering: "Ano",
    cleaning: "Potřebuji",
    emptySpace: "Ano",
    carpets: "Ne",
    roomCount: "",
    spaceType: "Pokoj",
    additionalInfo: "",
    name: "",
    phone: "+420 ",
    email: "",
    address: "",
    realizationDate: "",
    website: "",
  });

  const [emailErr, setEmailErr] = useState(false);
  const [phoneErr, setPhoneErr] = useState(false);
  const [areaErr, setAreaErr] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [showFallback, setShowFallback] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);

  const set = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((prev) => ({ ...prev, [key]: value })),
    []
  );

  const totalPrice = useMemo(() => calculatePaintingPrice(form), [form]);

  const hasAreaValid = useMemo(() => (Number(form.totalArea) || 0) > 0, [form.totalArea]);

  const hasContactDetailsValid = useMemo(() => {
    const e = form.email.trim();
    const p = form.phone.trim();
    return (
      form.name.trim() !== "" &&
      form.address.trim() !== "" &&
      form.realizationDate.trim() !== "" &&
      e !== "" &&
      p !== "" &&
      p !== "+420" &&
      emailRegex.test(e) &&
      phoneRegex.test(p)
    );
  }, [form.address, form.email, form.name, form.phone, form.realizationDate]);

  useEffect(() => {
    if (hasAreaValid && areaErr) {
      setAreaErr(false);
    }
  }, [hasAreaValid, areaErr]);

  const validateEmail = useCallback(
    (val: string) => {
      set("email", val);
      setEmailErr(val.length > 0 && !emailRegex.test(val));
      if (val.trim() !== "" && form.phone.trim() !== "" && phoneRegex.test(form.phone) && emailRegex.test(val)) {
        setSubmitMsg(null);
      }
    },
    [form.phone, set]
  );

  const validatePhone = useCallback(
    (val: string) => {
      set("phone", val);
      setPhoneErr(val.length > 0 && val !== "+420 " && !phoneRegex.test(val));
      if (val.trim() !== "" && form.email.trim() !== "" && phoneRegex.test(val) && emailRegex.test(form.email)) {
        setSubmitMsg(null);
      }
    },
    [form.email, set]
  );

  useEffect(() => {
    if (!submitting) {
      setSubmitProgress(submitted ? 100 : 0);
      return;
    }

    setSubmitProgress(12);
    const steps = [28, 46, 64, 78, 90];
    let index = 0;
    const timer = window.setInterval(() => {
      setSubmitProgress((current) => {
        if (current >= 90) return current;
        const next = steps[index] ?? 90;
        index += 1;
        return next;
      });
    }, 220);

    return () => window.clearInterval(timer);
  }, [submitting, submitted]);

  /* ─── MAILTO FALLBACK ─── */
  const createMailtoLink = useCallback(() => {
    const yn = (v: string) => tr(v, v === "Ano" ? "Yes" : "No");
    const none = tr("Neuvedeno", "Not given");
    const rows = [
      tr("Nová poptávka malířských prací", "New painting enquiry"), "",
      `${tr("Jméno")}: ${form.name || none}`, `E-mail: ${form.email}`, `${tr("Telefon")}: ${form.phone}`,
      `${tr("Adresa", "Address")}: ${form.address || none}`,
      `${tr("Termín")}: ${form.realizationDate ? new Date(form.realizationDate).toLocaleDateString(tr("cs-CZ", "en-GB")) : none}`, "",
      `${tr("Typ plochy")}: ${form.selectedWork === "Půdorys" ? tr("Podlahová plocha") : tr("Stěnová plocha")}`,
      `${tr("Celková plocha", "Total area")}: ${form.totalArea || "0"} m²`,
      ...(form.selectedWork === "Půdorys" ? [`${tr("Výška stropu")}: ${form.ceilingHeightForPrice} cm`] : []),
      `${tr("Barvu zajistí", "Paint supplied by")}: ${form.material === "Ano" ? tr("Malíř", "Painter") : tr("Zákazník")}`,
      `${tr("Typ barvy", "Paint")}: ${tr(form.paintType, ({ "Bílá na bílou": "White on white", "Tónovaná barva na bílou": "Tinted on white", "Bílá na tónovanou barvu": "White over tinted" } as Record<string, string>)[form.paintType])}`,
      `${tr("Posunutí nábytku")}: ${yn(form.furnitureMoving)}`, `${tr("Zakrývání", "Covering")}: ${yn(form.covering)}`,
      `${tr("Úklid", "Clean-up")}: ${tr(form.cleaning, form.cleaning === "Potřebuji" ? "Yes" : "No")}`,
      `${tr("Typ opravy")}: ${tr(form.repairType, ({ "Malé": "Minor", "Střední": "Medium", "Velké": "Major", "Žádné": "None" } as Record<string, string>)[form.repairType])}`,
      `${tr("Počet místností")}: ${form.roomCount || none}`, `${tr("Typ prostoru")}: ${tr(form.spaceType)}`,
      `${tr("Prázdný prostor", "Empty space")}: ${yn(form.emptySpace)}`, `${tr("Koberce", "Carpets")}: ${yn(form.carpets)}`, "",
      `${tr("Orientační cena")}: ${money(totalPrice, getLocale())}`, "",
      `${tr("Doplňující informace")}: ${form.additionalInfo || none}`,
    ];
    const subject = encodeURIComponent(`${tr("Poptávka malířských prací", "Painting enquiry")} - ${form.name || tr("Nový zákazník")}`);
    const body = encodeURIComponent(rows.join("\n"));
    return `mailto:info@malirivcernem.cz?subject=${subject}&body=${body}`;
  }, [form, totalPrice]);

  /* ─── SUBMIT ─── */
  const handleSubmit = useCallback(async () => {
    if (submitting || submitted) return;

    if (!hasAreaValid) {
      setAreaErr(true);
      setSubmitMsg({ text: tr("Před odesláním vyplňte prosím plochu v m²."), type: "error" });
      setShowFallback(false);
      return;
    }

    if (!hasContactDetailsValid) return;

    setSubmitting(true);
    setSubmitMsg(null);
    setShowFallback(false);

    try {
      submissionIdRef.current ??=
        globalThis.crypto?.randomUUID?.() ?? `calculator-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const response = await fetch("/api/calculator-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Idempotency-Key": submissionIdRef.current,
        },
        body: JSON.stringify({
          ...form,
          totalPrice,
          locale: getLocale(),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        throw new Error((data.message && tr(data.message)) || tr("Odeslání se nepodařilo."));
      }

      setSubmitProgress(100);
      setSubmitted(true);
      setSubmitMsg({ text: (data.message && tr(data.message)) || tr("Poptávka byla odeslána."), type: "success" });
      trackConversion("calculator_inquiry_submitted", {
        areaType: form.selectedWork,
        area: Number(form.totalArea) || 0,
        quotedPrice: totalPrice,
      });
      submissionIdRef.current = null;
    } catch {
      setSubmitMsg({ text: tr("Automatické odesílání není momentálně dostupné. Použijte prosím přímý kontakt:"), type: "error" });
      setShowFallback(true);
    } finally {
      setSubmitting(false);
    }
  }, [form, totalPrice, hasAreaValid, hasContactDetailsValid, submitting, submitted]);

  /* ─── INPUT STYLE ─── */
  const inputCls = "w-full px-4 py-3.5 rounded-xl border bg-foreground/[0.02] text-foreground font-sans transition-all duration-300 focus:outline-none focus:shadow-lg placeholder:text-foreground/20";
  const inputNormal = `${inputCls} border-foreground/8 focus:border-accent/50 focus:bg-foreground/[0.04] focus:shadow-accent/5`;
  const inputGreen = `${inputCls} border-slate-400/50 border-2 focus:border-slate-400 focus:bg-foreground/[0.04] focus:shadow-slate-400/10`;
  const inputError = `${inputCls} border-red-400 bg-red-400/5 focus:border-red-400 focus:shadow-red-400/10`;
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
      {/* ─── HERO ─── */}
      <section
        className="relative pt-32 pb-6 noise-overlay overflow-hidden"
        style={{ background: "linear-gradient(160deg, var(--s1) 0%, var(--s3) 40%, var(--s1) 100%)" }}
      >
        <div className="absolute w-[600px] h-[600px] -top-[200px] left-1/3 rounded-full blur-[200px] pointer-events-none" style={{ background: "var(--orb-accent)" }} />
        <div className="absolute w-[400px] h-[400px] bottom-0 -right-[100px] rounded-full blur-[150px] pointer-events-none" style={{ background: "var(--orb-navy)" }} />

        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <div>
            <SectionHead h1 id="page-title" label={tr("Online kalkulačka")} title={tr("Kalkulačka a")} accent={tr("poptávka")} lead={tr("Online kalkulačka malování v Praze slouží pro rychlé orientační nacenění malování bytu, pokoje, kanceláře nebo společných prostor domu.")} />
            <p className="mx-auto max-w-3xl text-center font-sans text-[#52525b]" style={{ fontSize: "13px", lineHeight: 1.6 }}>{tr("Ceny jsou přibližné. Přesnou cenu upřesníme vždy až osobně na místě. Pokud jste s orientační cenou spokojeni, vyplňte prosím povinné údaje a klikněte na odeslat. Ozveme se vám nejpozději do 24 hodin a domluvíme podrobnosti.")}</p>
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT ─── */}
      <section className="relative py-8 md:py-12 noise-overlay" style={{ background: "linear-gradient(180deg, var(--s1) 0%, var(--s2) 50%, var(--s1) 100%)" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
            {/* ─── LEFT COLUMN ─── */}
            <div className="flex flex-col gap-7">
              {/* CARD 1: Typ plochy */}
              <SectionCard icon={HomeIcon} title={tr("Typ plochy")} delay={0}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  <RadioCard
                    selected={form.selectedWork === "Půdorys"}
                    onClick={() => set("selectedWork", "Půdorys")}
                    label={tr("Podlahová plocha")}
                    descriptions={[tr("rozměr podlahy —"), tr("např. 5×4m = 20 m²")]}
                  />
                  <RadioCard
                    selected={form.selectedWork === "Stěna"}
                    onClick={() => set("selectedWork", "Stěna")}
                    label={tr("Stěnová plocha")}
                    descriptions={[tr("každá stěna i strop"), tr("počítána a sečtena")]}
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>{tr("Celková plocha (m²)")}</label>
                  <input
                    type="number"
                    placeholder={tr("Zadejte plochu v m²")}
                    value={form.totalArea}
                    onChange={(e) => {
                      set("totalArea", e.target.value);
                      if (e.target.value) setAreaErr(false);
                    }}
                    className={areaErr ? inputError : inputGreen}
                    style={{ fontSize: "15px" }}
                    min="0"
                    required
                  />
                  {areaErr && (
                    <div className="flex items-center gap-2 mt-2 text-red-400" style={{ fontSize: "12px" }}>
                      <ExclamationTriangleIcon className="w-3.5 h-3.5" />
                      <span>{tr("Pro odeslání je potřeba vyplnit plochu v m².")}</span>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {form.selectedWork === "Půdorys" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 rounded-xl bg-foreground/[0.02] border border-foreground/5">
                        <label className="block text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "14px", fontWeight: 600 }}>{tr("Výška stropu")}{" "}<span className="text-foreground/30 font-sans" style={{ fontSize: "12px", fontWeight: 400 }}>{tr("(ovlivňuje cenu)")}</span>
                        </label>
                        <select
                          value={form.ceilingHeightForPrice}
                          onChange={(e) => set("ceilingHeightForPrice", e.target.value as CeilingHeight)}
                          className={`${inputNormal} cursor-pointer appearance-none py-3`}
                          style={{ fontSize: "14px" }}
                        >
                          <option value="250">{tr("250 cm - standardní")}</option>
                          <option value="350">{tr("350 cm - vyšší")}</option>
                          <option value="450">{tr("450 cm - velmi vysoký")}</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SectionCard>

              {/* CARD 2: Materiál a služby */}
              <SectionCard icon={Square3Stack3DIcon} title={tr("Materiál a služby")} subtitle={tr("ovlivňující cenu")} delay={0.05}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:items-stretch">
                  <div className="flex flex-col gap-8 h-full">
                    <div>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>
                        <PaintBrushIcon className="w-3.5 h-3.5 inline mr-2 text-[#2563eb]" />{tr("Barvu zajistí malíř?")}</h3>
                      <div className="flex flex-col gap-2.5">
                        <ServiceToggle selected={form.material === "Ano"} onClick={() => set("material", "Ano")} label={tr("Ano, malíř zajistí")} isPositive />
                        <ServiceToggle selected={form.material === "Ne"} onClick={() => set("material", "Ne")} label={tr("Ne, mám vlastní")} isPositive={false} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>
                        <PaintBrushIcon className="w-3.5 h-3.5 inline mr-2 text-[#2563eb]" />{tr("Jakou barvou budeme malovat?")}</h3>
                      <div className="flex flex-col gap-2.5">
                        <RadioCard
                          selected={form.paintType === "Bílá na bílou"}
                          onClick={() => set("paintType", "Bílá na bílou")}
                          label={tr("Bílá na bílou")}
                          descriptions={[tr("v ceně")]}
                        />
                        <RadioCard
                          selected={form.paintType === "Tónovaná barva na bílou"}
                          onClick={() => set("paintType", "Tónovaná barva na bílou")}
                          label={tr("Tónovaná barva na bílou")}
                          descriptions={["+ cena barvy + 30 %"]}
                        />
                        <RadioCard
                          selected={form.paintType === "Bílá na tónovanou barvu"}
                          onClick={() => set("paintType", "Bílá na tónovanou barvu")}
                          label={tr("Bílá na tónovanou barvu")}
                          descriptions={[tr("barva v ceně + 30 %")]}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 md:justify-between h-full">
                    <div>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "15px", fontWeight: 500 }}>
                        <ArrowsPointingOutIcon className="w-3.5 h-3.5 inline mr-2 text-[#2563eb]" />{tr("Posunutí nábytku?")}</h3>
                      <div className="flex flex-col gap-2.5">
                        <ServiceToggle selected={form.furnitureMoving === "Ano"} onClick={() => set("furnitureMoving", "Ano")} label={tr("Ano, potřebuji")} isPositive />
                        <ServiceToggle selected={form.furnitureMoving === "Ne"} onClick={() => set("furnitureMoving", "Ne")} label={tr("Ne, vyřeším sám")} isPositive={false} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "15px", fontWeight: 500 }}>
                        <ShieldCheckIcon className="w-3.5 h-3.5 inline mr-2 text-[#2563eb]" />{tr("Zakrývání, oblepování?")}</h3>
                      <div className="flex flex-col gap-2.5">
                        <ServiceToggle selected={form.covering === "Ano"} onClick={() => set("covering", "Ano")} label={tr("Ano, chci")} isPositive />
                        <ServiceToggle selected={form.covering === "Ne"} onClick={() => set("covering", "Ne")} label={tr("Není potřeba")} isPositive={false} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "15px", fontWeight: 500 }}>
                        <SparklesIcon className="w-3.5 h-3.5 inline mr-2 text-[#2563eb]" />{tr("Úklid po práci?")}</h3>
                      <div className="flex flex-col gap-2.5">
                        <ServiceToggle selected={form.cleaning === "Potřebuji"} onClick={() => set("cleaning", "Potřebuji")} label={tr("Potřebuji")} isPositive />
                        <ServiceToggle selected={form.cleaning === "Nepotřebuji"} onClick={() => set("cleaning", "Nepotřebuji")} label={tr("Nepotřebuji")} isPositive={false} />
                      </div>
                    </div>
                  </div>
                </div>
              </SectionCard>

              {/* CARD 3: Typ opravy */}
              <SectionCard icon={Cog6ToothIcon} title={tr("Typ opravy")} delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <RadioCard
                    selected={form.repairType === "Malé"}
                    onClick={() => set("repairType", "Malé")}
                    label={tr("Malé opravy")}
                    descriptions={[tr("malé dírky, vyplnění otvorů"), tr("a opravu drobných trhlin")]}
                  />
                  <RadioCard
                    selected={form.repairType === "Střední"}
                    onClick={() => set("repairType", "Střední")}
                    label={tr("Střední opravy")}
                    descriptions={[tr("lokální škrábání menších"), tr("ploch, rozsáhlejší trhliny")]}
                  />
                  <RadioCard
                    selected={form.repairType === "Velké"}
                    onClick={() => set("repairType", "Velké")}
                    label={tr("Velké opravy")}
                    descriptions={[tr("rozsáhlejší škrábání"), tr("a opravy na větších plochách")]}
                  />
                  <RadioCard
                    selected={form.repairType === "Žádné"}
                    onClick={() => set("repairType", "Žádné")}
                    label={tr("Žádné opravy")}
                    descriptions={[tr("pouze malování"), tr("bez přípravných prací")]}
                  />
                </div>
              </SectionCard>

              {/* CARD 4: Další údaje */}
              <SectionCard icon={Cog6ToothIcon} title={tr("Další údaje")} delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Empty space */}
                  <div>
                    <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>{tr("Prázdný prostor?")}</h3>
                    <div className="flex flex-col gap-2.5">
                      <ServiceToggle selected={form.emptySpace === "Ano"} onClick={() => set("emptySpace", "Ano")} label={tr("Ano, prázdný")} isPositive />
                      <ServiceToggle selected={form.emptySpace === "Ne"} onClick={() => set("emptySpace", "Ne")} label={tr("Ne, zařízený")} isPositive={false} />
                    </div>
                  </div>
                  {/* Carpets */}
                  <div>
                    <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>{tr("Koberce na podlaze?")}</h3>
                    <div className="flex flex-col gap-2.5">
                      <ServiceToggle selected={form.carpets === "Ano"} onClick={() => set("carpets", "Ano")} label={tr("Ano, jsou koberce")} isPositive />
                      <ServiceToggle selected={form.carpets === "Ne"} onClick={() => set("carpets", "Ne")} label={tr("Ne, holá podlaha")} isPositive={false} />
                    </div>
                  </div>
                  {/* Room count */}
                  <div>
                    <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>{tr("Počet místností")}</h3>
                    <input
                      type="number"
                      placeholder={tr("Např. 3")}
                      value={form.roomCount}
                      onChange={(e) => set("roomCount", e.target.value)}
                      className={inputNormal}
                      style={{ fontSize: "15px", borderColor: "var(--accent)" }}
                      min="1"
                    />
                  </div>
                  {/* Space type */}
                  <div>
                    <h3 className="text-foreground font-[family-name:var(--font-display)] mb-3" style={{ fontSize: "15px", fontWeight: 500 }}>{tr("Typ prostoru")}</h3>
                    <select
                      value={form.spaceType}
                      onChange={(e) => set("spaceType", e.target.value)}
                      className={`${inputNormal} cursor-pointer appearance-none`}
                      style={{ fontSize: "15px" }}
                    >
                      <option value="Pokoj">{tr("Pokoj")}</option>
                      <option value="Byt">{tr("Byt")}</option>
                      <option value="Dům">{tr("Dům")}</option>
                      <option value="Společné prostory">{tr("Společné prostory")}</option>
                      <option value="Obchod">{tr("Obchod")}</option>
                      <option value="Pension">{tr("Pension")}</option>
                      <option value="Kancelář">{tr("Kancelář")}</option>
                    </select>
                  </div>
                </div>
              </SectionCard>

              {/* CARD 5: Doplňující informace */}
              <SectionCard icon={ChatBubbleLeftIcon} title={tr("Doplňující informace")} delay={0.2}>
                <textarea
                  placeholder={tr("Zde můžete napsat jakékoli dodatečné informace o práci...")}
                  value={form.additionalInfo}
                  onChange={(e) => set("additionalInfo", e.target.value)}
                  className={`${inputNormal} resize-vertical min-h-[120px]`}
                  style={{ fontSize: "15px" }}
                  rows={5}
                />
              </SectionCard>
            </div>

            {/* ─── RIGHT COLUMN (SIDEBAR) ─── */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-[88px] lg:self-start">
              {/* Price Card */}
              <Reveal delay={0.1}>
                <div
                  className="relative rounded-2xl p-8 text-center overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #111827, #1f2937, #374151)" }}
                >
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-5" style={{
                    backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.5) 8px, rgba(255,255,255,0.5) 8.5px)",
                  }} />
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(184,168,138,0.06), rgba(192,128,80,0.06))" }} />

                  <div className="relative z-10">
                    <p className="text-white/50 font-sans mb-4" style={{ fontSize: "15px", fontWeight: 300 }}>{tr("Orientační cena pro standardní bílý nátěr")}</p>
                    <div className="font-[family-name:var(--font-display)] text-white mb-3" style={{ fontSize: "clamp(48px, 8vw, 72px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
                      <AnimatedPrice value={totalPrice} />
                    </div>
                    <p style={{ fontSize: "28px", fontWeight: 300, color: "var(--accent)" }}>{tr("Kč")}</p>
                  </div>
                </div>
              </Reveal>

              {/* Contact Form */}
              <Reveal delay={0.15}>
                <div className="p-7 rounded-[28px]" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 18px 48px rgba(15,23,42,0.05)" }}>
                  <div className="flex items-center gap-3 mb-6">
                    <UserIcon className="w-5 h-5 text-foreground flex-shrink-0" />
                    <h2 className="text-foreground font-[family-name:var(--font-display)]" style={{ fontSize: "18px", fontWeight: 600 }}>{tr("Kontaktní údaje")}</h2>
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="calculator-website">{tr("Webová stránka")}</label>
                      <input
                        id="calculator-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => set("website", e.target.value)}
                      />
                    </div>
                    {/* Name */}
                    <div>
                      <label htmlFor="calculator-name" className="block font-sans mb-2" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>{tr("Jméno")}</label>
                      <input
                        id="calculator-name"
                        name="name"
                        type="text"
                        maxLength={120}
                        autoComplete="name"
                        placeholder={tr("Vaše jméno")}
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={inputNormal}
                        style={{ fontSize: "14px" }}
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="calculator-phone" className="block font-sans mb-2" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>{tr("Telefon")}{" "}{!form.phone.trim() || !phoneRegex.test(form.phone) ? <span className="text-red-400 italic" style={{ fontSize: "11px" }}>{tr("nutné vyplnit")}</span> : null}
                      </label>
                      <input
                        id="calculator-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+420 123 456 789"
                        value={form.phone}
                        onChange={(e) => validatePhone(e.target.value)}
                        className={phoneErr ? inputError : inputNormal}
                        style={{ fontSize: "14px" }}
                        required
                      />
                      {phoneErr && (
                        <div className="flex items-center gap-2 mt-2 text-red-400" style={{ fontSize: "12px" }}>
                          <ExclamationTriangleIcon className="w-3.5 h-3.5" />
                          <span>{tr("Neplatný formát (použijte: +420 123 456 789)")}</span>
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="calculator-email" className="block font-sans mb-2" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>
                        E-mail {!form.email.trim() || !emailRegex.test(form.email) ? <span className="text-red-400 italic" style={{ fontSize: "11px" }}>{tr("nutné vyplnit")}</span> : null}
                      </label>
                      <input
                        id="calculator-email"
                        name="email"
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        placeholder={tr("vas@email.cz")}
                        value={form.email}
                        onChange={(e) => validateEmail(e.target.value)}
                        className={emailErr ? inputError : inputNormal}
                        style={{ fontSize: "14px" }}
                        required
                      />
                      {emailErr && (
                        <div className="flex items-center gap-2 mt-2 text-red-400" style={{ fontSize: "12px" }}>
                          <ExclamationTriangleIcon className="w-3.5 h-3.5" />
                          <span>{tr("Neplatný formát emailu")}</span>
                        </div>
                      )}
                    </div>

                    {/* Address */}
                    <div>
                      <label htmlFor="calculator-address" className="block font-sans mb-2" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>{tr("Adresa výmalby")}</label>
                      <input
                        id="calculator-address"
                        name="address"
                        type="text"
                        maxLength={250}
                        autoComplete="street-address"
                        placeholder={tr("Ulice, město")}
                        value={form.address}
                        onChange={(e) => set("address", e.target.value)}
                        className={inputNormal}
                        style={{ fontSize: "14px" }}
                        required
                      />
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-foreground font-[family-name:var(--font-display)] mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>{tr("Termín realizace")}</label>
                      <input
                        type="date"
                        value={form.realizationDate}
                        onChange={(e) => set("realizationDate", e.target.value)}
                        className={inputGreen}
                        style={{ fontSize: "14px" }}
                        required
                      />
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Mobile price (visible on mobile only before submit button) */}
              <div className="lg:hidden">
                <div
                  className="relative rounded-xl p-6 text-center overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #1f2937, #111827, #374151)" }}
                >
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(184,168,138,0.06), rgba(192,128,80,0.06))" }} />
                  <div className="relative z-10">
                    <p className="text-white/50 font-sans mb-2" style={{ fontSize: "14px" }}>{tr("Orientační cena pro standardní bílý nátěr")}</p>
                    <div className="font-[family-name:var(--font-display)] text-white" style={{ fontSize: "48px", fontWeight: 300 }}>
                      <AnimatedPrice value={totalPrice} />
                    </div>
                    <p style={{ fontSize: "24px", fontWeight: 300, color: "var(--accent)" }}>{tr("Kč")}</p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Reveal delay={0.2}>
                <button
                  onClick={handleSubmit}
                  disabled={!hasContactDetailsValid || submitting || submitted}
                  className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-[family-name:var(--font-display)] transition-all duration-300 ${
                    submitted
                      ? "bg-emerald-600 text-white cursor-default"
                      : submitting
                        ? "bg-[linear-gradient(135deg,var(--accent),var(--copper))] text-white cursor-wait"
                        : hasContactDetailsValid
                          ? "text-white shadow-xl shadow-accent/20 hover:shadow-2xl hover:shadow-accent/30 hover:scale-[1.01] active:scale-[0.99]"
                          : "bg-foreground/10 text-foreground/25 cursor-not-allowed"
                  }`}
                  style={{
                    fontSize: "18px",
                    fontWeight: 500,
                    ...(hasContactDetailsValid && !submitting && !submitted ? { background: "linear-gradient(135deg, var(--accent), var(--copper))" } : {}),
                  }}
                >
                  {submitted ? (
                    <>
                      <CheckCircleIcon className="w-5.5 h-5.5" />{tr("POPTÁVKA ODESLÁNA")}</>
                  ) : submitting ? (
                    <>
                      <ArrowPathIcon className="w-5.5 h-5.5 animate-spin" />{tr("ODESÍLÁM POPTÁVKU")}</>
                  ) : (
                    <>
                      <PaperAirplaneIcon className="w-5 h-5" />{tr("ODESLAT POPTÁVKU")}</>
                  )}
                </button>
              </Reveal>

              <AnimatePresence>
                {submitting && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="overflow-hidden rounded-xl border border-accent/15 bg-accent/5 px-4 py-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <span className="font-sans text-foreground/70" style={{ fontSize: "13px", fontWeight: 600 }}>{tr("Odesílání poptávky")}</span>
                      <span className="font-sans text-accent" style={{ fontSize: "13px", fontWeight: 700 }}>
                        {submitProgress}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, var(--accent), var(--copper))" }}
                        animate={{ width: `${submitProgress}%` }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit message */}
              <AnimatePresence>
                {submitMsg && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`p-4 rounded-xl text-center font-sans ${
                      submitMsg.type === "success"
                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                        : "bg-red-400/10 border border-red-400/20 text-red-400"
                    }`}
                    style={{ fontSize: "14px", fontWeight: 500 }}
                  >
                    {submitMsg.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Fallback contact */}
              <AnimatePresence>
                {showFallback && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 rounded-xl bg-blue-500/8 border border-blue-400/15">
                      <p className="text-blue-400 font-sans text-center mb-4" style={{ fontSize: "14px", fontWeight: 500 }}>{tr("Přímý kontakt s poptávkou:")}</p>
                      <div className="flex flex-col gap-3">
                        <a
                          href={createMailtoLink()}
                          className="flex items-center gap-3 p-4 rounded-xl bg-foreground/[0.03] border border-foreground/8 hover:bg-foreground/[0.06] transition-all duration-300"
                        >
                          <EnvelopeIcon className="w-4.5 h-4.5 text-accent flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-foreground font-sans" style={{ fontSize: "14px", fontWeight: 500 }}>{tr("Odeslat poptávku emailem")}</p>
                            <p className="text-accent font-sans" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>info@malirivcernem.cz</p>
                          </div>
                          <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-foreground/30 flex-shrink-0" />
                        </a>
                        <a
                          href="tel:+420732333550"
                          className="flex items-center gap-3 p-4 rounded-xl bg-foreground/[0.03] border border-foreground/8 hover:bg-foreground/[0.06] transition-all duration-300"
                        >
                          <PhoneIcon className="w-4.5 h-4.5 text-accent flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-foreground font-sans" style={{ fontSize: "14px", fontWeight: 500 }}>{tr("Zavolat")}</p>
                            <p className="text-accent font-sans" style={{ fontSize: "13px", color: "#6b7785", fontFamily: "'Manrope', var(--font-sans)", fontWeight: 700 }}>+420 732 333 550</p>
                          </div>
                          <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-foreground/30 flex-shrink-0" />
                        </a>
                      </div>
                      <p className="text-foreground/25 font-sans text-center mt-4" style={{ fontSize: "11px" }}>{tr("Kliknutím na email se otevře emailový klient s předvyplněnou poptávkou")}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Info card */}
              <Reveal delay={0.25}>
                <div className="p-6 rounded-[24px]" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 14px 36px rgba(15,23,42,0.05)" }}>
                  <div className="flex flex-col gap-3 text-foreground/35 font-sans" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    <p className="text-foreground/60" style={{ fontWeight: 500 }}>{tr("Důležité informace:")}</p>
                    <p>{tr("• Podkladová penetrace není součástí kalkulace a bude zaceněna jen v případě, že bude potřeba (zjistíme až na místě)")}</p>
                    <p>{tr("• Cena počítá se standardním bílým nátěrem. Tónované barvy a přemalba z tmavé na bílou nebo z bílé na tónovanou barvu mohou cenu navýšit kvůli více vrstvám a dražší míchané barvě.")}</p>
                    <p>{tr("• Doprava po Praze je v ceně, okolí Prahy bude zpoplatněno dle vzdálenosti.")}</p>
                    <p>{tr("• Speciální opravy (strhávání tapet, odstraňování skvrn, celoplošný štuk, stěrkování) jsou naceňovány navíc až na místě.")}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="p-6 rounded-[24px]" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.96))", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 14px 36px rgba(15,23,42,0.05)" }}>
                  <div className="text-center mb-6">
                    <span className="text-accent font-[family-name:var(--font-display)] tracking-widest uppercase block mb-3" style={{ fontSize: "11px", fontWeight: 600 }}>
                      FAQ
                    </span>
                    <h2 className="text-foreground font-[family-name:var(--font-display)]" style={{ fontSize: "22px", fontWeight: 700 }}>{tr("Časté dotazy ke kalkulačce")}</h2>
                  </div>
                  <div className="flex flex-col gap-4">
                    {faqItems.map((item) => (
                      <article key={item.q} className="rounded-xl border border-foreground/8 bg-foreground/[0.02] p-4">
                        <h3 className="text-foreground mb-2 font-[family-name:var(--font-display)]" style={{ fontSize: "16px", fontWeight: 600 }}>
                          {item.q}
                        </h3>
                        <p className="text-foreground/50 font-sans" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                          {item.a}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
