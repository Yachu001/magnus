"use client";

import { useEffect, useRef, useState } from "react";

// PLACEHOLDER figures: replace every value with verified numbers
const CORE = { value: 15, suffix: "+", label: "Years of Legacy" };

const STATS = [
  { value: 10000, suffix: "+", label: "Students Trained" },
  { value: 12, suffix: "", label: "Branches" },
  { value: 50, suffix: "+", label: "Expert Faculty" },
  { value: 1, prefix: "#", suffix: "", label: "Ranking (add category and source)" },
  { value: 95, suffix: "%", label: "Placement Rate" },
  { value: 500, suffix: "+", label: "Hiring Partners" },
];

const AWARDS = [
  "Award or accreditation 1",
  "Award or accreditation 2",
  "Award or accreditation 3",
];

// Hardware style for each stat, in the same order as STATS
const PARTS = ["ram", "sim", "battery", "cpu", "ssd", "camera"] as const;

const fmt = (n: number) => n.toLocaleString("en-IN");

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null);
  // 1 by default so verified/fallback figures are present in SSR HTML
  const [progress, setProgress] = useState(1);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    setProgress(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / 1800, 0), 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setProgress(eased);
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

  const count = (n: number) =>
    fmt(Math.max(Math.round(n * progress), n === 1 ? 1 : 0));

  return (
    <section
      ref={ref}
      id="achievements"
      className="ach"
      aria-labelledby="ach-title"
    >
      <header className="ach-header">
        <span className="ach-eyebrow">Hardware &amp; Legacy</span>
        <h2 id="ach-title">Our Achievements</h2>
        <p>The numbers behind the Magnus legacy.</p>
      </header>

      <div className="ach-board">
        {/* Ambient SVG lightning arcs around the central IC */}
        <svg
          className="ach-bolts"
          viewBox="0 0 1040 384"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="boltGlowLight" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            className="bolt b1"
            filter="url(#boltGlowLight)"
            d="M312 62L346 78L338 102L376 124L364 148L394 164"
          />
          <path
            className="bolt b2"
            filter="url(#boltGlowLight)"
            d="M728 66L694 84L704 110L664 132L676 158L646 174"
          />
          <path
            className="bolt b3"
            filter="url(#boltGlowLight)"
            d="M320 322L354 300L346 276L386 254L374 232L398 218"
          />
          <path
            className="bolt b4"
            filter="url(#boltGlowLight)"
            d="M720 318L686 296L696 272L656 250L668 228L642 214"
          />
        </svg>

        <div className="ach-chip" data-core>
          <span className="chip-pin-label" aria-hidden="true">
            IC-01 // MAGNUS SOC
          </span>
          <strong>
            {count(CORE.value)}
            {CORE.suffix}
          </strong>
          <span>{CORE.label}</span>
          <i className="chip-vias" aria-hidden="true" />
        </div>

        {STATS.map((stat, i) => {
          const isLeft = i < 3;
          const isHighlighted = activeIdx === i;
          return (
            <div
              key={stat.label}
              className={`ach-node ${PARTS[i]} ${isLeft ? "left" : "right"} r${
                (i % 3) + 1
              } ${isHighlighted ? "is-active" : ""}`}
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              <svg
                className="track"
                viewBox="0 0 300 112"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {["copper", "current", "arc"].map((layer) => (
                  <path
                    key={layer}
                    className={layer}
                    pathLength={100}
                    d={
                      isLeft
                        ? "M300 56H286V101H214V84"
                        : "M0 56H10V101H254V88"
                    }
                  />
                ))}
              </svg>

              <i className="art" aria-hidden="true">
                <b />
                <b />
                <b />
              </i>

              <strong>
                {stat.prefix}
                {count(stat.value)}
                {stat.suffix}
              </strong>
              <span>{stat.label}</span>
            </div>
          );
        })}
      </div>

      <ul className="ach-awards">
        {AWARDS.map((award) => (
          <li key={award}>{award}</li>
        ))}
      </ul>

      <style>{`
        .ach {
          --electric: #26abe2;
          --copper: #b97a35;
          position: relative;
          isolation: isolate;
          box-sizing: border-box;
          min-height: 100svh;
          height: 100svh;
          padding: clamp(24px, 3.6vh, 46px) 24px clamp(20px, 2.8vh, 34px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          color: #071b49;
          text-align: center;
          font-family: var(--font-satoshi), sans-serif;
          background:
            radial-gradient(ellipse at 50% 46%, rgba(38, 171, 226, 0.14), transparent 56%),
            radial-gradient(ellipse at 14% 12%, rgba(14, 24, 70, 0.06), transparent 42%),
            linear-gradient(180deg, #f8fcff 0%, #f1f7fb 55%, #eaf3f9 100%);
        }
        .ach::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0.55;
          background-image:
            linear-gradient(rgba(14, 24, 70, 0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 24, 70, 0.055) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent);
        }
        .ach::after {
          content: "";
          position: absolute;
          inset: 14px;
          border: 1px solid rgba(14, 24, 70, 0.08);
          border-radius: 24px;
          pointer-events: none;
        }
        .ach h2, .ach strong { font-family: var(--font-clash), sans-serif; }
        .ach-header { position: relative; z-index: 4; flex: 0 0 auto; }
        .ach-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          padding: 5px 14px;
          border: 1px solid rgba(38, 171, 226, 0.35);
          border-radius: 999px;
          background: rgba(38, 171, 226, 0.1);
          color: #0e1846;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .ach-eyebrow::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--electric);
          box-shadow: 0 0 8px rgba(38, 171, 226, 0.75);
        }
        .ach h2 {
          margin: 0;
          color: #0e1846;
          font-size: clamp(28px, 3.4vw, 44px);
          line-height: 1.06;
          letter-spacing: -0.025em;
        }
        .ach h2::after {
          content: "";
          display: block;
          width: 58px;
          height: 3px;
          margin: 8px auto 0;
          border-radius: 2px;
          background: #26abe2;
        }
        .ach-header p {
          margin: 8px 0 clamp(18px, 2.6vh, 28px);
          color: #475569;
          font-size: 13.5px;
          letter-spacing: 0.015em;
        }

        .ach-board {
          position: relative;
          width: min(1120px, 100%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px minmax(0, 1fr);
          grid-template-rows: repeat(3, minmax(84px, 1fr));
          gap: clamp(12px, 1.8vh, 18px) clamp(44px, 6vw, 82px);
          flex: 0 1 396px;
          min-height: 332px;
          max-height: 396px;
        }
        .ach-bolts {
          position: absolute;
          inset: -18px 0;
          width: 100%;
          height: calc(100% + 36px);
          pointer-events: none;
          z-index: 3;
          overflow: visible;
        }
        .bolt {
          stroke: #0284c7;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 28 180;
          opacity: 0;
          filter: drop-shadow(0 0 6px rgba(38, 171, 226, 0.7));
          animation: boltStrike 5.6s ease-in-out infinite;
        }
        .b2 { animation-delay: 1.4s; }
        .b3 { animation-delay: 2.8s; }
        .b4 { animation-delay: 4.2s; }

        .ach-chip {
          grid-column: 2;
          grid-row: 1 / 4;
          place-self: center;
          position: relative;
          z-index: 2;
          width: 238px;
          height: min(292px, 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          background:
            linear-gradient(145deg, rgba(38, 171, 226, 0.2), transparent 44%),
            linear-gradient(160deg, #0e1846, #010536);
          border: 1.5px solid #26abe2;
          color: #f5fbff;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 20px 44px rgba(14, 24, 70, 0.22);
          animation: chipPulse 5s ease-in-out infinite;
        }
        .chip-pin-label {
          position: absolute;
          top: 17px;
          color: #7dd3fc;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.19em;
        }
        .chip-vias {
          position: absolute;
          inset: 10px;
          border-radius: 16px;
          border: 1px solid rgba(125, 211, 252, 0.22);
          background: repeating-linear-gradient(
            90deg,
            transparent 0 17px,
            rgba(38, 171, 226, 0.12) 17px 18px
          );
          pointer-events: none;
        }
        .ach-chip::before, .ach-chip::after {
          content: "";
          position: absolute;
          top: 30px;
          bottom: 30px;
          width: 9px;
          background: repeating-linear-gradient(#c68b3b 0 4px, #eab308 4px 6px, transparent 6px 15px);
          border-radius: 2px;
        }
        .ach-chip::before { left: -10px; }
        .ach-chip::after { right: -10px; }
        .ach-chip strong {
          font-size: clamp(58px, 6vw, 76px);
          line-height: 1;
          color: #ffffff;
          text-shadow: 0 0 24px rgba(38, 171, 226, 0.35);
          font-variant-numeric: tabular-nums;
        }
        .ach-chip span:not(.chip-pin-label) {
          margin-top: 10px;
          color: #7dd3fc;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ach-node {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
          padding: 12px 86px 12px 20px;
          text-align: left;
          color: #eff8ff;
          background: linear-gradient(125deg, rgba(22, 42, 59, 0.96), rgba(9, 22, 36, 0.97));
          border: 1.5px solid #bae6fd;
          border-radius: 14px;
          box-shadow: 0 10px 24px rgba(14, 24, 70, 0.09);
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .ach-node:hover, .ach-node.is-active {
          transform: translateY(-3px);
          border-color: #26abe2;
          box-shadow: 0 14px 30px rgba(38, 171, 226, 0.22);
        }
        .ach-node strong {
          color: #ffffff;
          font-size: clamp(25px, 2.8vw, 32px);
          line-height: 1.08;
          font-variant-numeric: tabular-nums;
        }
        .ach-node span {
          margin-top: 5px;
          color: #cbd5e1;
          font-size: 12px;
          line-height: 1.3;
        }
        .ach-node.left { grid-column: 1; }
        .ach-node.right { grid-column: 3; }
        .r1 { grid-row: 1; } .r2 { grid-row: 2; } .r3 { grid-row: 3; }

        .art {
          position: absolute;
          right: 15px;
          top: 50%;
          translate: 0 -50%;
          width: 60px;
          height: 60px;
          filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.28));
          transition: transform 0.3s ease, filter 0.3s ease;
        }
        .ach-node:hover .art {
          transform: scale(1.07);
          filter: drop-shadow(0 0 9px rgba(38, 171, 226, 0.45));
        }
        .art b { position: absolute; display: block; }
        .ach .ram { background: linear-gradient(135deg, #176346, #082f24); border-color: #287b5b; border-radius: 7px; }
        .ram::before { content: ""; position: absolute; left: 12px; right: 12px; bottom: 2px; height: 7px; background: repeating-linear-gradient(90deg, #e2b85e 0 4px, transparent 4px 7px); }
        .ram .art b { left: 7px; width: 46px; height: 15px; border-radius: 2px; background: linear-gradient(#343c46, #10151c); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2); }
        .ram .art b:nth-child(1) { top: 1px; } .ram .art b:nth-child(2) { top: 22px; } .ram .art b:nth-child(3) { top: 43px; }
        .ach .sim { background: linear-gradient(135deg, #ffffff, #cbd5e1); border-color: #94a3b8; color: #0e1846; border-radius: 11px 25px 11px 11px; }
        .ach .sim strong { color: #0e1846; }
        .ach .sim span { color: #334155; }
        .sim .art b:first-child { inset: 7px 5px; border-radius: 8px; border: 1px solid #a27b2b; background: linear-gradient(#b88c37 0 0) 50% 0 / 1px 100% no-repeat, repeating-linear-gradient(transparent 0 14px, #9a742c 14px 15px), linear-gradient(135deg, #ffe9a3, #bd8f32); }
        .ach .battery { background: linear-gradient(145deg, #303c48, #111b25); border-color: #586a78; }
        .battery .art { height: 32px; border: 2px solid #b9cbd5; border-radius: 5px; width: 56px; right: 17px; }
        .battery .art::after { content: ""; position: absolute; right: -7px; top: 7px; width: 4px; height: 13px; background: #b9cbd5; border-radius: 0 2px 2px 0; }
        .battery .art b { top: 4px; bottom: 4px; width: 13px; border-radius: 2px; background: linear-gradient(90deg, #2dba83, #79f0b6); box-shadow: 0 0 8px rgba(74, 222, 128, 0.3); }
        .battery .art b:nth-child(1) { left: 4px; } .battery .art b:nth-child(2) { left: 20px; } .battery .art b:nth-child(3) { left: 36px; }
        .ach .cpu { background: linear-gradient(145deg, #343c47, #111720); border-color: #687887; border-radius: 8px; }
        .cpu::before { content: ""; position: absolute; inset: -6px 14px; background: repeating-linear-gradient(90deg, #d7b66b 0 4px, transparent 4px 11px); -webkit-mask: linear-gradient(#000 0 0) top / 100% 5px no-repeat, linear-gradient(#000 0 0) bottom / 100% 5px no-repeat; mask: linear-gradient(#000 0 0) top / 100% 5px no-repeat, linear-gradient(#000 0 0) bottom / 100% 5px no-repeat; }
        .cpu .art b:first-child { inset: 4px; border-radius: 5px; background: linear-gradient(135deg, #f0f4f7, #8495a4 48%, #dce5eb); box-shadow: 0 0 0 3px #414d59, inset 0 0 0 1px #fff; }
        .ach .ssd { background: linear-gradient(135deg, #163c67, #0a1c32); border-color: #32648e; border-radius: 5px; }
        .ssd::before { content: ""; position: absolute; left: -1px; top: 20px; bottom: 20px; width: 6px; background: repeating-linear-gradient(#e2b85e 0 3px, transparent 3px 6px); }
        .ssd .art b { width: 25px; height: 25px; border-radius: 3px; background: linear-gradient(145deg, #3b4650, #101820); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15); }
        .ssd .art b:nth-child(1) { left: 1px; top: 2px; } .ssd .art b:nth-child(2) { left: 32px; top: 2px; } .ssd .art b:nth-child(3) { left: 16px; top: 33px; }
        .ach .camera { background: linear-gradient(135deg, #303c49, #111820); border-color: #647887; border-radius: 8px; }
        .camera .art b:nth-child(1) { left: 0; top: 4px; width: 44px; height: 44px; border-radius: 7px; border: 1px solid #c6d5df; background: radial-gradient(circle, #a9d7ff 0 2px, #254b72 6px, #050b12 11px, #586b7b 12px 15px, transparent 16px), linear-gradient(145deg, #c7d1da, #586b7b); }
        .camera .art b:nth-child(2) { left: 16px; top: 49px; width: 32px; height: 8px; background: repeating-linear-gradient(90deg, #b97935 0 4px, #e0b05c 4px 6px); }
        .camera .art b:nth-child(3) { left: 48px; top: 42px; width: 11px; height: 17px; border-radius: 2px; background: repeating-linear-gradient(#e2b85e 0 2px, #1b2630 2px 4px); }

        .ach-node::after {
          content: "";
          position: absolute;
          top: 50%;
          width: clamp(42px, 5.8vw, 78px);
          height: 2px;
          background: linear-gradient(90deg, rgba(185, 122, 53, 0.25), rgba(38, 171, 226, 0.9), rgba(38, 171, 226, 0.15));
          box-shadow: 0 0 8px rgba(38, 171, 226, 0.35);
        }
        .ach-node.left::after { left: 100%; }
        .ach-node.right::after { right: 100%; transform: scaleX(-1); }
        .track { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        .track path { fill: none; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
        .copper { stroke: rgba(185, 122, 53, 0.55); stroke-width: 1.5; }
        .current { stroke: #26abe2; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 18 200; stroke-dashoffset: 18; filter: drop-shadow(0 0 5px rgba(38, 171, 226, 0.65)); animation: achTrack 3.4s linear infinite; }
        .arc { stroke: #0284c7; stroke-width: 1.6; stroke-dasharray: 6 240; opacity: 0; animation: traceArc 5s linear infinite; }

        .ach .ach-awards {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px 28px;
          margin: clamp(18px, 2.7vh, 28px) 0 0;
          padding: 0;
          list-style: none;
        }
        .ach .ach-awards li {
          position: relative;
          width: auto;
          min-width: 196px;
          padding: 9px 18px;
          border: 1px solid #bae6fd;
          border-radius: 9px;
          background: #ffffff;
          color: #0e1846;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.03em;
          box-shadow: 0 6px 16px rgba(14, 24, 70, 0.06);
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .ach .ach-awards li:hover { transform: translateY(-2px); border-color: #26abe2; }
        .ach-awards li::before {
          content: "";
          display: inline-block;
          width: 6px;
          height: 6px;
          margin: 0 9px 1px 0;
          border-radius: 50%;
          background: var(--copper);
          box-shadow: 0 0 6px rgba(185, 122, 53, 0.5);
        }

        @keyframes chipPulse {
          0%, 100% { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 20px 44px rgba(14, 24, 70, 0.22), 0 0 16px rgba(38, 171, 226, 0.16); }
          50% { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 20px 44px rgba(14, 24, 70, 0.24), 0 0 32px rgba(38, 171, 226, 0.34); }
        }
        @keyframes achTrack { 0%, 28% { stroke-dashoffset: 18; } 68%, 100% { stroke-dashoffset: -100; } }
        @keyframes traceArc { 0%, 82% { opacity: 0; stroke-dashoffset: 0; } 86% { opacity: 1; } 95% { opacity: 0.9; stroke-dashoffset: -140; } 100% { opacity: 0; stroke-dashoffset: -180; } }
        @keyframes boltStrike { 0%, 72% { opacity: 0; stroke-dashoffset: 40; } 75% { opacity: 1; stroke-dashoffset: 0; } 78% { opacity: 0.15; } 81% { opacity: 0.9; } 88%, 100% { opacity: 0; } }

        @media (max-height: 760px) and (min-width: 901px) {
          .ach { padding-top: 16px; padding-bottom: 14px; }
          .ach-header p { margin-bottom: 14px; }
          .ach-board { flex-basis: 330px; min-height: 300px; max-height: 330px; grid-template-rows: repeat(3, minmax(78px, 1fr)); }
          .ach-chip { height: 250px; width: 220px; }
          .ach .ach-awards { margin-top: 14px; }
        }
        @media (max-width: 900px) {
          .ach { height: auto; min-height: 100svh; padding: 48px 20px 36px; }
          .ach-bolts { display: none; }
          .ach-board { grid-template-columns: 1fr 1fr; grid-template-rows: auto; gap: 13px; min-height: 0; max-height: none; flex: initial; }
          .ach-chip { grid-column: 1 / -1; grid-row: auto; margin: 0 auto 8px; width: 220px; height: 220px; }
          .ach .ach-node.left, .ach .ach-node.right { grid-column: auto; grid-row: auto; min-height: 104px; padding: 12px 78px 12px 14px; }
          .ach-node::after { display: none; }
          .ach-node strong { font-size: 27px; }
          .ach .ach-awards { margin-top: 22px; }
        }
        @media (max-width: 560px) {
          .ach { padding: 42px 16px 30px; }
          .ach::after { inset: 7px; border-radius: 16px; }
          .ach-board { grid-template-columns: 1fr; }
          .ach-chip { height: 190px; width: 190px; }
          .ach .ach-node.left, .ach .ach-node.right { min-height: 90px; }
          .ach .ach-awards { flex-direction: column; gap: 9px; }
          .ach .ach-awards li { width: min(280px, 100%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ach *, .ach *::before, .ach *::after { animation: none !important; transition: none !important; }
        }
      `}</style>
    </section>
  );
}