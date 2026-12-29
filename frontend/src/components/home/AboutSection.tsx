"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600", "700"] });

const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// x/y = direction each tile flies in from
const TILES = [
  { src: unsplash("photo-1522071820081-009f0129c71c", 800), alt: "Students and instructors collaborating", box: "col-span-7 rounded-tl-[3.5rem]", img: "h-44 sm:h-52 md:h-56", x: -40, y: -40 },
  { src: unsplash("photo-1560250097-0b93528c311a", 600), alt: "Lead technical trainer", box: "col-span-5 rounded-tr-[3.5rem]", img: "h-44 object-top sm:h-52 md:h-56", x: 40, y: -40 },
  { src: unsplash("photo-1581092160562-40aa08e78837", 600), alt: "Hands-on hardware repair lab", box: "col-span-5 rounded-bl-[3.5rem]", img: "h-40 sm:h-48", x: -40, y: 40 },
  { src: unsplash("photo-1588702547919-26089e690ecc", 800), alt: "Students practicing laptop diagnostics", box: "col-span-7 rounded-br-[3.5rem]", img: "h-40 sm:h-48", x: 40, y: 40 },
];

const delay = (ms: number) => ({ transitionDelay: `${ms}ms` });

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setInView(true);
        if (reduced) return setProgress(1);

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / 1600, 0), 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const count = Math.round(100 * progress);

  const stats = [
    {
      value: `${count}+`,
      label: (
        <span className="flex flex-col items-start gap-1">
          <s className="strike hidden text-[11px] font-medium text-slate-400 sm:inline-block">
            mentors
          </s>
          <span className="inline-block rounded-md bg-[#26abe2]/12 px-1.5 py-0.5 text-[11px] font-bold text-[#0f172a] sm:text-xs">
            Professionals
          </span>
        </span>
      ),
    },
    {
      value: "24/7",
      label: (
        <span className="block pt-0.5 text-[11px] font-semibold leading-snug text-slate-700 sm:text-sm">
          Mentor Support
        </span>
      ),
    },
    {
      value: `${count}%`,
      label: (
        <span className="block pt-0.5 text-[11px] font-semibold leading-snug text-slate-700 sm:text-sm">
          Job with Legal Agreement
        </span>
      ),
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      data-in={inView}
      className={`${body.className} about relative w-full overflow-hidden bg-gradient-to-b from-white via-[#f7fcff] to-[#eef8fd] py-16 md:py-24`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-20">
        {/* Collage */}
        <div className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="accent absolute -top-3 -left-3 h-36 w-44 rounded-tl-[4.5rem] bg-[#26abe2]" />
          <div aria-hidden="true" className="accent absolute -right-3 -bottom-3 h-36 w-44 rounded-br-[4.5rem] bg-[#0f172a]" />

          <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
            {TILES.map((tile, i) => (
              <div
                key={tile.src}
                className={`tile group relative overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-1 ring-slate-900/5 ${tile.box}`}
                style={{ "--x": `${tile.x}px`, "--y": `${tile.y}px`, ...delay(i * 120) } as CSSProperties}
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${tile.img}`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010536]/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            ))}

            {/* Rotating badge */}
            <div className="badge absolute top-[53%] left-[42%] z-20 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-[#26abe2] text-white shadow-xl sm:h-28 sm:w-28">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full animate-[spin_16s_linear_infinite] p-1 motion-reduce:animate-none">
                <defs>
                  <path id="badgeCirclePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fill="white" fontSize="8.2" fontWeight="700">
                  <textPath href="#badgeCirclePath" textLength="230">
                    MAGNUS INSTITUTE OF TECHNOLOGY •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0f172a] shadow-inner">
                <ArrowUpRight className="h-4 w-4 text-[#26abe2]" />
              </span>
            </div>
          </div>

          <Sparkles aria-hidden="true" className="twinkle absolute -bottom-6 -left-6 z-20 h-10 w-10 fill-[#26abe2]/20 text-[#26abe2]" />
        </div>

        {/* Content */}
        <div className="min-w-0">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-[#26abe2]/30 bg-white/90 px-4 py-1.5 text-sm font-semibold text-[#0077b6] shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#26abe2]" />
            About Us
          </p>

          <h2
            className={`${display.className} rise mt-5 text-3xl leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.75rem]`}
            style={delay(120)}
          >
            Building Careers in{" "}
            <span className="text-[#1598d1]">Tech Repair Mastery</span>
          </h2>

          <p
            className="rise mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]"
            style={delay(240)}
          >
            We empower aspiring technicians with comprehensive, industry-aligned
            smartphone and laptop chip-level training. Through intensive hands-on
            lab work, legal placement assurance, and earn-while-you-learn
            opportunities, we transform beginners into certified repair
            professionals.
          </p>

          <div className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="rise min-w-0" style={delay(360 + i * 120)}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#26abe2] hover:shadow-lg sm:p-5">
                  <span className={`${display.className} block text-xl text-[#1598d1] tabular-nums sm:text-3xl`}>
                    {stat.value}
                  </span>
                  <div className="mt-2">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.about .tile, .about .rise, .about .accent, .about .badge { opacity: 1; transform: none; scale: 1; }`}</style>
      </noscript>

      <style>{`
        .about .tile, .about .rise, .about .accent {
          opacity: 0;
          transition: opacity .8s ease-out, transform .9s cubic-bezier(.16,1,.3,1);
        }
        .about .tile { transform: translate(var(--x), var(--y)) scale(.92); }
        .about .rise { transform: translateY(26px); }
        .about .accent { transform: scale(.4); }
        .about[data-in="true"] :is(.tile, .rise, .accent) { opacity: 1; transform: none; }

        .about .badge { scale: 0; transition: scale .7s cubic-bezier(.34,1.56,.64,1) .6s; }
        .about[data-in="true"] .badge { scale: 1; }

        .about .strike { text-decoration-color: #f43f5e; text-decoration-thickness: 2px; }
        .about .twinkle { animation: twinkle 2.8s ease-in-out infinite; }
        @keyframes twinkle {
          50% { transform: scale(1.25) rotate(14deg); opacity: .6; }
        }
        @media (prefers-reduced-motion: reduce) {
          .about * { transition: none !important; }
          .about .twinkle { animation: none; }
        }
      `}</style>
    </section>
  );
}