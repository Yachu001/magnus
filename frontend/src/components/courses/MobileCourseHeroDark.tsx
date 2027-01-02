"use client";

import React from "react";
import Link from "next/link";
import { Phone, Download } from "lucide-react";

export interface MobileCourseHeroDarkProps {
  enquireHref?: string;
  syllabusHref?: string;
  onEnquireClick?: () => void;
}

const FEATURES = [
  { title: "100% Job Assurance", text: "Backed by a written legal agreement", Part: Resistor, offset: "" },
  { title: "Earn While You Learn", text: "Put your skills to work as you train", Part: Capacitor, offset: "lg:-translate-x-4" },
  { title: "Practical Focused Classes", text: "Learn by doing on a real repair setup", Part: IntegratedCircuit, offset: "" },
];

/* ---------- Smartphone board components (surface-mount parts) ---------- */

function PartFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="6 4 70 58" aria-hidden="true" className="h-16 w-[76px] overflow-visible lg:h-14 lg:w-16 xl:h-[70px] xl:w-[84px]">
      <ellipse className="mch-part-shadow" cx="40" cy="55" rx="26" ry="4" fill="#000" opacity="0.4" />
      <g className="mch-part">{children}</g>
    </svg>
  );
}

// Chip resistor: black body, printed value, tinned end caps.
function Resistor() {
  return (
    <PartFrame>
      <polygon points="12,30 24,18 70,18 58,30" fill="#1c1f27" />
      <rect x="12" y="30" width="46" height="13" fill="#0b0d12" />
      <polygon points="58,30 70,18 70,31 58,43" fill="#8791a3" />
      <polygon points="12,30 24,18 34,18 22,30" fill="#e6ebf3" />
      <rect x="12" y="30" width="10" height="13" fill="#aab3c4" />
      <polygon points="48,30 60,18 70,18 58,30" fill="#dde3ee" />
      <rect x="48" y="30" width="10" height="13" fill="#9aa4b7" />
      <text x="40.5" y="27.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f4f6fa" fontFamily="monospace">103</text>
      <path d="M12 30H58" stroke="#fff" strokeWidth="0.6" opacity="0.6" />
    </PartFrame>
  );
}

// Multilayer ceramic capacitor: tan ceramic block, tinned end caps.
function Capacitor() {
  return (
    <PartFrame>
      <polygon points="14,27 26,15 68,15 56,27" fill="#c99b6a" />
      <rect x="14" y="27" width="42" height="18" fill="#a97c50" />
      <polygon points="56,27 68,15 68,33 56,45" fill="#7f8899" />
      <polygon points="14,27 26,15 37,15 25,27" fill="#eef2f8" />
      <rect x="14" y="27" width="11" height="18" rx="1" fill="#b4bdcd" />
      <polygon points="45,27 57,15 68,15 56,27" fill="#e3e8f1" />
      <rect x="45" y="27" width="11" height="18" rx="1" fill="#a2acbe" />
      <path d="M26 33H44M26 38H44" stroke="#8a6038" strokeWidth="0.8" opacity="0.7" />
      <path d="M14 27H56M26 15H68" stroke="#fff" strokeWidth="0.6" opacity="0.55" />
    </PartFrame>
  );
}

// Integrated circuit: black package, side pins, pin-1 dot.
function IntegratedCircuit() {
  return (
    <PartFrame>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill="#d8dee9">
          <rect x={20 + i * 7} y="40" width="3.5" height="8" />
          <polygon points={`${14 + i * 2.6},${34 - i * 4.2} ${9 + i * 2.6},${35 - i * 4.2} ${10 + i * 2.6},${38 - i * 4.2} ${15 + i * 2.6},${37 - i * 4.2}`} />
          <polygon points={`${56 + i * 2.6},${34 - i * 4.2} ${62 + i * 2.6},${34 - i * 4.2} ${61 + i * 2.6},${37 - i * 4.2} ${55 + i * 2.6},${37 - i * 4.2}`} />
        </g>
      ))}
      <polygon points="14,36 29,13 69,13 54,36" fill="#252a35" stroke="#4b5366" strokeWidth="0.8" />
      <rect x="14" y="36" width="40" height="7" fill="#10131a" />
      <polygon points="54,36 69,13 69,20 54,43" fill="#07090e" />
      <circle cx="23" cy="32" r="2" fill="#00bfff" className="mch-led" />
      <text x="43" y="27" textAnchor="middle" fontSize="8" fontWeight="700" fill="#aeb7c9" fontFamily="monospace">PMIC</text>
    </PartFrame>
  );
}

