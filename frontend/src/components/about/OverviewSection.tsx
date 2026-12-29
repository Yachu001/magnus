"use client";

import { Compass, Eye, Target } from "lucide-react";

interface CoreValueItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly color: string;
  readonly textColor: string;
  readonly icon:
    | "integrity"
    | "innovation"
    | "community"
    | "adaptability"
    | "empowerment";
}

const OVERVIEW_COPY = {
  eyebrow: "Company Overview",
  title: "Magnus Institute of Technology",
  subtitle: "Shaping Tomorrow's Tech Leaders",
  vision: {
    eyebrow: "Our Vision",
    title: "Leading the Future of Technical Education",
    description:
      "Our vision is to set new industry standards in technical education and inspire a culture of excellence. At MagnusTech, we aim to be the first choice for individuals and businesses looking for exceptional training and dedicated support in mobile and IT service sectors.",
  },
  mission: {
    eyebrow: "Our Mission",
    title: "Empowering Technical Excellence",
    description:
      "At MagnusTech, our mission is to empower individuals with world-class technical education, shaping a community of highly skilled professionals. We aim to lead the mobile service and IT repair industries by delivering innovative training solutions and opening doors to sustainable careers.",
  },
} as const;

const CORE_VALUES: readonly CoreValueItem[] = [
  {
    number: "01",
    title: "Integrity",
    description: "Highest ethical standards in education and operations.",
    color: "#26abe2",
    textColor: "#ffffff",
    icon: "integrity",
  },
  {
    number: "02",
    title: "Innovation",
    description: "Embracing emerging tech to stay ahead of the curve.",
    color: "#0e1846",
    textColor: "#ffffff",
    icon: "innovation",
  },
  {
    number: "03",
    title: "Community",
    description: "A supportive and collaborative learning environment.",
    color: "#16688a",
    textColor: "#ffffff",
    icon: "community",
  },
  {
    number: "04",
    title: "Adaptability",
    description: "Evolving continuously with the changing tech landscape.",
    color: "#e6f6fc",
    textColor: "#071B49",
    icon: "adaptability",
  },
  {
    number: "05",
    title: "Empowerment",
    description: "Skills and confidence to transform technical careers.",
    color: "#010536",
    textColor: "#ffffff",
    icon: "empowerment",
  },
];

// Compute 5 rounded radial wedge paths around (250, 250)
function getWedgePolygon(index: number) {
  const cx = 250;
  const cy = 250;
  const innerR = 84;
  const outerR = 236;
  const gapDeg = 5.2;
  const sectorDeg = 72;
  const startDeg = -90 + index * sectorDeg + gapDeg;
  const endDeg = -90 + (index + 1) * sectorDeg - gapDeg;
  const midDeg = (startDeg + endDeg) / 2;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (r: number, deg: number) => ({
    x: cx + r * Math.cos(toRad(deg)),
    y: cy + r * Math.sin(toRad(deg)),
  });

  const pInnerStart = pt(innerR + 6, startDeg + 1.4);
  const pOuterStart = pt(outerR - 14, startDeg);
  const pOuterCornerStart = pt(outerR, startDeg + 3.2);
  const pOuterCornerEnd = pt(outerR, endDeg - 3.2);
  const pOuterEnd = pt(outerR - 14, endDeg);
  const pInnerEnd = pt(innerR + 6, endDeg - 1.4);

  const d = [
    `M ${pInnerStart.x.toFixed(1)} ${pInnerStart.y.toFixed(1)}`,
    `L ${pOuterStart.x.toFixed(1)} ${pOuterStart.y.toFixed(1)}`,
    `Q ${pt(outerR, startDeg).x.toFixed(1)} ${pt(outerR, startDeg).y.toFixed(1)} ${pOuterCornerStart.x.toFixed(1)} ${pOuterCornerStart.y.toFixed(1)}`,
    `A ${outerR} ${outerR} 0 0 1 ${pOuterCornerEnd.x.toFixed(1)} ${pOuterCornerEnd.y.toFixed(1)}`,
    `Q ${pt(outerR, endDeg).x.toFixed(1)} ${pt(outerR, endDeg).y.toFixed(1)} ${pOuterEnd.x.toFixed(1)} ${pOuterEnd.y.toFixed(1)}`,
    `L ${pInnerEnd.x.toFixed(1)} ${pInnerEnd.y.toFixed(1)}`,
    `Q ${pt(innerR, endDeg).x.toFixed(1)} ${pt(innerR, endDeg).y.toFixed(1)} ${pt(innerR, midDeg).x.toFixed(1)} ${pt(innerR, midDeg).y.toFixed(1)}`,
    `Q ${pt(innerR, startDeg).x.toFixed(1)} ${pt(innerR, startDeg).y.toFixed(1)} ${pInnerStart.x.toFixed(1)} ${pInnerStart.y.toFixed(1)}`,
    "Z",
  ].join(" ");

  const labelPos = pt(164, midDeg);
  return { d, labelPos };
}

