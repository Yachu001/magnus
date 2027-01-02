"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Cpu, Layers, Briefcase } from "lucide-react";

type AboutHeroProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  points?: string[];
  enrollHref?: string;
  coursesHref?: string;
};

const LOOP_MS = 4200;

const vars = (v: Record<string, string | number>) => v as CSSProperties;

type PartProps = {
  id: string;
  home: [left: number, top: number, width: number, height: number];
  z: number;
  lift: number;
  drift?: [x: number, y: number];
  tilt?: [rx: number, ry: number, rz: number];
  order: number;
  children: ReactNode;
};

function Part({
  id,
  home,
  z,
  lift,
  drift = [0, 0],
  tilt = [0, 0, 0],
  order,
  children,
}: PartProps) {
  const [left, top, width, height] = home;
  return (
    <div
      className={`ah-part ah-part-${id}`}
      style={vars({
        left: `${left}%`,
        top: `${(top / 205) * 100}%`,
        width: `${width}%`,
        height: `${(height / 205) * 100}%`,
        "--z": `${z}px`,
        "--lift": lift,
        "--dx": drift[0],
        "--dy": drift[1],
        "--rx": `${tilt[0]}deg`,
        "--ry": `${tilt[1]}deg`,
        "--rz": `${tilt[2]}deg`,
        "--o": order,
      })}
    >
      <div className="ah-body">
        <svg viewBox={`0 0 ${width} ${height}`}>{children}</svg>
      </div>
    </div>
  );
}

