"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Laptop,
  Smartphone,
} from "lucide-react";

const HERO_TITLE_LINE1 = "India's No.1";
const HERO_TITLE_LINE2 = "Technical Institute";
const HERO_SUBTITLE =
  "Hands-on smartphone and laptop chip-level engineering with real diagnostic labs, micro-soldering practice, and career guidance.";

// Smooth helpers
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function FloatingPhoneShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const coursesRef = useRef<HTMLElement>(null);
  const phoneRigRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLDivElement[]>([]);

  const [aboutDocked, setAboutDocked] = useState(false);
  const [showPhone, setShowPhone] = useState(true);

  // Typing animation state (Hero title & subtitle)
  const [typedL1, setTypedL1] = useState("");
  const [typedL2, setTypedL2] = useState("");
  const [typedSub, setTypedSub] = useState("");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTypedL1(HERO_TITLE_LINE1);
      setTypedL2(HERO_TITLE_LINE2);
      setTypedSub(HERO_SUBTITLE);
      return;
    }

    let i = 0;
    const total1 = HERO_TITLE_LINE1.length;
    const total2 = HERO_TITLE_LINE2.length;
    const total3 = HERO_SUBTITLE.length;

    const timer = window.setInterval(() => {
      i += 1;
      if (i <= total1) {
        setTypedL1(HERO_TITLE_LINE1.slice(0, i));
      } else if (i <= total1 + total2) {
        setTypedL2(HERO_TITLE_LINE2.slice(0, i - total1));
      } else if (i <= total1 + total2 + total3) {
        setTypedSub(HERO_SUBTITLE.slice(0, i - total1 - total2));
      } else {
        window.clearInterval(timer);
      }
    }, 26);

    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven 3D Smartphone Choreography
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const wrapper = wrapperRef.current;
      const hero = heroRef.current;
      const about = aboutRef.current;
      const courses = coursesRef.current;
      const rig = phoneRigRef.current;
      const beam = beamRef.current;
      if (!wrapper || !hero || !about || !courses || !rig) return;

      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1280;
      const isDesktop = vw >= 1024;
      const scrollY = window.scrollY;
      const wrapperRect = wrapper.getBoundingClientRect();

      // Hide fixed phone once user scrolls past the 3-section showcase
      const visible = wrapperRect.bottom > vh * 0.25 && wrapperRect.top < vh;
      setShowPhone(visible);

      const heroTop = hero.offsetTop;
      const aboutTop = about.offsetTop;
      const coursesTop = courses.offsetTop;

      // Normalized progress between sections
      const pHeroToAbout = easeInOut(
        clamp((scrollY - heroTop) / Math.max(1, aboutTop - heroTop))
      );
      const pAboutToCourses = easeInOut(
        clamp((scrollY - aboutTop) / Math.max(1, coursesTop - aboutTop))
      );

      // Reveal the 3 projected cards once the smartphone nears the About landing spot
      setAboutDocked(pHeroToAbout >= 0.62);

      // Keyframe positions (in viewport percentages relative to center)
      // 1. Hero: center upright
      const x1 = isDesktop ? 0 : 0;
      const y1 = isDesktop ? 0 : -14;
      const rx1 = 8;
      const ry1 = -16;
      const rz1 = -4;
      const s1 = isDesktop ? 1.0 : 0.66;

      // 2. About: bottom-right laying flat face-up under the 3 cards
      const x2 = isDesktop ? 23 : 0;
      const y2 = isDesktop ? 31 : 28;
      const rx2 = 66;
      const ry2 = -8;
      const rz2 = -18;
      const s2 = isDesktop ? 0.92 : 0.62;

      // 3. Courses: dead center, angled isometric & exploded into 6 layers
      const x3 = isDesktop ? -2 : 0;
      const y3 = isDesktop ? 2 : 0;
      const rx3 = 18;
      const ry3 = -34;
      const rz3 = 6;
      const s3 = isDesktop ? 0.96 : 0.65;

      let x = x1,
        y = y1,
        rx = rx1,
        ry = ry1,
        rz = rz1,
        scale = s1,
        explode = 0,
        beamOpacity = 0;

      if (scrollY <= aboutTop) {
        x = lerp(x1, x2, pHeroToAbout);
        y = lerp(y1, y2, pHeroToAbout);
        rx = lerp(rx1, rx2, pHeroToAbout);
        ry = lerp(ry1, ry2, pHeroToAbout);
        rz = lerp(rz1, rz2, pHeroToAbout);
        scale = lerp(s1, s2, pHeroToAbout);
        beamOpacity = clamp((pHeroToAbout - 0.55) / 0.35);
      } else {
        x = lerp(x2, x3, pAboutToCourses);
        y = lerp(y2, y3, pAboutToCourses);
        rx = lerp(rx2, rx3, pAboutToCourses);
        ry = lerp(ry2, ry3, pAboutToCourses);
        rz = lerp(rz2, rz3, pAboutToCourses);
        scale = lerp(s2, s3, pAboutToCourses);
        beamOpacity = clamp(1 - pAboutToCourses * 2.2);
        explode = clamp((pAboutToCourses - 0.15) / 0.72);
      }

      rig.style.transform = `translate3d(calc(-50% + ${x}vw), calc(-50% + ${y}vh), 0) scale(${scale}) perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;

      if (beam) {
        beam.style.opacity = String(beamOpacity);
        beam.style.transform = `translate(-50%, -50%) scale(${lerp(
          0.6,
          1,
          beamOpacity
        )})`;
      }

      // Explode the 6 hardware layers along Z-axis (looks stacked when explode = 0)
      const zOffsets = [150, 92, 34, -24, -84, -142];
      const ySpread = [-38, -22, -6, 10, 26, 42];
      layersRef.current.forEach((layerEl, idx) => {
        if (!layerEl) return;
        const z = zOffsets[idx] * explode;
        const dy = ySpread[idx] * explode;
        layerEl.style.transform = `translate3d(0, ${dy}px, ${z}px)`;
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const setLayerRef = (idx: number) => (el: HTMLDivElement | null) => {
    if (el) layersRef.current[idx] = el;
  };

  return (
    <div ref={wrapperRef} className="relative w-full overflow-x-clip">
      {/* ========================================================
          PERSISTENT 3D FLOATING & EXPLODING SMARTPHONE
          Travels smoothly from Hero -> About (laying flat) -> Courses (exploded)
      ======================================================== */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed left-1/2 top-1/2 z-30 transition-opacity duration-500 ${
          showPhone ? "opacity-100" : "opacity-0"
        }`}
        style={{ width: 0, height: 0 }}
      >
        <div
          ref={phoneRigRef}
          className="phone-rig relative h-[430px] w-[212px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Holographic Projection Beam (Visible in About Section) */}
          <div
            ref={beamRef}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[420px] rounded-full opacity-0 transition-opacity duration-300"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 95%, transparent 0deg, rgba(38,171,226,0.06) 25deg, rgba(38,171,226,0.28) 55deg, rgba(125,211,252,0.16) 80deg, transparent 105deg)",
              filter: "blur(12px)",
              transformOrigin: "50% 90%",
            }}
          />

          {/* LAYER 1: Outer Titanium Bezel Frame */}
          <div
            ref={setLayerRef(0)}
            className="phone-layer rounded-[34px] border-[3px] border-[#b8c4d4] bg-transparent shadow-[0_0_24px_rgba(38,171,226,0.3)]"
          >
            <div className="absolute inset-2 rounded-[26px] border border-[#26abe2]/50" />
            <div className="absolute -right-[5px] top-24 h-14 w-[4px] rounded-r bg-slate-300" />
            <div className="absolute -left-[5px] top-20 h-9 w-[4px] rounded-l bg-slate-300" />
            <div className="absolute -left-[5px] top-32 h-9 w-[4px] rounded-l bg-slate-300" />
          </div>

          {/* LAYER 2: Front OLED Glass Display */}
          <div
            ref={setLayerRef(1)}
            className="phone-layer flex flex-col items-center justify-between overflow-hidden rounded-[32px] border border-cyan-300/60 bg-gradient-to-br from-[#02082e] via-[#0e1846] to-[#010536] p-4 text-white shadow-[0_24px_55px_rgba(0,0,0,0.45)]"
          >
            {/* Dynamic Island */}
            <div className="h-5 w-20 rounded-full bg-black/90 ring-1 ring-white/10" />

            {/* Live Screen UI */}
            <div className="flex w-full flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#26abe2]/50 bg-[#26abe2]/15 text-[#7dd3fc] shadow-[0_0_20px_rgba(38,171,226,0.4)]">
                <Cpu size={24} />
              </div>
              <p className="font-[family-name:var(--font-clash)] text-sm font-semibold tracking-wide text-white">
                MAGNUS LAB
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#7dd3fc]">
                Chip-Level Diagnostics
              </p>
              <div className="mt-2 grid w-full grid-cols-2 gap-1.5 text-[9px]">
                <div className="rounded-lg border border-white/10 bg-white/5 py-1.5">
                  <span className="block font-bold text-[#26abe2]">2000+</span>
                  Students
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 py-1.5">
                  <span className="block font-bold text-[#26abe2]">17</span>
                  Branches
                </div>
              </div>
            </div>

            {/* Bottom Home Bar */}
            <div className="h-1 w-20 rounded-full bg-white/40" />
          </div>

          {/* LAYER 3: Mid Shielding & Blueprint Grid */}
          <div
            ref={setLayerRef(2)}
            className="phone-layer rounded-[30px] border border-cyan-300/60 bg-cyan-400/10 backdrop-blur-[1px]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(38,171,226,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(38,171,226,0.28) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* LAYER 4: Motherboard PCB & IC Chips */}
          <div
            ref={setLayerRef(3)}
            className="phone-layer rounded-[30px] border border-[#26abe2]/70 bg-[#0b1f33] p-4 shadow-inner"
          >
            <div className="grid h-full grid-cols-3 grid-rows-5 gap-2">
              <div className="col-span-2 row-span-2 rounded-lg border border-cyan-400/50 bg-[#0f2e4a] p-2">
                <div className="h-full w-full rounded bg-[#081523] ring-1 ring-cyan-300/30" />
              </div>
              <div className="row-span-2 rounded-lg border border-amber-300/50 bg-amber-950/60" />
              <div className="col-span-3 rounded-lg border border-cyan-300/40 bg-[#12385a]" />
              <div className="col-span-2 row-span-2 rounded-lg border border-slate-400/40 bg-slate-800/90" />
              <div className="row-span-2 rounded-lg border border-emerald-400/40 bg-emerald-950/60" />
            </div>
          </div>

          {/* LAYER 5: Li-Ion Battery Pack */}
          <div
            ref={setLayerRef(4)}
            className="phone-layer flex items-center justify-center rounded-[30px] border border-slate-400/50 bg-gradient-to-br from-slate-800 to-slate-950 p-5"
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/40 text-center text-white/75">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#26abe2]">
                MAGNUS CORE
              </span>
              <span className="mt-1 text-lg font-bold text-white">5000 mAh</span>
              <span className="text-[9px] text-white/50">3.87V • 19.35 Wh</span>
            </div>
          </div>

          {/* LAYER 6: Back Chassis & Camera Module */}
          <div
            ref={setLayerRef(5)}
            className="phone-layer rounded-[34px] border-2 border-[#0e1846] bg-gradient-to-br from-[#0e1846] via-[#07113d] to-[#010536] p-4 shadow-[0_32px_70px_rgba(1,5,54,0.65)]"
          >
            <div className="grid h-20 w-20 grid-cols-2 gap-1.5 rounded-2xl border border-white/20 bg-black/45 p-2">
              <span className="rounded-full border-2 border-slate-400 bg-slate-900" />
              <span className="rounded-full border-2 border-slate-400 bg-slate-900" />
              <span className="rounded-full border-2 border-slate-400 bg-slate-900" />
              <span className="m-auto h-3 w-3 rounded-full bg-amber-100/80" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          SECTION 1: HERO
          Left: Badge + Typing Glowing Title + Subtitle + 2 Floating-Border CTAs
          Center: 3D Smartphone
          Right: Brand Ambassador Image
      ======================================================== */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#010536] px-5 pt-28 pb-16 text-white sm:px-8 lg:px-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(38,171,226,0.22),rgba(14,24,70,0.45)_45%,rgba(1,5,54,1)_82%)]"
        />

        <div className="relative z-20 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="space-y-5 text-center lg:col-span-5 lg:text-left">
            {/* Top Badge (visible immediately with floating border) */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/50 bg-[#26abe2]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7dd3fc] shadow-[0_0_20px_rgba(38,171,226,0.25)] backdrop-blur-sm">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#26abe2] shadow-[0_0_10px_#26abe2]" />
              <span>Admissions Open</span>
            </div>

            {/* Typing Glowing Title */}
            <h1 className="min-h-[5.4rem] font-[family-name:var(--font-clash)] text-4xl font-bold leading-[1.08] tracking-tight sm:min-h-[6.6rem] sm:text-5xl xl:text-[3.6rem]">
              <span className="block text-white">{typedL1}</span>
              <span className="block bg-gradient-to-r from-[#26abe2] via-[#bae6fd] to-[#26abe2] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(38,171,226,0.55)]">
                {typedL2}
                <span className="ml-0.5 inline-block h-[0.88em] w-[3px] animate-pulse bg-[#26abe2] align-middle" />
              </span>
            </h1>

            {/* Typing Subtitle */}
            <p className="mx-auto min-h-[4.2rem] max-w-md text-sm leading-relaxed text-white/80 sm:text-base lg:mx-0">
              {typedSub}
            </p>

            {/* 2 Buttons with Glaring Floating Borders (visible immediately) */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
              <Link
                href="#contact"
                className="glare-btn-wrap group relative inline-flex overflow-hidden rounded-full p-[2px] shadow-[0_0_26px_rgba(38,171,226,0.45)] transition hover:-translate-y-0.5"
              >
                <span className="glare-ring" aria-hidden="true" />
                <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#26abe2] px-6 py-3 text-sm font-bold text-[#010536]">
                  <span>Enroll Now</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>

              <Link
                href="#courses"
                className="glare-btn-wrap group relative inline-flex overflow-hidden rounded-full p-[1.5px] transition hover:-translate-y-0.5"
              >
                <span className="glare-ring glare-ring-soft" aria-hidden="true" />
                <span className="relative z-10 inline-flex items-center rounded-full bg-[#0e1846]/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md">
                  View Courses
                </span>
              </Link>
            </div>
          </div>

          {/* Center Reserved Slot for Floating 3D Smartphone */}
          <div className="hidden h-[440px] lg:col-span-3 lg:block" />

          {/* Right Brand Ambassador Image */}
          <div className="relative flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative w-full max-w-[330px] overflow-hidden rounded-[28px] border border-[#26abe2]/35 bg-[#0e1846]/60 shadow-[0_28px_70px_rgba(0,0,0,0.5)]">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                alt="Brand Ambassador representing Magnus Institute of Technology"
                className="h-[400px] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#010536] via-[#010536]/60 to-transparent p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7dd3fc]">
                  Brand Ambassador
                </p>
                <p className="font-[family-name:var(--font-clash)] text-lg font-semibold text-white">
                  2000+ Students Trained
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: ABOUT US
          Matches image_64361f.jpg layout.
          3 cards stay hidden until the smartphone lands underneath and projects them.
      ======================================================== */}
      <section
        id="about"
        ref={aboutRef}
        className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#f8fcff] px-5 py-20 text-[#0e1846] sm:px-8 lg:px-14"
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: 4-Photo Collage + Rotating Badge */}
          <div className="relative grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] border-t-4 border-l-4 border-[#26abe2] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
                alt="Students collaborating in repair lab"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
            <div className="overflow-hidden rounded-[22px] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80"
                alt="Lead faculty mentor portrait"
                className="h-44 w-full object-cover object-top sm:h-52"
              />
            </div>
            <div className="overflow-hidden rounded-[22px] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80"
                alt="Micro-soldering tools and schematic sheets"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
            <div className="overflow-hidden rounded-[22px] border-r-4 border-b-4 border-[#0e1846] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80"
                alt="Modern digital classroom training"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>

            {/* Center Rotating Circular Seal */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#26abe2] text-center text-[9px] font-bold uppercase tracking-wider text-white shadow-xl">
              <div className="flex flex-col items-center">
                <span className="text-[11px] font-extrabold">MAGNUS</span>
                <span className="opacity-90">TECH</span>
              </div>
            </div>
          </div>

          {/* Right: About Copy + 3 Projected Metric Cards */}
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold text-[#0e1846] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#26abe2]" />
              About Us
            </span>

            <h2 className="font-[family-name:var(--font-clash)] text-3xl font-bold leading-tight text-[#010536] sm:text-5xl">
              Building Careers in{" "}
              <span className="text-[#26abe2]">Tech Repair Mastery</span>
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              We empower aspiring technicians with comprehensive,
              industry-aligned smartphone and laptop chip-level training.
              Through intensive hands-on lab work, legal placement assurance,
              and earn-while-you-learn opportunities, we transform beginners
              into certified repair professionals.
            </p>

            {/* 3 Cards projected upward from the landed 3D smartphone */}
            <div className="relative grid grid-cols-3 gap-3 pt-2 pb-28 sm:gap-4 lg:pb-36">
              {[
                { stat: "100+", label: "Professionals" },
                { stat: "24/7", label: "Mentor Support" },
                { stat: "100%", label: "Job with Legal Agreement" },
              ].map((item, idx) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border border-[#26abe2]/25 bg-white p-4 shadow-[0_14px_30px_rgba(1,5,54,0.08)] transition-all duration-700 ${
                    aboutDocked
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-12 scale-90 opacity-0"
                  }`}
                  style={{ transitionDelay: `${idx * 110}ms` }}
                >
                  <p className="font-[family-name:var(--font-clash)] text-xl font-bold text-[#26abe2] sm:text-2xl">
                    {item.stat}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold leading-snug text-[#0e1846] sm:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: OUR PROGRAMS
          Matches image_6435e4.jpg layout.
          3D Smartphone flies back to center & smoothly explodes into hardware layers.
      ======================================================== */}
      <section
        id="courses"
        ref={coursesRef}
        className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#1a5d82] px-5 py-20 text-white sm:px-8 lg:px-14"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(38,171,226,0.35), rgba(14,24,70,0.85) 85%), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 36px 36px, 36px 36px",
        }}
      >
        <div className="relative z-20 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="space-y-5 lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
              Our Programs
            </span>

            <h2 className="font-[family-name:var(--font-clash)] text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
              Master Chip-Level Tech Repair
            </h2>

            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              Comprehensive hands-on smartphone and laptop chip-level training
              with live diagnostic labs, micro-soldering, and real-world service
              benches.
            </p>

            <div className="inline-flex rounded-xl border border-white/25 bg-[#0e1846]/65 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm sm:text-sm">
              100% Job Guarantee with Legal Agreement
            </div>

            <ul className="space-y-2 text-sm text-white/90">
              {[
                "Earn While You Learn (OJT)",
                "Easy Monthly Installments",
                "Govt Education Loan Assistance",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <Check size={15} className="text-[#7dd3fc]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Reserved Slot for Exploding 3D Smartphone */}
          <div className="hidden h-[500px] lg:col-span-4 lg:block" />

          {/* Right Course Cards */}
          <div className="space-y-5 lg:col-span-4">
            {/* Course 1 */}
            <div className="rounded-3xl border border-white/25 bg-[#0e1846]/45 p-6 backdrop-blur-md transition hover:border-[#7dd3fc]">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone size={13} className="text-[#7dd3fc]" />
                  Mobile Track
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} /> 12m + 12m OJT
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-clash)] text-2xl font-bold text-white">
                Smartphone Technology
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                <li>• Fault diagnosis & testing</li>
                <li>• Micro-soldering & IC reballing</li>
                <li>• Schematic reading & tracing</li>
              </ul>
              <Link
                href="/diploma-smartphone-technology"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-[#0e1846]/60 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#010536]"
              >
                Explore Course <ArrowRight size={15} />
              </Link>
            </div>

            {/* Course 2 */}
            <div className="rounded-3xl border border-[#7dd3fc]/50 bg-[#0e1846]/65 p-6 backdrop-blur-md shadow-[0_20px_50px_rgba(1,5,54,0.35)] transition hover:border-white">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                <span className="inline-flex items-center gap-1.5">
                  <Laptop size={13} />
                  Dual Track • Most Popular
                </span>
                <span className="inline-flex items-center gap-1 text-white/80">
                  <Clock size={12} /> 12m + 12m OJT
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-clash)] text-2xl font-bold text-white">
                Smartphone + Laptop Technology
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                <li>• Everything in mobile repair</li>
                <li>• Laptop board-level diagnostics</li>
                <li>• BIOS flashing & power-rail tracing</li>
              </ul>
              <Link
                href="/diploma-smartphone-laptop-technology"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-bold text-[#010536] transition hover:bg-[#d4ebf5]"
              >
                Explore Course <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .phone-rig {
          will-change: transform;
          transition: transform 0.06s linear;
        }
        .phone-layer {
          position: absolute;
          inset: 0;
          backface-visibility: visible;
          will-change: transform;
        }
        .glare-ring {
          position: absolute;
          inset: -150%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 60deg,
            #ffffff 100deg,
            #7dd3fc 135deg,
            #26abe2 175deg,
            transparent 220deg
          );
          animation: borderSpin 2.4s linear infinite;
        }
        .glare-ring-soft {
          background: conic-gradient(
            from 180deg,
            rgba(255, 255, 255, 0.16) 0deg,
            #26abe2 130deg,
            #ffffff 170deg,
            #26abe2 210deg,
            rgba(255, 255, 255, 0.16) 360deg
          );
          animation-duration: 3.2s;
        }
        @keyframes borderSpin {
          to {
            transform: rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .glare-ring {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}