export const wrap = "mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10";
export const h2 = "text-[32px] leading-[1.08] tracking-[-0.03em] font-medium md:text-[48px] text-balance";
export const lead = "max-w-[56ch] text-[16px] leading-relaxed text-[#52525b]";
export const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";
export const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] ${focus}`;
export const secondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#101014]/20 bg-white px-6 text-[15px] font-semibold text-[#101014] transition-colors hover:border-[#101014]/50 ${focus}`;
export const chip = (on: boolean) =>
  `inline-flex min-h-11 items-center rounded-full border px-4 text-[14px] font-semibold transition-colors ${focus} ${on ? "border-[#101014] bg-[#101014] text-white" : "border-[#101014]/15 bg-white text-[#101014] hover:border-[#101014]/50"}`;