function Defs() {
  const grad = (id: string, stops: string[], x2 = "1", y2 = "1") => (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map((color, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  );
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {grad("ip-titanium", ["#6e4b59", "#3b232d", "#5c3b48", "#25141b"])}
        {grad("ip-back-glass", ["#5b3443", "#3d1e2b", "#4e2937", "#2c141e"])}
        {grad("ip-graphite", ["#b8c0cc", "#646d7a", "#949daa", "#3b424d"])}
        {grad("ip-copper", ["#f0b48c", "#a35b32", "#d98d5c", "#733b1d"])}
        {grad("ip-steel", ["#e2e8f0", "#64748b", "#cbd5e1"], "1", "0")}
        {grad("ip-black", ["#2e333b", "#101217", "#1e2229"])}
        {grad("ip-pcb", ["#191c22", "#0b0d11", "#15181e"])}
        {grad("ip-gold", ["#fde68a", "#b45309", "#facc15"])}
        {grad("ip-oled", ["#281320", "#09070d", "#180c17", "#06050a"])}
        <radialGradient id="ip-lens" cx=".36" cy=".32" r=".72">
          <stop offset="0" stopColor="#a5d8ff" />
          <stop offset=".22" stopColor="#1e3a8a" />
          <stop offset=".6" stopColor="#050814" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <radialGradient id="ip-screw" cx=".32" cy=".28" r=".75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#cbd5e1" />
          <stop offset=".85" stopColor="#475569" />
          <stop offset="1" stopColor="#1e293b" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const Lens = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle cx={x} cy={y} r={r + 0.7} fill="#14090e" opacity=".45" />
    <circle cx={x} cy={y} r={r} fill="url(#ip-titanium)" stroke="#8c6474" strokeWidth=".4" />
    <circle cx={x} cy={y} r={r * 0.8} fill="#080a0f" />
    <circle cx={x} cy={y} r={r * 0.58} fill="url(#ip-lens)" stroke="#475569" strokeWidth=".4" />
    <circle cx={x - r * 0.22} cy={y - r * 0.22} r={r * 0.12} fill="#fff" opacity=".88" />
  </g>
);

const Screw = ({ x, y, r = 1.35 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x + r * 0.16} cy={y + r * 0.22} r={r * 1.05} fill="#0f172a" opacity=".35" />
    <circle cx={x} cy={y} r={r} fill="url(#ip-screw)" stroke="#334155" strokeWidth=".26" />
    <circle cx={x} cy={y} r={r * 0.65} fill="#1e293b" />
    <path
      d={`M${x - r * 0.44} ${y}h${r * 0.88}M${x} ${y - r * 0.44}v${r * 0.88}`}
      stroke="#e2e8f0"
      strokeWidth={Math.max(0.24, r * 0.2)}
      strokeLinecap="round"
    />
  </g>
);

const Chip = ({
  x,
  y,
  w,
  h,
  tone = "black",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: "black" | "steel";
}) => (
  <g>
    <rect x={x - 0.5} y={y - 0.5} width={w + 1} height={h + 1} rx="1" fill="#475569" />
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx=".6"
      fill={tone === "steel" ? "url(#ip-steel)" : "url(#ip-black)"}
    />
    <circle cx={x + 1.5} cy={y + 1.5} r=".55" fill="#94a3b8" />
  </g>
);

const SmdGrid = ({
  x,
  y,
  cols,
  rows,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
}) => (
  <g>
    {Array.from({ length: cols * rows }, (_, i) => (
      <rect
        key={i}
        x={x + (i % cols) * 2.1}
        y={y + Math.floor(i / cols) * 2.2}
        width="1.35"
        height="1.45"
        rx=".2"
        fill={i % 3 === 0 ? "#d4a853" : i % 3 === 1 ? "#94a3b8" : "#64748b"}
      />
    ))}
  </g>
);

const AIR_STREAMS = [
  { left: "26%", delay: "0s", dur: "2.4s", height: "42%" },
  { left: "38%", delay: "0.6s", dur: "2.8s", height: "54%" },
  { left: "50%", delay: "0.2s", dur: "2.2s", height: "60%" },
  { left: "62%", delay: "0.9s", dur: "2.6s", height: "50%" },
  { left: "74%", delay: "0.4s", dur: "2.5s", height: "44%" },
];

const POINT_ICONS = [Layers, Cpu, Briefcase];

function IPhoneParts() {
  return (
    <>
      <Part id="back" home={[0, 0, 100, 205]} z={-10} lift={0.02} order={0}>
        <rect x="1" y="1" width="98" height="203" rx="16" fill="url(#ip-back-glass)" stroke="#7d5665" strokeWidth="1.2" />
        <rect x="6" y="7" width="48" height="50" rx="13" fill="#4a2634" stroke="#7d5665" strokeWidth=".9" />
        <Lens x={20} y={20} r={10} />
        <Lens x={20} y={44} r={10} />
        <Lens x={41} y={32} r={10} />
        <circle cx="42" cy="14" r="3.2" fill="#fef3c7" stroke="#7d5665" strokeWidth=".6" />
        <circle cx="42" cy="50" r="3.2" fill="#0f172a" stroke="#7d5665" strokeWidth=".6" />
      </Part>

      <Part id="magsafe" home={[6, 10, 88, 185]} z={-7} lift={0.22} tilt={[0.8, -0.8, 0]} order={1}>
        <path
          d="M12 4H76Q84 4 84 12V173Q84 181 76 181H12Q4 181 4 173V12Q4 4 12 4Z"
          fill="url(#ip-graphite)"
          stroke="#475569"
          strokeWidth=".8"
        />
        <circle cx="44" cy="94" r="29" fill="#181c22" />
        <circle cx="44" cy="94" r="26" fill="url(#ip-copper)" />
        {[24, 22, 20, 18, 16, 14].map((r) => (
          <circle key={r} cx="44" cy="94" r={r} fill="none" stroke="#633217" strokeWidth=".55" />
        ))}
        <circle cx="44" cy="94" r="12" fill="#1f242c" />
        <rect x="41" y="124" width="6" height="22" rx="2" fill="url(#ip-copper)" />
      </Part>

      <Part id="frame" home={[0, 0, 100, 205]} z={-4} lift={0.42} tilt={[1, -1, 0]} order={2}>
        <path
          fillRule="evenodd"
          fill="url(#ip-titanium)"
          stroke="#8a6271"
          strokeWidth="1"
          d="M16 1H84Q99 1 99 16V189Q99 204 84 204H16Q1 204 1 189V16Q1 1 16 1Z M16 6.5Q6.5 6.5 6.5 16V189Q6.5 198.5 16 198.5H84Q93.5 198.5 93.5 189V16Q93.5 6.5 84 6.5Z"
        />
        <path d="M0 44h2.5M0 64h2.5M0 84h2.5M97.5 60h2.5" stroke="#a67c8c" strokeWidth="13" />
        <Screw x={10} y={14} r={1.6} />
        <Screw x={90} y={14} r={1.6} />
        <Screw x={10} y={191} r={1.6} />
        <Screw x={90} y={191} r={1.6} />
      </Part>

      <Part id="board" home={[64, 14, 28, 122]} z={-1} lift={0.62} drift={[0.04, -0.02]} tilt={[1.2, -1.8, 0.8]} order={3}>
        <path
          d="M3 1H25Q27 1 27 3V44L23 48V68L27 72V119Q27 121 25 121H9Q7 121 7 119V88L1 81V3Q1 1 3 1Z"
          fill="url(#ip-pcb)"
          stroke="#475569"
          strokeWidth=".8"
        />
        <Chip x={4.5} y={14} w={18} h={18} tone="steel" />
        <Chip x={5} y={38} w={15} h={14} tone="black" />
        <Chip x={10} y={60} w={14} h={16} tone="black" />
        <Chip x={10} y={84} w={13} h={14} tone="steel" />
        <SmdGrid x={4.5} y={4} cols={9} rows={4} />
        <SmdGrid x={10} y={102} cols={6} rows={4} />
        <rect x="10" y="114" width="13" height="4.5" rx="1" fill="url(#ip-gold)" />
      </Part>

      <Part id="battery" home={[9, 52, 52, 114]} z={0} lift={0.78} drift={[-0.04, 0.01]} tilt={[-1, 1.5, -0.8]} order={4}>
        <rect x="1" y="2" width="50" height="110" rx="5" fill="url(#ip-black)" stroke="#475569" strokeWidth=".8" />
        <rect x="34" y="0" width="10" height="4" rx="1" fill="url(#ip-gold)" />
        <g fill="#94a3b8" textAnchor="middle">
          <text x="26" y="38" fontSize="4.6" fontWeight="600">Li-ion Battery</text>
          <text x="26" y="48" fontSize="7.4" fontWeight="700" fill="#cbd5e1">3.88V · 16.7Wh</text>
          <rect x="12" y="56" width="28" height="1.2" rx=".6" fill="#475569" />
          <rect x="15" y="61" width="22" height="1.2" rx=".6" fill="#475569" />
          <rect x="14" y="66" width="24" height="1.2" rx=".6" fill="#475569" />
        </g>
      </Part>

      <Part id="taptic" home={[12, 170, 56, 22]} z={1} lift={0.92} drift={[-0.02, 0.05]} tilt={[-1.5, 1, -1]} order={5}>
        <rect x="1" y="2" width="54" height="18" rx="3" fill="url(#ip-black)" stroke="#64748b" strokeWidth=".8" />
        <rect x="7" y="5" width="42" height="12" rx="1.5" fill="#171a21" stroke="#334155" strokeWidth=".6" />
        <text x="28" y="12.5" textAnchor="middle" fontSize="4.2" fontWeight="700" fill="#94a3b8">TAPTIC ENGINE</text>
        <Screw x={4} y={11} r={1.3} />
        <Screw x={52} y={11} r={1.3} />
      </Part>

      <Part id="copper-shield" home={[12, 18, 76, 168]} z={3} lift={1.08} tilt={[1.2, -1.2, 0.5]} order={6}>
        <path
          d="M14 4H62Q72 4 72 14V154Q72 164 62 164H14Q4 164 4 154V14Q4 4 14 4Z"
          fill="url(#ip-copper)"
          stroke="#7c3a1a"
          strokeWidth=".8"
        />
        <rect x="14" y="24" width="48" height="118" rx="4" fill="#944d28" opacity=".45" />
      </Part>

      <Part id="display-shield" home={[8, 12, 84, 180]} z={5} lift={1.24} tilt={[1.4, -1.4, 0.6]} order={7}>
        <rect x="2" y="2" width="80" height="176" rx="10" fill="url(#ip-black)" stroke="#475569" strokeWidth=".9" />
        <Screw x={8} y={12} r={1.2} />
        <Screw x={76} y={12} r={1.2} />
        <Screw x={8} y={168} r={1.2} />
        <Screw x={76} y={168} r={1.2} />
      </Part>

      <Part id="screen" home={[0, 0, 100, 205]} z={8} lift={1.44} tilt={[1.8, -1.4, 0.5]} order={8}>
        <rect x="1" y="1" width="98" height="203" rx="16" fill="#06070b" stroke="url(#ip-titanium)" strokeWidth="2.2" />
        <rect x="5" y="5" width="90" height="195" rx="12" fill="url(#ip-oled)" />
        <path d="M5 140 Q 48 92 95 55 M5 170 Q 52 125 95 112" fill="none" stroke="#f0b48c" strokeWidth="1.6" opacity=".48" />
        <path d="M5 155 Q 50 108 95 75" fill="none" stroke="#6fd3f7" strokeWidth="1.2" opacity=".4" />
        <rect x="34" y="10" width="32" height="8.5" rx="4.25" fill="#000" />
        <circle cx="59" cy="14.2" r="2" fill="url(#ip-lens)" />
        <g textAnchor="middle" fill="#fff">
          <text x="50" y="102" fontSize="18" fontWeight="700">Magnus</text>
          <text x="50" y="112" fontSize="4.4" letterSpacing=".8" fill="#6fd3f7">INSTITUTE OF TECHNOLOGY</text>
        </g>
        <rect x="33" y="193" width="34" height="2.4" rx="1.2" fill="#fff" opacity=".45" />
      </Part>
    </>
  );
}

export default function AboutHero({
  title = "MAGNUS",
  subtitle = "India’s No.1 Technical Institute",
  description = "Hands-on smartphone and laptop chip-level engineering with real diagnostic labs, micro-soldering practice, and career guidance. Empowering technicians across India.",
  points = ["100% Practical Lab", "Chip-Level Mastery", "Job Placement"],
  enrollHref = "/contact",
  coursesHref = "/courses",
}: AboutHeroProps) {
  const [expanded, setExpanded] = useState(false);
  const [autoLoop, setAutoLoop] = useState(true);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setExpanded(true);
      setTypedCount(title.length);
      return;
    }

    let i = 0;
    const typing = window.setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i >= title.length) window.clearInterval(typing);
    }, 110);

    if (!autoLoop) return () => window.clearInterval(typing);

    const initial = window.setTimeout(() => setExpanded(true), 1200);
    const interval = window.setInterval(() => {
      setExpanded((prev) => !prev);
    }, LOOP_MS);

    return () => {
      window.clearInterval(typing);
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, [autoLoop, title]);

  const visibleChars = title.slice(0, typedCount).split("");

  return (
    <section className="ah" data-expanded={expanded || undefined}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Defs />

      <div className="ah-ambient" aria-hidden="true">
        <span className="ah-aura ah-aura-1" />
        <span className="ah-aura ah-aura-2" />
      </div>

      <div className="ah-inner">
        <div className="ah-content">
          <h1 className="ah-title" aria-label={title}>
            <span className="ah-typed">
              {visibleChars.map((ch, idx) => {
                const isG = ch.toUpperCase() === "G";
                return (
                  <span
                    key={`${ch}-${idx}`}
                    className={isG ? "ah-brand-g" : "ah-brand-letter"}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            <span className="ah-caret" aria-hidden="true" />
          </h1>

          <h2 className="ah-sub ah-rise" style={vars({ "--d": ".45s" })}>
            {subtitle}
          </h2>
          <p className="ah-desc ah-rise" style={vars({ "--d": ".6s" })}>
            {description}
          </p>

          <div className="ah-actions ah-rise" style={vars({ "--d": ".75s" })}>
            <a className="ah-btn ah-btn-main" href={enrollHref}>
              <span>Enroll Now</span>
              <span className="ah-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="ah-btn ah-btn-ghost" href={coursesHref}>
              View Courses
            </a>
          </div>

          <ul className="ah-points ah-rise" style={vars({ "--d": ".9s" })}>
            {points.map((point, idx) => {
              const Icon = POINT_ICONS[idx % POINT_ICONS.length];
              return (
                <li key={point} className="ah-pill" style={vars({ "--pi": idx })}>
                  <span className="ah-pill-ring" aria-hidden="true" />
                  <span className="ah-pill-icon">
                    <Icon size={15} />
                  </span>
                  <span>{point}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="ah-visual">
          <div className="ah-stage" aria-hidden="true">
            <div className="ah-air-cushion" />
            <div className="ah-air-streams">
              {AIR_STREAMS.map((s, i) => (
                <span
                  key={i}
                  style={vars({
                    left: s.left,
                    height: s.height,
                    animationDelay: s.delay,
                    animationDuration: s.dur,
                  })}
                />
              ))}
            </div>
            <div className="ah-floor-shadow" />

            <div className="ah-phone">
              <IPhoneParts />
            </div>
          </div>

          <button
            type="button"
            className="ah-toggle"
            onClick={() => {
              setAutoLoop(false);
              setExpanded((e) => !e);
            }}
          >
            {expanded ? "Assemble iPhone" : "Expand iPhone"}
          </button>
        </div>
      </div>
    </section>
  );
}

const css = `
.ah {
  --cyan: #26abe2;
  --cyan-light: #6fd3f7;
  --ocean: #0077b6;
  --navy: #010536;
  --surface: #0b1338;
  --heading: #ffffff;
  --font-display: var(--font-clash, 'Clash Display', sans-serif);
  --font-body: var(--font-satoshi, 'Satoshi', -apple-system, BlinkMacSystemFont, sans-serif);
  --ease: cubic-bezier(.22, 1, .36, 1);

  container-type: inline-size;
  position: relative;
  overflow: hidden;
  min-height: 100svh;
  display: flex;
  align-items: center;
  color: var(--heading);
  font-family: var(--font-body);
  background:
    radial-gradient(circle at 76% 45%, rgba(38, 171, 226, 0.22), transparent 54%),
    radial-gradient(circle at 15% 15%, rgba(0, 119, 182, 0.24), transparent 48%),
    linear-gradient(180deg, #010536 0%, #060d2e 58%, #010536 100%);
}
.ah *, .ah *::before, .ah *::after { box-sizing: border-box; margin: 0; padding: 0; }

@media (min-width: 1024px) {
  .ah { height: 100svh; }
}

.ah-ambient { position: absolute; inset: 0; pointer-events: none; }
.ah-aura { position: absolute; border-radius: 50%; filter: blur(120px); }
.ah-aura-1 { width: 420px; height: 420px; top: -120px; left: -90px; background: rgba(38, 171, 226, 0.18); }
.ah-aura-2 { width: 480px; height: 480px; right: 6%; bottom: -150px; background: rgba(0, 119, 182, 0.24); }

.ah-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: clamp(36px, 4.5vw, 64px) clamp(32px, 8vw, 128px);
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(28px, 4.5vw, 64px);
}

.ah-content { position: relative; z-index: 2; }
.ah-arrow { display: inline-block; transition: transform 0.25s var(--ease); }
.ah a:hover .ah-arrow { transform: translateX(4px); }

.ah .ah-title {
  display: inline-flex;
  align-items: center;
  min-height: 1.05em;
  margin: 4px 0 12px;
  font-family: var(--font-display);
  font-size: clamp(3.2rem, 7cqw, 5.75rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  color: #ffffff;
  text-shadow: 0 0 28px rgba(38, 171, 226, 0.28);
}
.ah-typed { display: inline-flex; align-items: baseline; }
.ah-brand-letter {
  display: inline-block;
  color: #ffffff;
  animation: ah-char-in 0.45s var(--ease) both;
}
.ah-brand-g {
  display: inline-block;
  color: var(--cyan);
  text-shadow: 0 0 26px rgba(38, 171, 226, 0.85), 0 0 8px rgba(111, 211, 247, 0.65);
  animation: ah-char-in 0.5s var(--ease) both;
}
.ah-caret {
  display: inline-block;
  width: 3px;
  height: 0.8em;
  margin-left: 8px;
  border-radius: 99px;
  background: var(--cyan-light);
  box-shadow: 0 0 14px var(--cyan);
  animation: ah-blink 1.05s ease-in-out infinite;
}

.ah .ah-sub { font-family: var(--font-display); color: var(--cyan-light); font-size: clamp(1.15rem, 1.9cqw, 1.65rem); font-weight: 500; }
.ah .ah-desc { max-width: 36em; margin-top: 14px; font-size: clamp(0.95rem, 1.15cqw, 1.06rem); line-height: 1.65; color: rgba(226, 232, 240, 0.82); }
.ah .ah-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 26px; }
.ah .ah-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: 999px;
  border: 1px solid rgba(111, 211, 247, 0.32);
  background: rgba(11, 19, 56, 0.78);
  color: #ffffff;
  font-size: 0.94rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.25s var(--ease), box-shadow 0.25s ease, border-color 0.25s ease;
}
.ah .ah-btn:hover { transform: translateY(-2px); border-color: var(--cyan); box-shadow: 0 0 24px rgba(38, 171, 226, 0.28); }
.ah .ah-btn-main {
  background: linear-gradient(135deg, var(--cyan) 0%, var(--ocean) 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 10px 28px rgba(38, 171, 226, 0.38);
}
.ah a:focus-visible, .ah button:focus-visible { outline: 2px solid var(--cyan-light); outline-offset: 3px; }

.ah .ah-points {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid rgba(111, 211, 247, 0.18);
  list-style: none;
}
.ah-pill {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 13px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(38, 171, 226, 0.32);
  background: linear-gradient(145deg, rgba(14, 24, 70, 0.9), rgba(1, 5, 54, 0.95));
  color: #f8fafc;
  font-size: 0.82rem;
  font-weight: 600;
  animation: ah-pill-float 3.8s ease-in-out calc(var(--pi) * 0.45s) infinite;
}
.ah-pill-ring {
  position: absolute;
  inset: -1px;
  border-radius: 14px;
  background: linear-gradient(110deg, transparent 30%, rgba(111, 211, 247, 0.42) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: ah-pill-sweep 4.6s ease-in-out calc(var(--pi) * 0.7s) infinite;
  pointer-events: none;
}
.ah-pill-icon {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 9px;
  background: rgba(38, 171, 226, 0.18);
  color: var(--cyan-light);
  animation: ah-icon-pulse 2.6s ease-in-out calc(var(--pi) * 0.35s) infinite;
}
.ah-pill span:last-child { position: relative; z-index: 1; line-height: 1.25; }
.ah-rise { animation: ah-rise 0.9s var(--ease) var(--d) both; }

/* ---------- Laid-down iPhone Stage & Upward Loop ---------- */
.ah-visual {
  --pw: min(17cqw, 210px, 25svh);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.ah-stage {
  position: relative;
  width: 100%;
  height: calc(var(--pw) * 2.75);
  display: grid;
  place-items: center;
  perspective: 1700px;
}

.ah-air-cushion {
  position: absolute;
  bottom: 8%;
  width: calc(var(--pw) * 1.9);
  height: calc(var(--pw) * 0.72);
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(38, 171, 226, 0.34) 0%, rgba(111, 211, 247, 0.14) 48%, transparent 74%);
  filter: blur(10px);
  opacity: 0.35;
  transform: scale(0.85);
  transition: opacity 1.5s var(--ease), transform 1.5s var(--ease);
}
.ah[data-expanded] .ah-air-cushion { opacity: 1; transform: scale(1.1); }

.ah-air-streams {
  position: absolute;
  inset: 6% 12% 14%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.1s var(--ease);
}
.ah[data-expanded] .ah-air-streams { opacity: 1; }
.ah-air-streams span {
  position: absolute;
  bottom: 0;
  width: 2px;
  border-radius: 99px;
  background: linear-gradient(to top, rgba(38, 171, 226, 0), rgba(111, 211, 247, 0.55) 45%, rgba(38, 171, 226, 0));
  filter: blur(0.6px);
  animation: ah-air-rise 2.6s ease-out infinite;
}

.ah-floor-shadow {
  position: absolute;
  bottom: 10%;
  width: calc(var(--pw) * 1.65);
  height: calc(var(--pw) * 0.48);
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.55), transparent 72%);
  filter: blur(14px);
  transition: transform 1.8s var(--ease), opacity 1.8s var(--ease);
}
.ah[data-expanded] .ah-floor-shadow { transform: scale(1.16); opacity: 0.7; }

.ah-phone {
  position: relative;
  top: calc(var(--pw) * 0.52);
  width: var(--pw);
  height: calc(var(--pw) * 2.05);
  transform-style: preserve-3d;
  animation: ah-sway-flat 16s ease-in-out infinite;
}

.ah-part {
  position: absolute;
  transform-style: preserve-3d;
  transform: translate3d(0px, 0px, var(--z)) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
  transition: transform 2.1s var(--ease) calc(var(--o) * 55ms);
}
.ah[data-expanded] .ah-part {
  transform:
    translate3d(calc(var(--dx) * var(--pw)), calc(var(--dy) * var(--pw)), calc(var(--z) + var(--lift) * var(--pw)))
    rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz));
  transition: transform 2.45s var(--ease) calc(var(--o) * 75ms);
}

.ah-body { position: absolute; inset: 0; transform-style: preserve-3d; }
.ah[data-expanded] .ah-body { animation: ah-air-hover calc(6.2s + var(--o) * 0.35s) ease-in-out infinite; }
.ah-body svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  font-family: var(--font-body);
  filter: drop-shadow(0 14px 20px rgba(0, 0, 0, 0.5));
}

.ah .ah-toggle {
  position: relative;
  z-index: 2;
  padding: 9px 22px;
  border-radius: 999px;
  border: 1px solid rgba(111, 211, 247, 0.35);
  background: rgba(11, 19, 56, 0.9);
  color: #ffffff;
  font: 600 0.86rem var(--font-body);
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}
.ah .ah-toggle:hover { border-color: var(--cyan-light); color: var(--cyan-light); transform: translateY(-1px); }

@container (max-width: 860px) {
  .ah { height: auto; }
  .ah-inner { grid-template-columns: 1fr; text-align: center; padding: 52px clamp(24px, 6vw, 44px); }
  .ah-visual { order: -1; --pw: min(35cqw, 160px); }
  .ah-content { order: 1; }
  .ah .ah-title, .ah .ah-actions { justify-content: center; }
  .ah .ah-points { grid-template-columns: 1fr; text-align: left; }
  .ah .ah-title { font-size: clamp(2.8rem, 13cqw, 4.8rem); }
  .ah .ah-desc { margin-inline: auto; }
}

@keyframes ah-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes ah-char-in {
  from { opacity: 0; transform: translateY(10px) scale(0.96); filter: blur(4px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
@keyframes ah-blink { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
@keyframes ah-pill-float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
@keyframes ah-pill-sweep { 0%, 60% { transform: translateX(-120%); } 100% { transform: translateX(140%); } }
@keyframes ah-icon-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
@keyframes ah-air-hover { 0%, 100% { transform: translateZ(0px); } 50% { transform: translateZ(8px); } }
@keyframes ah-sway-flat { 0%, 100% { transform: rotateX(61deg) rotateZ(-28deg); } 50% { transform: rotateX(58deg) rotateZ(-22deg); } }
@keyframes ah-air-rise {
  0% { transform: translateY(20%) scaleY(0.75); opacity: 0; }
  25% { opacity: 0.75; }
  100% { transform: translateY(-85%) scaleY(1.15); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ah *, .ah[data-expanded] .ah-body { animation: none !important; transition: none !important; }
  .ah-phone { transform: rotateX(60deg) rotateZ(-25deg); }
  .ah-air-streams { display: none; }
}
`;