export default function OverviewSection() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative overflow-hidden bg-white py-12 text-[#071B49] lg:flex lg:min-h-[100svh] lg:items-center lg:py-10"
    >
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-sky-200/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#071B49]/10"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Top Title */}
        <header className="mb-8 text-center lg:mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#26abe2] uppercase">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{OVERVIEW_COPY.eyebrow}</span>
          </p>
          <h2
            id="overview-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#071B49] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
          >
            {OVERVIEW_COPY.title}
          </h2>
          <p className="mt-1 text-base font-medium text-[#16688a] sm:text-lg">
            {OVERVIEW_COPY.subtitle}
          </p>
        </header>

        {/* 3-Column Layout: Vision (Left) | Rotating Core Values Pentagon (Center) | Mission (Right) */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
          {/* Left Side: Vertical Vision Card */}
          <article className="cv-card cv-card-dark relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#010536] bg-[#010536] p-6 text-white shadow-[0_14px_34px_rgba(1,5,54,0.16)] lg:col-span-3 lg:min-h-[430px] lg:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full border border-white/10"
            />
            <div>
              <div className="flex items-center gap-2 text-[#26abe2]">
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                  {OVERVIEW_COPY.vision.eyebrow}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                <span className="cv-underline">{OVERVIEW_COPY.vision.title}</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {OVERVIEW_COPY.vision.description}
              </p>
            </div>
            <span className="cv-bar mt-6 block h-1 w-12 rounded-full" />
          </article>

          {/* Center: Rotating 5-Wedge Core Values Pentagon */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="cv-wheel-wrap relative aspect-square w-full max-w-[460px]">
              <div className="cv-wheel-spin absolute inset-0">
                <svg
                  viewBox="0 0 500 500"
                  className="h-full w-full drop-shadow-[0_16px_32px_rgba(1,5,54,0.16)]"
                  aria-hidden="true"
                >
                  {CORE_VALUES.map((item, idx) => {
                    const { d } = getWedgePolygon(idx);
                    return (
                      <path
                        key={item.number}
                        d={d}
                        fill={item.color}
                        stroke={item.color === "#e6f6fc" ? "#bae6fd" : item.color}
                        strokeWidth={6}
                        strokeLinejoin="round"
                      />
                    );
                  })}
                </svg>

                {/* Title-only wedge triggers with hover/focus tooltip */}
                {CORE_VALUES.map((item, idx) => {
                  const { labelPos } = getWedgePolygon(idx);
                  const leftPct = (labelPos.x / 500) * 100;
                  const topPct = (labelPos.y / 500) * 100;

                  return (
                    <button
                      key={item.title}
                      type="button"
                      className="cv-wedge-btn cv-label-counter group absolute w-[24cqw] cursor-pointer rounded-xl px-1 py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26abe2]"
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        color: item.textColor,
                      }}
                      aria-label={`${item.title}: ${item.description}`}
                    >
                      <span className="block text-[clamp(11px,2.7cqw,14px)] font-bold tracking-tight">
                        {item.title}
                      </span>

                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-44 -translate-x-1/2 rounded-xl border border-[#26abe2]/40 bg-[#010536] px-3 py-2 text-left text-[11px] leading-snug text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                      >
                        <strong className="block text-[#26abe2]">
                          {item.title}
                        </strong>
                        <span className="text-slate-200">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Stationary Center Circle */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-[31%] w-[31%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-[#e6f6fc] bg-white p-3 text-center shadow-[0_12px_30px_rgba(1,5,54,0.18)]">
                <h3 className="text-base leading-tight font-bold text-[#010536] sm:text-xl">
                  Core
                  <span className="block">Values</span>
                </h3>
                <span className="mt-1.5 h-1 w-10 rounded-full bg-[#26abe2]" />
              </div>
            </div>
          </div>

          {/* Right Side: Vertical Mission Card */}
          <article className="cv-card cv-card-light relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-200/90 bg-sky-50/85 p-6 text-[#071B49] shadow-[0_10px_28px_rgba(7,27,73,0.06)] lg:col-span-3 lg:min-h-[430px] lg:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-32 w-32 rounded-full border border-sky-300/60"
            />
            <div>
              <div className="flex items-center gap-2 text-[#16688a]">
                <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                  {OVERVIEW_COPY.mission.eyebrow}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#071B49]">
                <span className="cv-underline">{OVERVIEW_COPY.mission.title}</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {OVERVIEW_COPY.mission.description}
              </p>
            </div>
            <span className="cv-bar mt-6 block h-1 w-12 rounded-full" />
          </article>
        </div>
      </div>

      <style>{`
        .cv-wheel-wrap {
          container-type: inline-size;
        }
        .cv-wheel-spin {
          animation: cvRotate 28s linear infinite;
          transform-origin: center center;
          will-change: transform;
        }
        .cv-label-counter {
          translate: -50% -50%;
          animation: cvCounterRotate 28s linear infinite;
          will-change: transform;
        }
        .cv-wheel-wrap:hover .cv-wheel-spin,
        .cv-wheel-wrap:hover .cv-label-counter,
        .cv-wheel-wrap:focus-within .cv-wheel-spin,
        .cv-wheel-wrap:focus-within .cv-label-counter {
          animation-play-state: paused;
        }

        @keyframes cvRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes cvCounterRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        /* Card effects: flame glow, underline and accent bar */
        .cv-card {
          isolation: isolate;
          transition: translate 0.3s ease, box-shadow 0.3s ease;
        }
        .cv-card:hover {
          translate: 0 -4px;
          box-shadow: 0 18px 44px rgba(38, 171, 226, 0.3);
        }
        .cv-card::before {
          content: "";
          position: absolute;
          inset: 35% -40% -25%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(40% 55% at 30% 80%, var(--flame-a), transparent 70%),
            radial-gradient(35% 65% at 55% 90%, var(--flame-b), transparent 70%),
            radial-gradient(40% 50% at 75% 80%, var(--flame-a), transparent 70%);
          animation: cvFlame 3.2s ease-in-out infinite alternate;
        }
        .cv-card:hover::before { animation-duration: 1.6s; }
        .cv-card-dark {
          --flame-a: rgba(38, 171, 226, 0.55);
          --flame-b: rgba(30, 90, 255, 0.5);
          --line: #26abe2;
        }
        .cv-card-light {
          --flame-a: rgba(38, 171, 226, 0.3);
          --flame-b: rgba(125, 211, 252, 0.55);
          --line: #16688a;
        }
        .cv-underline {
          background: linear-gradient(90deg, var(--line), #7dd3fc, var(--line)) 0 100% / 200% 2px repeat-x;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
          padding-bottom: 3px;
          animation: cvSweep 2.4s linear infinite;
        }
        .cv-bar {
          background: var(--line);
          animation: cvPulse 2.4s ease-in-out infinite;
        }

        @keyframes cvFlame {
          0% { transform: translate(-5%, 6%) scale(1, 0.9); opacity: 0.6; }
          50% { transform: translate(3%, -3%) scale(1.05, 1.12); opacity: 1; }
          100% { transform: translate(6%, 2%) scale(0.95, 1); opacity: 0.75; }
        }
        @keyframes cvSweep {
          to { background-position: 200% 100%; }
        }
        @keyframes cvPulse {
          50% { width: 6rem; box-shadow: 0 0 14px var(--line); }
        }

        @media (prefers-reduced-motion: reduce) {
          .cv-card::before,
          .cv-underline,
          .cv-bar {
            animation: none !important;
          }
          .cv-wheel-spin,
          .cv-label-counter {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}