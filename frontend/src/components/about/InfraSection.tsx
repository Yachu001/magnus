"use client";

import { useEffect, useRef, useState } from "react";

interface InfraItem {
  title: string;
  src: string;
  fallback: string;
}

const REAL_IMAGES = [
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1280&q=80",
];

const TITLES = [
  "Smart Classroom",
  "Mobile Repair Lab",
  "Laptop Repair Lab",
  "Chip-Level Workstation",
  "BGA Rework Station",
  "Tools & Equipment",
  "Library",
  "Reception",
];

function makeFallbackSvg(title: string, index: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#010536"/>
        <stop offset="55%" stop-color="#0e1846"/>
        <stop offset="100%" stop-color="#16688a"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="800" fill="url(#bg)"/>
    <text x="120" y="390" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="64" font-weight="700">${title}</text>
    <text x="120" y="455" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="28">Space 0${index + 1}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ITEMS: InfraItem[] = TITLES.map((title, i) => ({
  title,
  src: REAL_IMAGES[i % REAL_IMAGES.length],
  fallback: makeFallbackSvg(title, i),
}));

const DURATION = 4500;

export default function InfraSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const running = inView && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % ITEMS.length),
      DURATION
    );
    return () => clearTimeout(timer);
  }, [active, running]);

  const getSrc = (index: number) =>
    failed[index] ? ITEMS[index].fallback : ITEMS[index].src;

  const markFallback = (index: number) => {
    setFailed((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
  };

  const current = ITEMS[active];

  return (
    <section
      ref={ref}
      id="infrastructure"
      className="inf"
      aria-labelledby="inf-title"
    >
      <header>
        <span className="inf-eyebrow">Campus Tour</span>
        <h2 id="inf-title">Our Infrastructure</h2>
        <p>Take a look inside the spaces where our students train.</p>
      </header>

      <div
        className="inf-stage"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
        onBlur={() => setPaused(false)}
      >
        <figure className="inf-laptop">
          <div className="inf-lid">
            <span className="inf-camera" />
            <div className="inf-screen">
              {ITEMS.map((item, i) => (
                <div
                  key={item.title}
                  aria-hidden={i !== active}
                  className={`inf-slide ${i === active ? "on" : ""}`}
                >
                  <img
                    src={getSrc(i)}
                    alt={item.title}
                    loading="eager"
                    onError={() => markFallback(i)}
                  />
                </div>
              ))}
              <div className="inf-meta">
                <figcaption key={active}>{current.title}</figcaption>
                <span className="inf-counter">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(ITEMS.length).padStart(2, "0")}
                </span>
              </div>
              {running && <i key={`p${active}`} className="inf-progress" />}
            </div>
          </div>
          <div className="inf-base" />
        </figure>

        <div className="inf-phone">
          {["silent", "up", "down", "power"].map((key) => (
            <span key={key} aria-hidden="true" className={`inf-key ${key}`} />
          ))}
          <div className="inf-display">
            <div className="inf-status" aria-hidden="true">
              <span>9:41</span>
              <span className="inf-island">
                <i />
              </span>
              <span className="inf-battery" />
            </div>
            <div className="inf-grid">
              {ITEMS.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  className="inf-tile"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <img
                    src={getSrc(i)}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    onError={() => markFallback(i)}
                  />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
            <span className="inf-homebar" />
          </div>
        </div>
      </div>

      <style>{`
        .inf {
          padding: 84px 20px;
          background:
            radial-gradient(circle at 22% 38%, rgba(38, 171, 226, 0.2), transparent 52%),
            radial-gradient(circle at 82% 72%, rgba(22, 104, 138, 0.22), transparent 55%),
            #010536;
          color: #fff;
          font-family: var(--font-satoshi), sans-serif;
        }
        .inf header {
          text-align: center;
          margin-bottom: 48px;
        }
        .inf-eyebrow {
          display: inline-block;
          margin-bottom: 10px;
          padding: 5px 14px;
          border-radius: 999px;
          border: 1px solid rgba(38, 171, 226, 0.35);
          background: rgba(38, 171, 226, 0.12);
          color: #7dd3fc;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .inf h2 {
          margin: 0;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.1;
        }
        .inf header p {
          margin: 10px auto 0;
          max-width: 48ch;
          color: rgba(255, 255, 255, 0.74);
        }
        .inf-stage {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.85fr 1fr;
          gap: 44px;
          align-items: center;
        }

        /* Laptop */
        .inf-laptop {
          margin: 0;
        }
        .inf-lid {
          position: relative;
          width: 92%;
          margin: 0 auto;
          padding: 3% 2% 2.5%;
          background: linear-gradient(180deg, #10172b, #05060a);
          border: 2px solid rgba(148, 163, 184, 0.45);
          border-radius: 20px 20px 6px 6px;
          box-shadow:
            0 32px 68px rgba(0, 0, 0, 0.5),
            0 0 0 1px rgba(38, 171, 226, 0.14);
        }
        .inf-camera {
          position: absolute;
          top: 1.5%;
          left: 50%;
          width: 7px;
          height: 7px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #26abe2;
          box-shadow: 0 0 0 2px #14161f;
        }
        .inf-screen {
          position: relative;
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          background: #0e1846;
        }
        .inf-screen::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(120deg, rgba(255, 255, 255, 0.12), transparent 44%);
        }
        .inf-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(1.06);
          transition: opacity 0.8s ease, transform 5s ease-out;
        }
        .inf-slide.on {
          opacity: 1;
          transform: scale(1);
        }
        .inf-slide img,
        .inf-tile img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .inf-meta {
          position: absolute;
          left: 16px;
          right: 16px;
          bottom: 16px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .inf-screen figcaption {
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(1, 5, 54, 0.82);
          backdrop-filter: blur(8px);
          font-size: clamp(12px, 1.35vw, 15px);
          font-weight: 600;
          animation: infUp 0.55s ease both;
        }
        .inf-counter {
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(1, 5, 54, 0.72);
          border: 1px solid rgba(38, 171, 226, 0.35);
          color: #7dd3fc;
          font-size: 12px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }
        .inf-progress {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: 3;
          height: 3px;
          width: 100%;
          background: #26abe2;
          transform-origin: left;
          animation: infFill ${DURATION}ms linear forwards;
        }
        .inf-base {
          position: relative;
          height: 16px;
          border-radius: 2px 2px 14px 14px;
          background: linear-gradient(#e2e8f0, #8a90a3 55%, #3c4153);
          box-shadow: 0 20px 36px rgba(0, 0, 0, 0.45);
        }
        .inf-base::after {
          content: "";
          position: absolute;
          top: 0;
          left: 42%;
          width: 16%;
          height: 6px;
          border-radius: 0 0 10px 10px;
          background: #6b7184;
        }

        /* Phone: straight-on initially */
        .inf-phone {
          position: relative;
          width: 100%;
          max-width: 296px;
          margin: 0 auto;
          padding: 4px;
          border-radius: 48px;
          background: linear-gradient(
            135deg,
            #e8ebf2,
            #6d7283 18%,
            #2b2e3a 50%,
            #8b90a2 82%,
            #d5d9e4
          );
          box-shadow:
            0 28px 60px rgba(0, 0, 0, 0.52),
            0 0 44px rgba(38, 171, 226, 0.16);
          transform: perspective(1100px) rotateY(0deg) rotateX(0deg);
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
            box-shadow 0.4s ease;
          text-align: center;
        }
        .inf-phone:hover,
        .inf-phone:focus-within {
          transform: perspective(1100px) rotateY(-3deg) rotateX(1deg) translateY(-4px);
          box-shadow:
            0 34px 68px rgba(0, 0, 0, 0.58),
            0 0 54px rgba(38, 171, 226, 0.24);
        }
        .inf-display {
          position: relative;
          padding: 10px 9px 8px;
          background: #05060a;
          border: 2px solid #000;
          border-radius: 44px;
          overflow: hidden;
        }
        .inf-display::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0.14),
            rgba(255, 255, 255, 0.03) 30%,
            transparent 30.5%
          );
        }
        .inf-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 12px;
          font-size: 12px;
          font-weight: 700;
        }
        .inf-island {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: 40%;
          height: 24px;
          padding-right: 7px;
          border-radius: 99px;
          background: #000;
          box-shadow: 0 0 0 1px #1c1f2b;
        }
        .inf-island i {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 35%,
            #7aa7ff,
            #14245a 35%,
            #03040a 70%
          );
          box-shadow: 0 0 0 2px #11131c;
        }
        .inf-battery {
          width: 22px;
          height: 11px;
          border-radius: 3px;
          border: 1px solid rgba(255, 255, 255, 0.6);
          background: linear-gradient(90deg, #fff 75%, transparent 75%) content-box;
          padding: 1px;
        }
        .inf-homebar {
          display: block;
          width: 36%;
          height: 4px;
          margin: 2px auto 0;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.72);
        }
        .inf-key {
          position: absolute;
          width: 4px;
          background: linear-gradient(90deg, #cfd3df, #4a4e5e);
          border-radius: 3px;
        }
        .inf-key.silent {
          left: -4px;
          top: 17%;
          height: 26px;
        }
        .inf-key.up {
          left: -4px;
          top: 26%;
          height: 48px;
        }
        .inf-key.down {
          left: -4px;
          top: 37%;
          height: 48px;
        }
        .inf-key.power {
          right: -4px;
          top: 29%;
          height: 72px;
        }
        .inf-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          padding: 12px 0;
        }
        .inf-tile {
          position: relative;
          aspect-ratio: 5 / 4;
          border: 2px solid transparent;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          opacity: 0.72;
          padding: 0;
          background: #0e1846;
          transition: opacity 0.25s, transform 0.25s, border-color 0.25s,
            box-shadow 0.25s;
        }
        .inf-tile:hover {
          opacity: 1;
          transform: translateY(-2px);
        }
        .inf-tile:active {
          transform: scale(0.96);
        }
        .inf-tile[aria-pressed="true"] {
          opacity: 1;
          border-color: #26abe2;
          box-shadow: 0 0 16px rgba(38, 171, 226, 0.55);
        }
        .inf-tile:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 2px;
        }
        .inf-tile span {
          position: absolute;
          inset: auto 0 0;
          z-index: 2;
          padding: 16px 5px 5px;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.88));
          color: #fff;
          font-size: 10px;
          font-weight: 600;
          line-height: 1.2;
        }

        @keyframes infUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
        }
        @keyframes infFill {
          from {
            transform: scaleX(0);
          }
        }

        @media (max-width: 860px) {
          .inf {
            padding: 60px 14px;
          }
          .inf-stage {
            grid-template-columns: 1fr;
          }
          .inf-lid {
            width: 96%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .inf * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}