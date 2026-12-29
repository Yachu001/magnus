"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Laptop, Smartphone } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

type StageKey = "hero" | "about" | "courses";

const STAGES: { key: StageKey; index: string; label: string; summary: string }[] = [
  { key: "hero", index: "01", label: "Hero", summary: "Admissions & institute overview" },
  { key: "about", index: "02", label: "About Us", summary: "Labs, mentors & 100% agreement" },
  { key: "courses", index: "03", label: "Courses", summary: "Mobile & Laptop diploma tracks" },
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};

/**
 * Computes zoom-out (1 -> cardScale) -> hold in dock -> zoom-in (cardScale -> 1)
 * for a stage centered at `center` along normalized scroll progress `p` in [0, 1].
 */
function stageTransform(p: number, center: number) {
  const dist = Math.abs(p - center);
  // 0 when focused (full screen), 1 when parked as a dock card
  const dockFactor = smoothstep(clamp((dist - 0.04) / 0.14));
  const scale = lerp(1, 0.28, dockFactor);
  const radius = lerp(0, 28, dockFactor);
  const opacity = lerp(1, 0.35, smoothstep(clamp((dist - 0.15) / 0.14)));
  const yShift =
    p < center - 0.04
      ? lerp(0, 26, dockFactor)
      : p > center + 0.04
        ? lerp(0, -26, dockFactor)
        : 0;

  return { scale, radius, opacity, yShift, dockFactor };
}

