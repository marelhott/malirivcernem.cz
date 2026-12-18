import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// wipe = nadpis se „natře“ zleva doprava
const hiddenState = {
  up: "translate-y-8 opacity-0",
  left: "-translate-x-12 opacity-0",
  right: "translate-x-12 opacity-0",
  wipe: "-translate-x-6 opacity-0 [clip-path:inset(-20%_99%_-20%_0)]",
};

/** Nájezd při posunu. Bez JS a se sníženým pohybem je obsah vidět rovnou. */
export function Reveal({ children, delay = 0, className = "", from = "up" }: { children: ReactNode; delay?: number; className?: string; from?: keyof typeof hiddenState }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || el.getBoundingClientRect().top < window.innerHeight) return;
    setHidden(true);
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setHidden(false);
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-[opacity,translate,clip-path] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${hidden ? hiddenState[from] : `translate-x-0 translate-y-0 opacity-100 ${from === "wipe" ? "[clip-path:inset(-20%_-5%_-20%_0)]" : ""}`} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Číslo, které se při prvním zobrazení dopočítá. */
export function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.max(0, Math.min((now - start) / 1400, 1));
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setValue(to);
    };
  }, [to]);
  return <span ref={ref}>{value}{suffix}</span>;
}
