import { Sparkles } from "lucide-react";

export default function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-[#000033] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24">
      {/* Brand Ambient Glows (#00bfff & #0077b6) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#00bfff]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#0077b6]/25 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00bfff]/40 bg-[#0077b6]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#00bfff]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Magnus Insights</span>
        </span>

        <h1 className="mt-5 font-[family-name:var(--font-clash)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Tech Guides, Repair Tips &amp;{" "}
          <span className="text-[#00bfff]">Career Stories</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
          Practical chip-level tutorials, lab equipment reviews, and industry
          insights written by our engineers and instructors.
        </p>
      </div>
    </section>
  );
}