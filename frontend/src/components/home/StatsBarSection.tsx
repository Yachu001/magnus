"use client";

import { useEffect, useRef, useState } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const STATS = [
  { id: "years", target: 18, label: "Years", sublabel: "Legacy" },
  { id: "branches", target: 17, label: "Branches", sublabel: "Across India" },
  { id: "students", target: 24000, label: "Students", sublabel: "Enrolled" },
  { id: "stores", target: 1500, label: "Stores", sublabel: "Partnered" },
];

const formatter = new Intl.NumberFormat("en-IN");
const DURATION = 1400;

export default function StatsBarSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasEntered(true);
      setProgress(1);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const loopItems = [...STATS, ...STATS, ...STATS];

  return (
    <section
      ref={sectionRef}
      aria-label="Magnus Institute Key Metrics"
      data-entered={hasEntered}
      className={`${body.className} stats-carousel group relative w-full overflow-hidden border-y border-[#0077b6]/15 bg-gradient-to-r from-white via-[#f4fbff] to-white py-2.5 text-[#000033] sm:py-3`}
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
      />

      <div className="stats-track flex w-max items-center">
        {[0, 1].map((dupIndex) => (
          <dl
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="m-0 flex shrink-0 items-center"
          >
            {loopItems.map((item, idx) => (
              <div
                key={`${dupIndex}-${item.id}-${idx}`}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap border-r border-[#0077b6]/15 px-4 sm:gap-2.5 sm:px-6"
              >
                <dd
                  className={`${display.className} m-0 shrink-0 text-sm leading-none tracking-tight text-[#0077b6] tabular-nums sm:text-base`}
                >
                  <span>
                    {formatter.format(Math.round(item.target * progress))}
                    <span className="text-[#00bfff]">+</span>
                  </span>
                </dd>

                <dt className="text-xs leading-none font-semibold text-[#000033] sm:text-xs">
                  {item.label}
                </dt>
                <dd className="m-0 text-[11px] leading-none text-slate-500">
                  {item.sublabel}
                </dd>
              </div>
            ))}
          </dl>
        ))}
      </div>

      <style>{`
        .stats-track {
          animation: statsMarquee 28s linear infinite;
          will-change: transform;
        }
        .stats-carousel:hover .stats-track {
          animation-play-state: paused;
        }

        @keyframes statsMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .stats-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}