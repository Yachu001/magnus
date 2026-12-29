"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const HIGHLIGHTS = [
  "100% practical chip-level training",
  "Micro-soldering & schematic labs",
  "Placement & service center support",
];

export default function HeroSection1() {
  return (
    <section className="hero1 relative isolate flex min-h-svh w-full items-center overflow-hidden bg-[#010536] text-white">
      {/* Atmospheric background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero1-base absolute inset-0" />
        <div className="hero1-orb hero1-orb-a" />
        <div className="hero1-orb hero1-orb-b" />
        <div className="hero1-orb hero1-orb-c" />
        <div className="hero1-grid absolute inset-0" />
        <div className="hero1-vignette absolute inset-0" />

        {/* A moving mist band sweeps across the entire hero */}
        <div className="hero1-smoke-sweep">
          <div className="hero1-smoke-core" />
          <div className="hero1-smoke-trail" />
          <div className="hero1-smoke-highlight" />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:px-16 xl:px-20">
        {/* Main copy: revealed as the smoke passes */}
        <div className="hero1-reveal order-2 space-y-6 text-center lg:order-1 lg:col-span-6 lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/40 bg-[#26abe2]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#7dd3fc] uppercase backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#26abe2] shadow-[0_0_12px_#26abe2]" />
            Admissions Open
          </p>

          <h1 className="text-4xl leading-[1.04] font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            India&apos;s <span className="text-[#38bdf8]">No.1</span>
            <span className="block">Technical Institute</span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-white/75 lg:mx-0">
            Hands-on smartphone and laptop chip-level engineering with real
            diagnostic labs, micro-soldering practice, and career guidance.
          </p>

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-1 text-sm text-white/80 lg:justify-start">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-[#38bdf8]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hero visual */}
        <div className="hero1-reveal hero1-reveal-image relative order-1 flex items-end justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div aria-hidden="true" className="absolute bottom-2 h-8 w-56 rounded-[50%] bg-black/60 blur-2xl" />
          <img
            src="/hero-char.png"
            alt="Instructor holding smartphones"
            className="relative z-10 h-auto w-full max-w-[300px] object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.55)] sm:max-w-[350px] lg:max-w-[430px]"
          />
        </div>

        {/* The only elements visible at first paint */}
        <div className="hero1-actions absolute inset-x-0 bottom-8 z-20 flex flex-wrap items-center justify-center gap-4 px-6 sm:bottom-10">
          <Link
            href="#courses"
            className="hero1-button hero1-button-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-[#010536] shadow-[0_0_28px_rgba(38,171,226,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_42px_rgba(38,171,226,0.65)]"
          >
            Enroll Now
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href="/mobile-phone-repair-course"
            className="hero1-button hero1-button-secondary rounded-full px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-[#38bdf8] hover:text-[#7dd3fc]"
          >
            Quick Enquiry
          </Link>
        </div>
      </div>

      <style jsx>{`
        .hero1 {
          background:
            radial-gradient(ellipse at 78% 18%, rgba(14, 116, 190, .24), transparent 38%),
            radial-gradient(ellipse at 18% 82%, rgba(8, 145, 178, .18), transparent 42%),
            #010536;
        }
        .hero1-base {
          background:
            linear-gradient(118deg, rgba(1, 5, 54, .98) 0%, rgba(3, 16, 69, .94) 48%, rgba(1, 5, 54, .98) 100%);
        }
        .hero1-orb {
          position: absolute;
          width: min(54vw, 720px);
          aspect-ratio: 1;
          border-radius: 9999px;
          filter: blur(95px);
          opacity: .42;
          will-change: transform;
        }
        .hero1-orb-a {
          right: -14%;
          top: -30%;
          background: radial-gradient(circle, rgba(38,171,226,.48), transparent 68%);
          animation: hero1FloatA 19s ease-in-out infinite alternate;
        }
        .hero1-orb-b {
          left: -20%;
          bottom: -45%;
          background: radial-gradient(circle, rgba(14,165,233,.42), transparent 68%);
          animation: hero1FloatB 24s ease-in-out infinite alternate;
        }
        .hero1-orb-c {
          right: 20%;
          bottom: -52%;
          width: min(42vw, 560px);
          background: radial-gradient(circle, rgba(99,102,241,.25), transparent 70%);
          animation: hero1FloatA 22s ease-in-out infinite alternate-reverse;
        }
        .hero1-grid {
          opacity: .12;
          background-image:
            linear-gradient(rgba(125,211,252,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(125,211,252,.12) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
        }
        .hero1-vignette {
          background: radial-gradient(ellipse at center, transparent 28%, rgba(1,5,30,.62) 100%);
        }
        .hero1-smoke-sweep {
          position: absolute;
          z-index: 5;
          top: -25%;
          bottom: -25%;
          left: -70%;
          width: 58%;
          opacity: 0;
          filter: blur(24px);
          transform: skewX(-13deg);
          animation: hero1SmokeSweep 3.2s cubic-bezier(.2,.65,.25,1) .15s both;
          pointer-events: none;
        }
        .hero1-smoke-core,
        .hero1-smoke-trail,
        .hero1-smoke-highlight {
          position: absolute;
          inset: 0;
          border-radius: 45%;
        }
        .hero1-smoke-core {
          background: radial-gradient(ellipse at 50% 50%, rgba(210,245,255,.34), rgba(56,189,248,.2) 28%, rgba(14,116,190,.1) 52%, transparent 73%);
        }
        .hero1-smoke-trail {
          transform: scaleX(1.7);
          background: radial-gradient(ellipse, rgba(38,171,226,.2), rgba(56,189,248,.08) 48%, transparent 72%);
          filter: blur(30px);
        }
        .hero1-smoke-highlight {
          transform: translateX(15%) scaleX(.45);
          background: radial-gradient(ellipse, rgba(255,255,255,.22), transparent 68%);
          filter: blur(14px);
        }
        .hero1-reveal {
          opacity: 0;
          clip-path: inset(0 100% 0 0);
          animation: hero1ContentReveal 1.15s cubic-bezier(.16,1,.3,1) 1.15s forwards;
        }
        .hero1-reveal-image {
          animation-delay: 1.45s;
        }
        .hero1-actions {
          animation: hero1ActionsMove 1s ease 3.3s forwards;
        }
        .hero1-button {
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(14px);
        }
        .hero1-button-primary {
          background: linear-gradient(110deg, #38bdf8, #26abe2 55%, #7dd3fc);
          background-size: 180% 100%;
          animation: hero1ButtonGlow 4s ease-in-out infinite;
        }
        .hero1-button-secondary {
          border: 1px solid rgba(125,211,252,.55);
          background: rgba(5,17,65,.58);
        }
        @keyframes hero1SmokeSweep {
          0% { left: -70%; opacity: 0; }
          12% { opacity: .95; }
          72% { opacity: .72; }
          100% { left: 125%; opacity: 0; }
        }
        @keyframes hero1ContentReveal {
          0% { opacity: 0; clip-path: inset(0 100% 0 0); }
          100% { opacity: 1; clip-path: inset(0 0 0 0); }
        }
        @keyframes hero1ActionsMove {
          to { bottom: 2.5rem; }
        }
        @keyframes hero1ButtonGlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes hero1FloatA {
          from { transform: translate3d(-4%, 2%, 0) scale(.94); }
          to { transform: translate3d(8%, 10%, 0) scale(1.12); }
        }
        @keyframes hero1FloatB {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(12%, -9%, 0) scale(1.16); }
        }
        @media (max-width: 1023px) {
          .hero1-actions { position: relative; bottom: auto; grid-row: 3; margin-top: 1rem; }
          .hero1-reveal-image { margin-bottom: -1rem; }
          .hero1-reveal { clip-path: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero1-orb, .hero1-smoke-sweep, .hero1-reveal, .hero1-actions, .hero1-button-primary {
            animation: none !important;
          }
          .hero1-reveal { opacity: 1; clip-path: none; }
          .hero1-smoke-sweep { display: none; }
        }
      `}</style>
    </section>
  );
}
