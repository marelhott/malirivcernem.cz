import type { ReactNode } from "react";
import { Reveal } from "./motion";

export const display = "font-[family-name:var(--font-display)]";
export const serif = "font-[family-name:var(--font-serif)] font-normal italic tracking-normal";

/** Jednotná hlavička sekce: štítek, velký nadpis se serifovým zvýrazněním, linka a případný úvod. */
export function SectionHead({ id, label, title, accent, lead, dark = false, h1 = false }: { h1?: boolean; id: string; label: string; title: string; accent: string; lead?: ReactNode; dark?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <Reveal className="mb-10 text-center md:mb-16">
      <p className={`${display} mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] ${dark ? "text-[#8fb4ff]" : "text-[#2563eb]"}`}>{label}</p>
      <H id={id} className={`${display} mx-auto max-w-[20ch] text-[clamp(34px,5vw,60px)] font-bold leading-[1.06] tracking-[-0.04em] text-balance`}>
        {title} <em className={`${serif} text-[1.08em] ${dark ? "text-[#8fb4ff]" : "text-[#2563eb]"}`}>{accent}</em>
      </H>
      <span aria-hidden="true" className={`mx-auto mt-5 block h-1 w-16 rounded-full ${dark ? "bg-white" : "bg-[#1a1a1a]"}`} />
      {lead && <p className={`mx-auto mt-5 max-w-[60ch] text-[16px] leading-relaxed ${dark ? "text-white/75" : "text-[#3d3d47]"}`}>{lead}</p>}
    </Reveal>
  );
}

/** Pás sekce s jemným přechodem a barevnou září na pozadí. */
export function Band({ id, labelledBy, tint = false, children }: { id?: string; labelledBy: string; tint?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative overflow-hidden py-12 md:py-20 ${tint ? "bg-[linear-gradient(180deg,#ffffff_0%,#f1f5fe_45%,#ffffff_100%)]" : "bg-white"}`}>
      {tint && <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 hidden h-[420px] w-[520px] rounded-full bg-[#2563eb]/10 blur-[150px] md:block" />}
      {tint && <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-10 hidden h-[360px] w-[480px] rounded-full bg-[#7c3aed]/8 blur-[150px] md:block" />}
      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">{children}</div>
    </section>
  );
}