export default function CombinedZoomStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<StageKey>("hero");
  const [dockVisible, setDockVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      const track = trackRef.current;
      const hEl = heroRef.current;
      const aEl = aboutRef.current;
      const cEl = coursesRef.current;
      if (!track || !hEl || !aEl || !cEl) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / scrollable);

      const centers: Record<StageKey, number> = {
        hero: 0.12,
        about: 0.5,
        courses: 0.88,
      };

      const entries: { key: StageKey; el: HTMLDivElement; d: number }[] = [
        { key: "hero", el: hEl, d: Math.abs(p - centers.hero) },
        { key: "about", el: aEl, d: Math.abs(p - centers.about) },
        { key: "courses", el: cEl, d: Math.abs(p - centers.courses) },
      ];
      entries.sort((a, b) => a.d - b.d);
      const nearest = entries[0].key;

      setActive((prev) => (prev === nearest ? prev : nearest));

      const hT = stageTransform(p, centers.hero);
      const aT = stageTransform(p, centers.about);
      const cT = stageTransform(p, centers.courses);

      const maxDock = Math.max(hT.dockFactor, aT.dockFactor, cT.dockFactor);
      setDockVisible(maxDock > 0.35 && rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4);

      const apply = (
        el: HTMLDivElement,
        t: ReturnType<typeof stageTransform>,
        z: number
      ) => {
        if (reduced) {
          el.style.transform = "none";
          el.style.borderRadius = "0px";
          el.style.opacity = t.dockFactor > 0.6 ? "0" : "1";
          el.style.zIndex = String(z);
          return;
        }
        el.style.transform = `translate3d(0, ${t.yShift}vh, 0) scale(${t.scale})`;
        el.style.borderRadius = `${t.radius}px`;
        el.style.opacity = String(t.opacity);
        el.style.zIndex = String(z);
      };

      apply(hEl, hT, nearest === "hero" ? 30 : 10);
      apply(aEl, aT, nearest === "about" ? 30 : 10);
      apply(cEl, cT, nearest === "courses" ? 30 : 10);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpTo = (key: StageKey) => {
    const track = trackRef.current;
    if (!track) return;
    const targetP = key === "hero" ? 0.12 : key === "about" ? 0.5 : 0.88;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const top = track.offsetTop + scrollable * targetP;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className={`${body.className} relative h-[360vh] w-full bg-[#010536]`}>
      <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        {/* 1. HERO STAGE */}
        <div
          ref={heroRef}
          className="stage-panel absolute inset-0 flex items-center overflow-hidden bg-[#010536] px-6 text-white lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 text-center lg:col-span-6 lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/45 bg-[#26abe2]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#26abe2]">
                <span className="h-2 w-2 rounded-full bg-[#26abe2]" />
                Admissions Open
              </p>
              <h1 className={`${display.className} text-4xl font-bold leading-[1.06] sm:text-5xl xl:text-6xl`}>
                India&apos;s <span className="text-[#26abe2]">No.1</span>
                <span className="block">Technical Institute</span>
              </h1>
              <p className="max-w-lg text-sm text-white/80 sm:text-base">
                Hands-on smartphone and laptop chip-level engineering with real diagnostic labs, micro-soldering practice, and career guidance.
              </p>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={() => jumpTo("courses")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#26abe2] px-6 py-3 text-sm font-semibold text-[#010536]"
                >
                  Enroll Now <ArrowRight size={16} />
                </button>
                <Link
                  href="/mobile-phone-repair-course"
                  className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white no-underline"
                >
                  Quick Enquiry
                </Link>
              </div>
            </div>
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <img
                src="/hero-char.png"
                alt="Magnus Institute of Technology instructor"
                className="max-h-[62svh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>
        </div>

        {/* 2. ABOUT STAGE */}
        <div
          ref={aboutRef}
          className="stage-panel absolute inset-0 flex items-center overflow-hidden bg-gradient-to-b from-white via-[#f7fcff] to-[#eef8fd] px-6 text-[#0f172a] lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Students collaborating in lab"
                className="h-44 w-full rounded-tl-[3rem] rounded-2xl object-cover shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
                alt="Lead technical trainer"
                className="h-44 w-full rounded-tr-[3rem] rounded-2xl object-cover object-top shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80"
                alt="Hardware repair bench"
                className="h-44 w-full rounded-bl-[3rem] rounded-2xl object-cover shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80"
                alt="Laptop diagnostics practice"
                className="h-44 w-full rounded-br-[3rem] rounded-2xl object-cover shadow"
              />
            </div>
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/35 bg-white px-4 py-1 text-xs font-semibold text-[#0077b6]">
                <span className="h-2 w-2 rounded-full bg-[#26abe2]" />
                About Us
              </span>
              <h2 className={`${display.className} text-3xl font-bold sm:text-5xl`}>
                Building Careers in <span className="text-[#26abe2]">Tech Repair Mastery</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Over 2,000+ learners trained across Kerala and India with hands-on chip-level labs, legal placement assurance, and earn-while-you-learn support.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["100+", "Professionals"],
                  ["24/7", "Mentor Support"],
                  ["100%", "Job Agreement"],
                ].map(([val, lbl]) => (
                  <div key={lbl} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <strong className={`${display.className} block text-2xl text-[#26abe2]`}>{val}</strong>
                    <span className="text-xs font-semibold text-slate-700">{lbl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. COURSES STAGE */}
        <div
          ref={coursesRef}
          className="stage-panel absolute inset-0 flex items-center overflow-hidden bg-[#0077b6] px-6 text-white lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#005582]/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-100">
                Our Programs
              </span>
              <h2 className={`${display.className} text-4xl font-bold sm:text-5xl`}>
                Master Chip-Level <span className="text-sky-200">Tech Repair</span>
              </h2>
              <p className="text-sm text-sky-50/90 sm:text-base">
                Live diagnostic benches, BGA micro-soldering, and 100% job guarantee with legal agreement.
              </p>
              <ul className="space-y-2 text-sm text-sky-50">
                {["Earn While You Learn (OJT)", "Easy Monthly Installments", "Govt Education Loan Assistance"].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check size={15} className="text-sky-200" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Smartphone,
                  badge: "MOBILE TRACK",
                  title: "Smartphone Technology",
                  href: "/mobile-phone-repair-course",
                  points: ["Fault diagnosis & testing", "Micro-soldering & IC reballing", "Schematic reading & tracing"],
                },
                {
                  icon: Laptop,
                  badge: "DUAL TRACK",
                  title: "Smartphone + Laptop Tech",
                  href: "/smartphone-laptop-course",
                  points: ["Everything in mobile repair", "Laptop board diagnostics", "BIOS & power-rail tracing"],
                },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.title} className="flex flex-col rounded-2xl border border-white/25 bg-[#004f7a]/90 p-5">
                    <div className="flex items-center justify-between text-xs text-sky-100">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Icon size={14} /> {c.badge}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} /> 12m + 12m
                      </span>
                    </div>
                    <h3 className={`${display.className} mt-3 text-xl font-bold`}>{c.title}</h3>
                    <ul className="my-4 space-y-1.5 text-xs text-sky-50/90">
                      {c.points.map((p) => <li key={p}>• {p}</li>)}
                    </ul>
                    <Link
                      href={c.href}
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-[#0077b6] no-underline"
                    >
                      Explore Course <ArrowRight size={15} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-CARD SWITCHER DOCK (highlights the active stage during zoom transitions) */}
        <nav
          aria-label="Section switcher"
          className={`pointer-events-auto fixed bottom-5 left-1/2 z-40 flex w-[min(92vw,680px)] -translate-x-1/2 gap-2 rounded-2xl border border-white/20 bg-[#010536]/85 p-2 shadow-2xl backdrop-blur-md transition-opacity duration-300 ${
            dockVisible ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {STAGES.map((s) => {
            const isSelected = active === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => jumpTo(s.key)}
                className={`flex flex-1 cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition ${
                  isSelected
                    ? "bg-[#26abe2] text-[#010536] shadow-md"
                    : "bg-white/5 text-white/80 hover:bg-white/15"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                  {s.index} · {s.label}
                </span>
                <span className="truncate text-xs font-semibold">{s.summary}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <style>{`
        .stage-panel {
          transform-origin: center center;
          will-change: transform, opacity, border-radius;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.45);
        }
      `}</style>
    </div>
  );
}