const BODY_FONT = "font-[family-name:var(--font-satoshi,'Satoshi',sans-serif)]";
const HEAD_FONT = "font-[family-name:var(--font-clash,'Clash_Display',sans-serif)]";

const BUTTON = `${BODY_FONT} inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold no-underline transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00bfff] whitespace-nowrap lg:px-4 xl:px-7`;

/* ---------- Processor artwork (500 x 500 drawing space) ---------- */

const BODY = "95,50 405,50 450,95 450,405 405,450 95,450 50,405 50,95";
const SIDES = [0, 90, 180, 270];
const PINS = Array.from({ length: 17 }, (_, i) => 113 + i * 17);

// Circuit traces for one side; rotated to cover all four.
const TRACES = Array.from({ length: 11 }, (_, k) => {
  const x0 = 130 + k * 24;
  const x1 = 190 + k * 12;
  return { x0, d: `M${x0} 70V96L${x1} ${96 + Math.abs(x0 - x1)}V165` };
});

function Layer({ z, children }: { z: number; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 500 500"
      className="absolute inset-0 h-full w-full overflow-visible"
      style={{ transform: `translateZ(${z}px)` }}
    >
      {children}
    </svg>
  );
}

function Processor() {
  return (
    <div
      role="img"
      aria-label="3D processor chip"
      className="mch-chip-stage relative aspect-square w-full max-w-[280px] sm:max-w-[340px] xl:max-w-[360px] 2xl:max-w-[420px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[16%] bottom-[2%] h-8 rounded-[50%] bg-[#00bfff]/40 blur-2xl"
      />
      <div className="mch-chip-enter absolute inset-0">
        <div className="mch-chip-float absolute inset-0">
          {/* Package thickness */}
          {Array.from({ length: 10 }, (_, i) => (
            <Layer key={i} z={-2 * (10 - i)}>
              <polygon points={BODY} fill={i === 0 ? "#00001f" : "#012a5c"} />
            </Layer>
          ))}

          {/* Pins */}
          <Layer z={-9}>
            {SIDES.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 250 250)`}>
                {PINS.map((x) => (
                  <g key={x}>
                    <rect x={x - 4} y="20" width="8" height="34" rx="2" fill="#aab6cc" />
                    <rect x={x - 4} y="20" width="3" height="34" rx="1.5" fill="#eef3fb" />
                  </g>
                ))}
              </g>
            ))}
          </Layer>

          {/* Circuit board face */}
          <Layer z={0}>
            <defs>
              <linearGradient id="mch-board" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0077b6" />
                <stop offset="0.5" stopColor="#000f4d" />
                <stop offset="1" stopColor="#000033" />
              </linearGradient>
            </defs>
            <polygon points={BODY} fill="url(#mch-board)" stroke="#00bfff" strokeWidth="2.5" />
            {SIDES.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 250 250)`} fill="none">
                {TRACES.map((t) => (
                  <g key={t.x0}>
                    <path d={t.d} stroke="#4aa8d8" strokeWidth="2" opacity="0.65" />
                    <circle cx={t.x0} cy="70" r="3.5" stroke="#a9c4f0" strokeWidth="1.5" />
                  </g>
                ))}
              </g>
            ))}
            {[
              [112, 150, 16, 30],
              [370, 372, 30, 14],
              [366, 120, 14, 24],
              [116, 366, 24, 12],
            ].map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="2" fill="#00bfff" />
            ))}
          </Layer>

          {/* Raised metal die */}
          {[4, 8, 12].map((z) => (
            <Layer key={z} z={z}>
              <rect x="165" y="165" width="170" height="170" rx="10" fill="#55617d" />
            </Layer>
          ))}
          <Layer z={16}>
            <defs>
              <linearGradient id="mch-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f4f7fc" />
                <stop offset="0.45" stopColor="#8e9bb5" />
                <stop offset="0.7" stopColor="#c9d2e3" />
                <stop offset="1" stopColor="#6d7a96" />
              </linearGradient>
              <radialGradient id="mch-glow">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.3" stopColor="#00bfff" stopOpacity="0.9" />
                <stop offset="1" stopColor="#00bfff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x="165" y="165" width="170" height="170" rx="10" fill="url(#mch-metal)" />
            <rect x="204" y="204" width="92" height="92" rx="6" fill="#000033" />
            <g fill="#8fb4e8" opacity="0.7">
              {Array.from({ length: 24 }, (_, i) => (
                <rect key={i} x={216 + (i % 6) * 12} y={254 + Math.floor(i / 6) * 9} width="8" height="4" />
              ))}
            </g>
            <circle className="mch-core" cx="250" cy="238" r="40" fill="url(#mch-glow)" />
          </Layer>

        </div>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */

export default function MobileCourseHeroDark({
  enquireHref = "#enquiry",
  syllabusHref = "/brochure/magnus-brochure.pdf",
  onEnquireClick,
}: MobileCourseHeroDarkProps) {
  const enquireClass = `${BUTTON} bg-gradient-to-r from-[#00bfff] to-[#00bfff] text-[#000033] shadow-[0_0_32px_rgba(0,191,255,0.45)] hover:shadow-[0_0_44px_rgba(0,191,255,0.6)]`;
  const enquireContent = (
    <>
      <Phone className="mch-ring h-4 w-4" aria-hidden="true" />
      <span>Enquire Now</span>
    </>
  );

  return (
    <section
      aria-labelledby="mobile-course-hero-dark-title"
      className="relative flex min-h-[620px] w-full items-center overflow-hidden bg-[#000033] py-16 text-white lg:min-h-[calc(100svh-var(--header-height,0px))] lg:py-20"
    >

      {/* ambient light and top / bottom hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_65%_at_50%_50%,rgba(0,119,182,0.45),transparent_70%),radial-gradient(ellipse_45%_55%_at_0%_0%,rgba(0,119,182,0.18),transparent_70%),radial-gradient(ellipse_40%_50%_at_100%_100%,rgba(0,191,255,0.12),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00bfff]/50 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00bfff]/50 to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-8 lg:px-16 xl:px-24">
        {/* Left: course name, brief and buttons */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span aria-hidden="true" className="mch-fade-up mb-6 h-px w-20 bg-gradient-to-r from-[#0077b6] to-[#00bfff]" />
          <h1
            id="mobile-course-hero-dark-title"
            className={`mch-fade-up ${HEAD_FONT} text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-[3.5rem]`}
          >
            Diploma in{" "}
            <span className="block bg-gradient-to-r from-[#00bfff] to-[#00bfff] bg-clip-text pb-1.5 text-transparent">
              Smartphone Technology
            </span>
          </h1>
          <p className={`mch-fade-up ${BODY_FONT} mt-5 max-w-md text-base leading-relaxed text-slate-300`} style={{ animationDelay: "0.12s" }}>
            Learn to diagnose and repair smartphones, from basic electronics to chip-level work, with hands-on practice.
          </p>

          <div className="mch-fade-up mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" style={{ animationDelay: "0.24s" }}>
            {onEnquireClick ? (
              <button type="button" onClick={onEnquireClick} className={enquireClass}>
                {enquireContent}
              </button>
            ) : (
              <Link href={enquireHref} className={enquireClass}>
                {enquireContent}
              </Link>
            )}
            <a
              href={syllabusHref}
              download
              className={`${BUTTON} border border-white/20 bg-white/[0.04] text-white backdrop-blur-md hover:border-[#00bfff] hover:text-[#00bfff]`}
            >
              <Download className="mch-drop h-4 w-4" aria-hidden="true" />
              <span>Syllabus</span>
            </a>
          </div>
        </div>

        {/* Centre: 3D processor, no background */}
        <div className="flex justify-center">
          <Processor />
        </div>

        {/* Right: component cards with a raised 3D part tile */}
        <ul className="mx-auto flex w-full max-w-sm list-none flex-col gap-6 p-0">
          {FEATURES.map(({ title, text, Part, offset }, i) => (
            <li key={title} className={offset}>
              <div className="mch-card-in" style={{ animationDelay: `${0.6 + i * 0.18}s` }}>
                <div className="group relative pl-9 transition duration-300 hover:-translate-y-1 xl:pl-11">
                  <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2">
                    <div
                      className="mch-tile flex h-[84px] w-[84px] items-center justify-center rounded-3xl border border-[#00bfff]/60 bg-gradient-to-br from-[#0077b6] via-[#003a75] to-[#000033] shadow-[0_14px_30px_-6px_rgba(0,191,255,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] lg:h-[72px] lg:w-[72px] xl:h-[92px] xl:w-[92px]"
                      style={{ animationDelay: `${i * -1.6}s` }}
                    >
                      <Part />
                    </div>
                  </div>
                  <div className="rounded-[26px] bg-gradient-to-br from-[#00bfff] via-[#0077b6]/25 to-[#0077b6] p-[1.5px] shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9)] transition duration-300 group-hover:shadow-[0_0_40px_-6px_rgba(0,191,255,0.6)]">
                    <div className="relative flex min-h-[112px] flex-col justify-center overflow-hidden rounded-[24.5px] bg-gradient-to-br from-[#062a63] via-[#03104a] to-[#000033] py-4 pr-4 pl-[60px] lg:pl-[50px] xl:pl-16">
                      <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#00bfff]/20 blur-2xl transition duration-500 group-hover:scale-150" />
                      <span aria-hidden="true" className="mch-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animationDelay: `${i * 0.6}s` }} />
                      <p className={`${HEAD_FONT} relative m-0 text-[17px] leading-snug font-semibold text-white`}>{title}</p>
                      <span aria-hidden="true" className="relative my-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#00bfff] to-[#0077b6] transition-all duration-500 group-hover:w-16" />
                      <p className={`${BODY_FONT} relative m-0 text-[13px] leading-snug text-slate-300`}>{text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
    </section>
  );
}

const STYLES = `
.mch-chip-stage{perspective:1200px;animation:mchFade .8s ease-out both}
.mch-chip-enter,.mch-chip-float{transform-style:preserve-3d}
.mch-chip-enter{animation:mchChipIn 1.5s cubic-bezier(.22,1,.36,1) both}
.mch-chip-float{transform:rotateX(30deg) rotateY(-16deg) rotateZ(6deg) scale(.92);animation:mchChipFloat 8s ease-in-out infinite}
.mch-core{transform-origin:250px 238px;animation:mchCore 1.8s ease-in-out infinite}
.mch-fade-up{animation:mchFadeUp .8s cubic-bezier(.22,1,.36,1) both}
.mch-card-in{animation:mchCardIn .8s cubic-bezier(.22,1,.36,1) both}
.mch-ring{animation:mchRing 2.8s ease-in-out infinite}
.mch-drop{animation:mchDrop 1.8s ease-in-out infinite}
.mch-part{animation:mchPart 3.2s ease-in-out infinite}
.mch-part-shadow{transform-origin:40px 55px;animation:mchPartShadow 3.2s ease-in-out infinite}
.mch-tile{animation:mchTile 5s ease-in-out infinite}
.mch-led{animation:mchLed 1.4s ease-in-out infinite}
.mch-shine{transform:translateX(-120%);animation:mchShine 5s ease-in-out infinite}
@keyframes mchFade{from{opacity:0}}
@keyframes mchChipIn{from{transform:translateY(60px) rotateY(70deg) scale(.6)}}
@keyframes mchChipFloat{50%{transform:translateY(-14px) rotateX(22deg) rotateY(14deg) rotateZ(-3deg) scale(.92)}}
@keyframes mchCore{50%{transform:scale(1.35);opacity:.7}}
@keyframes mchFadeUp{from{opacity:0;transform:translateY(18px)}}
@keyframes mchCardIn{from{opacity:0;transform:translateX(40px)}}
@keyframes mchRing{0%,60%,100%{transform:rotate(0)}66%,78%{transform:rotate(-18deg)}72%,84%{transform:rotate(18deg)}}
@keyframes mchDrop{50%{transform:translateY(3px)}}
@keyframes mchPart{50%{transform:translateY(-5px)}}
@keyframes mchPartShadow{50%{transform:scale(.8);opacity:.25}}
@keyframes mchTile{50%{transform:translateY(-6px)}}
@keyframes mchLed{50%{opacity:.25}}
@keyframes mchShine{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(420%)}}
@media (prefers-reduced-motion:reduce){
.mch-chip-stage,.mch-chip-enter,.mch-chip-float,.mch-core,.mch-fade-up,.mch-card-in,.mch-ring,.mch-drop,.mch-part,.mch-part-shadow,.mch-tile,.mch-led,.mch-shine{animation:none!important}
}
`;