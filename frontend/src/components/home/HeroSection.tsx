"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const SPARKS = [
  { left: "8%", size: 3, duration: 5.5, delay: -1 },
  { left: "21%", size: 2, duration: 7, delay: -4 },
  { left: "36%", size: 3, duration: 6, delay: -2 },
  { left: "54%", size: 2, duration: 7.5, delay: -5 },
  { left: "71%", size: 3, duration: 6, delay: -3 },
  { left: "88%", size: 2, duration: 6.5, delay: -1.5 },
];

// Smoke puffs inside the sweeping reveal wall
const PUFFS = [
  { left: "0%", top: "-10%", size: "70vmax" },
  { left: "18%", top: "35%", size: "80vmax" },
  { left: "34%", top: "-20%", size: "75vmax" },
  { left: "45%", top: "45%", size: "65vmax" },
  { left: "55%", top: "5%", size: "85vmax" },
];

const SMOKE_START = 385; // 30% earlier than 550ms
const REVEAL_AFTER = 550; // ms after smoke starts (text appears after smoke)
const SWEEP_DURATION = 2150; // 35% slower travel speed vs. 1400ms

export default function HeroSection() {
  const [sweeping, setSweeping] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const startTimer = setTimeout(() => setSweeping(true), SMOKE_START);
    const revealTimer = setTimeout(
      () => setRevealed(true),
      SMOKE_START + REVEAL_AFTER
    );
    const endTimer = setTimeout(
      () => setSweeping(false),
      SMOKE_START + SWEEP_DURATION
    );

    const skip = () => {
      setRevealed(true);
      setSweeping(false);
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((e) =>
      window.addEventListener(e, skip, { once: true, passive: true })
    );

    return () => {
      clearTimeout(startTimer);
      clearTimeout(revealTimer);
      clearTimeout(endTimer);
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, []);

  return (
    <section
      data-revealed={revealed}
      className={`${body.className} hero relative flex min-h-svh items-center overflow-hidden bg-[#010536] pt-28 pb-12 text-white sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-12`}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_65%_42%,rgba(38,171,226,0.22),rgba(14,24,70,0.65)_52%,rgba(1,5,54,1)_85%)]" />
        <div className="hero-glow" />

        <div className="hero-floor">
          <div className="hero-plane">
            <div className="hero-grid" />
          </div>
        </div>

        {SPARKS.map((s) => (
          <span
            key={s.left}
            className="hero-spark"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#010536] via-[#010536]/70 to-transparent" />
      </div>

      {/* Smoke reveal sweep */}
      {sweeping && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          <div className="hero-sweep">
            {PUFFS.map((p) => (
              <span
                key={p.left}
                className="hero-puff"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Foreground */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-16 xl:px-20">
        <div className="hero-copy order-2 flex flex-col items-center space-y-4 text-center sm:space-y-5 lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          <p className="hero-text-reveal inline-flex items-center gap-2 rounded-full border border-[#26abe2]/45 bg-[#26abe2]/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#26abe2] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#26abe2] shadow-[0_0_8px_#26abe2]" />
            Admissions Open
          </p>

          <h1
            className={`${display.className} hero-text-reveal text-[2.2rem] leading-[1.06] font-bold tracking-tight text-white [transition-delay:0.1s] sm:text-[3rem] xl:text-[3.65rem]`}
          >
            India&apos;s <span className="text-[#26abe2]">No.1</span>
            <span className="block">Technical Institute</span>
          </h1>

          <p className="hero-text-reveal max-w-lg text-sm leading-relaxed text-white/80 [transition-delay:0.2s] sm:text-base">
            Hands-on smartphone and laptop chip-level engineering with real
            diagnostic labs, micro-soldering practice, and career guidance.
          </p>

          <div className="relative z-30 flex w-fit max-w-full flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
            <Link
              href="#courses"
              className="glare-btn-wrap group relative inline-flex shrink-0 overflow-hidden rounded-full p-[1.5px] whitespace-nowrap no-underline shadow-[0_12px_30px_rgba(38,171,226,0.35)] transition duration-200 hover:-translate-y-0.5"
            >
              <span className="glare-ring" aria-hidden="true" />
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#010536] transition duration-200 group-hover:bg-[#d4ebf5] sm:text-sm">
                <span>Enroll Now</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>

            <Link
              href="/mobile-phone-repair-course"
              className="group inline-flex shrink-0 items-center rounded-full border border-white/20 bg-[#0e1846]/80 px-5 py-3 text-xs font-semibold text-white whitespace-nowrap no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[#26abe2]/70 hover:bg-[#26abe2]/15 hover:text-[#26abe2] sm:text-sm"
            >
              Quick Enquiry
            </Link>
          </div>
        </div>

        <div className="hero-drop relative order-1 flex items-end justify-center self-end lg:order-2 lg:col-span-6 lg:justify-end">
          <div
            aria-hidden="true"
            className="hero-shadow absolute bottom-2 h-7 w-52 rounded-[50%] bg-[#26abe2]/25 blur-xl"
          />
          <div className="relative z-10 w-full max-w-[208px] sm:max-w-[306px] lg:max-w-[351px] xl:max-w-[378px]">
            <img
              src="/hero-char.png"
              alt="Instructor holding Android and iOS smartphones for Magnus Institute of Technology"
              fetchPriority="high"
              decoding="async"
              className="hero-float h-auto w-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.hero .hero-text-reveal { opacity: 1 !important; filter: none !important; transform: none !important; pointer-events: auto !important; }`}</style>
      </noscript>

      <style>{`
        .hero-text-reveal {
          transition-property: opacity, transform, filter;
          transition-duration: 1.05s;
          transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero[data-revealed="false"] .hero-text-reveal {
          opacity: 0;
          filter: blur(12px);
          transform: translateY(18px);
          pointer-events: none;
        }
        .hero[data-revealed="true"] .hero-text-reveal {
          opacity: 1;
          filter: blur(0);
          transform: translateY(0);
        }

        .hero-drop {
          opacity: 1;
          animation: heroDropIn 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }
        .hero-shadow {
          animation: heroShadow 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }
        .hero-float {
          animation: heroFloat 7s ease-in-out 2s infinite;
          will-change: transform;
        }

        .hero-glow {
          position: absolute;
          left: -10%;
          right: -10%;
          top: 36%;
          height: 46%;
          background: radial-gradient(
            ellipse 52% 52% at 50% 50%,
            rgba(38, 171, 226, 0.28),
            rgba(14, 24, 70, 0.35) 52%,
            transparent 74%
          );
          animation: glowBreathe 4.2s ease-in-out infinite;
        }

        .hero-floor {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 38%;
          overflow: hidden;
          perspective: 600px;
          perspective-origin: 50% 0;
          -webkit-mask-image: linear-gradient(to bottom, transparent, #000 60%);
          mask-image: linear-gradient(to bottom, transparent, #000 60%);
        }
        .hero-plane {
          position: absolute;
          top: 0;
          left: -50%;
          width: 200%;
          height: 100%;
          overflow: hidden;
          transform-origin: top;
          transform: rotateX(60deg);
        }
        .hero-grid {
          position: absolute;
          inset: -56px 0 0 0;
          background-image:
            linear-gradient(rgba(38, 171, 226, 0.26) 1px, transparent 1px),
            linear-gradient(90deg, rgba(38, 171, 226, 0.26) 1px, transparent 1px);
          background-size: 56px 56px;
          animation: gridFlow 1.3s linear infinite;
        }

        .hero-spark {
          position: absolute;
          bottom: 0;
          border-radius: 50%;
          background: #26abe2;
          box-shadow: 0 0 10px 2px rgba(38, 171, 226, 0.7);
          opacity: 0;
          animation: sparkRise linear infinite;
        }

        .hero-sweep {
          position: absolute;
          inset: 0;
          animation: smokeSweep ${SWEEP_DURATION}ms cubic-bezier(0.45, 0.05, 0.55, 0.95) both;
        }
        .hero-puff {
          position: absolute;
          border-radius: 50%;
          translate: -30% -15%;
          background: radial-gradient(
            circle,
            rgba(214, 240, 255, 0.72) 0%,
            rgba(125, 211, 252, 0.4) 30%,
            rgba(38, 171, 226, 0.16) 52%,
            transparent 72%
          );
        }

        .glare-ring {
          position: absolute;
          inset: -150%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 65deg,
            #ffffff 105deg,
            #d4ebf5 135deg,
            #26abe2 175deg,
            transparent 220deg
          );
          animation: borderSpin 1.5s linear infinite;
        }

        @keyframes smokeSweep {
          from { transform: translate3d(-160%, 0, 0) scale(1); }
          to { transform: translate3d(150%, -6%, 0) scale(1.15); }
        }
        @keyframes glowBreathe {
          0%, 100% { opacity: 0.75; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes gridFlow {
          to { transform: translateY(56px); }
        }
        @keyframes sparkRise {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: 0.85; }
          100% { transform: translateY(-70svh); opacity: 0; }
        }
        @keyframes borderSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes heroDropIn {
          from { transform: translateY(-64px) scale(0.97); }
          to { transform: translateY(0) scale(1); }
        }
        @keyframes heroShadow {
          from { opacity: 0.15; transform: scale(0.7); }
          to { opacity: 0.7; transform: scale(1); }
        }
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-drop,
          .hero-shadow,
          .hero-float,
          .hero-glow,
          .hero-grid,
          .hero-spark,
          .hero-sweep,
          .glare-ring {
            animation: none !important;
          }
          .hero-text-reveal {
            transition: none !important;
            opacity: 1 !important;
            filter: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}