"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  branch: string;
  photo: string;
  fallback: string;
}

const NAMES = [
  "Jasir",
  "Ganesh P",
  "Midhun",
  "Rinshad",
  "Safvan",
  "Shameem",
  "Vijesh",
  "Gaurav Devtare",
  "Shyam",
  "Arundas P",
  "Sreejith N",
  "Abhimanyu Mahendra P",
  "Saidh Ali",
  "Nidhin P",
  "Priyesh A K",
  "Arjun K",
  "Fathima N",
  "Rahul M",
];

const ROLES = [
  "Head of Faculty",
  "HOD",
  "Senior Chip-Level Trainer",
  "Mobile Hardware Specialist",
  "Laptop Diagnostics Lead",
  "Lab Mentor & Instructor",
];

const BRANCHES = [
  "Manjeri",
  "Marthandam",
  "Attingal",
  "Palakkad",
  "Nagpur",
  "Kochi",
];

const makeFallback = (name: string) => {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1b2a63"/>
        <stop offset="100%" stop-color="#070b2c"/>
      </linearGradient>
    </defs>
    <rect width="400" height="520" fill="url(#g)"/>
    <circle cx="200" cy="210" r="68" fill="#26abe2" fill-opacity="0.18" stroke="#26abe2" stroke-opacity="0.45" stroke-width="2"/>
    <text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#e0f2fe" font-family="system-ui,sans-serif" font-size="44" font-weight="700">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// 18 members: 9 on the left (3x3) + 9 on the right (3x3) around the centered portrait
const TEAM: TeamMember[] = Array.from({ length: 18 }, (_, i) => {
  const name = NAMES[i % NAMES.length];
  return {
    id: i + 1,
    name,
    role: ROLES[i % ROLES.length],
    branch: BRANCHES[i % BRANCHES.length],
    photo: `https://i.pravatar.cc/600?img=${(i * 3) % 70 + 1}`,
    fallback: makeFallback(name),
  };
});

const LEFT_TEAM = TEAM.slice(0, 9).map((member, idx) => ({ member, index: idx }));
const RIGHT_TEAM = TEAM.slice(9, 18).map((member, idx) => ({
  member,
  index: idx + 9,
}));

export default function TeamSection() {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const person = TEAM[active];

  const getSrc = (member: TeamMember) =>
    failed[member.id] ? member.fallback : member.photo;

  const markFailed = (id: number) =>
    setFailed((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  const step = (delta: number) =>
    setActive((prev) => (prev + delta + TEAM.length) % TEAM.length);

  const onGridKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const renderGrid = (items: { member: TeamMember; index: number }[], label: string) => (
    <ul className="team-side-grid" aria-label={label}>
      {items.map(({ member, index }) => {
        const isActive = index === active;
        return (
          <li key={member.id}>
            <button
              type="button"
              aria-label={`${member.name}, ${member.role}, ${member.branch}`}
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img
                src={getSrc(member)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                onError={() => markFailed(member.id)}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="team" className="team" aria-labelledby="team-title">
      <div className="team-wrap">
        <header>
          <span className="team-eyebrow">Faculty &amp; Mentors</span>
          <h2 id="team-title">Our Team</h2>
          <p>The people who teach, guide and support every Magnus student.</p>
        </header>

        <div className="team-body" onKeyDown={onGridKeyDown}>
          {renderGrid(LEFT_TEAM, "Team members left")}

          <figure className="team-feature" aria-live="polite">
            <img
              key={person.id}
              src={getSrc(person)}
              alt={`${person.name}, ${person.role} - ${person.branch}`}
              className="team-portrait"
              onError={() => markFailed(person.id)}
            />

            <div className="team-top-bar">
              <span className="team-counter">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(TEAM.length).padStart(2, "0")}
              </span>
              <div className="team-arrows">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous team member"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next team member"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <figcaption key={`c${person.id}`}>
              <span className="team-branch">{person.branch} Branch</span>
              <strong>{person.name}</strong>
              <span className="team-role">{person.role}</span>
            </figcaption>
          </figure>

          {renderGrid(RIGHT_TEAM, "Team members right")}
        </div>
      </div>

      <style>{`
        .team {
          position: relative;
          background:
            radial-gradient(ellipse at 15% 20%, rgba(38, 171, 226, 0.16), transparent 50%),
            radial-gradient(ellipse at 85% 85%, rgba(22, 104, 138, 0.16), transparent 50%),
            #03062a;
          color: #fff;
          padding: 64px clamp(20px, 6vw, 96px);
          font-family: var(--font-satoshi), sans-serif;
          overflow: hidden;
        }
        .team-wrap {
          max-width: 1320px;
          margin: 0 auto;
        }
        .team header {
          text-align: center;
          margin-bottom: 34px;
        }
        .team-eyebrow {
          display: inline-block;
          margin-bottom: 10px;
          padding: 4px 14px;
          border-radius: 999px;
          border: 1px solid rgba(38, 171, 226, 0.35);
          background: rgba(38, 171, 226, 0.12);
          color: #7dd3fc;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .team h2 {
          margin: 0;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.1;
          letter-spacing: -0.015em;
        }
        .team h2::after {
          content: "";
          display: block;
          width: 56px;
          height: 3px;
          margin: 10px auto 0;
          border-radius: 2px;
          background: #26abe2;
        }
        .team header p {
          margin: 10px auto 0;
          max-width: 50ch;
          color: rgba(255, 255, 255, 0.72);
          font-size: 15px;
        }

        /* Mobile / Tablet: centered portrait on top, 3-col grids below */
        .team-body {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
        }

        .team-feature {
          position: relative;
          width: 100%;
          max-width: 310px;
          aspect-ratio: 3 / 4.15;
          margin: 0;
          overflow: hidden;
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow:
            0 24px 60px rgba(0, 0, 0, 0.48),
            0 0 0 1px rgba(38, 171, 226, 0.14);
          background: linear-gradient(160deg, #1b2a63, #070b2c);
        }
        .team-portrait {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          animation: teamIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .team-top-bar {
          position: absolute;
          top: 12px;
          left: 12px;
          right: 12px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .team-counter {
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(1, 5, 54, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(8px);
          color: #e0f2fe;
          font-size: 11px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }
        .team-arrows {
          display: flex;
          gap: 6px;
        }
        .team-arrows button {
          width: 30px;
          height: 30px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(1, 5, 54, 0.72);
          backdrop-filter: blur(8px);
          color: #fff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: background-color 0.2s, border-color 0.2s, transform 0.2s;
        }
        .team-arrows button:hover {
          background: #26abe2;
          border-color: #26abe2;
          color: #010536;
          transform: scale(1.06);
        }
        .team-feature figcaption {
          position: absolute;
          inset: auto 0 0;
          z-index: 2;
          padding: 64px 20px 20px;
          background: linear-gradient(transparent, rgba(1, 3, 20, 0.95));
          animation: teamUp 0.45s ease both;
        }
        .team-branch {
          display: inline-block;
          margin-bottom: 5px;
          padding: 3px 10px;
          border-radius: 999px;
          background: rgba(38, 171, 226, 0.18);
          border: 1px solid rgba(38, 171, 226, 0.4);
          color: #7dd3fc;
          font-size: 11px;
          font-weight: 600;
        }
        .team-feature strong {
          display: block;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(20px, 2vw, 28px);
          line-height: 1.15;
        }
        .team-role {
          display: block;
          margin-top: 2px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 13.5px;
        }

        .team-side-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .team-side-grid li {
          aspect-ratio: 3 / 4;
          min-width: 0;
        }
        .team-side-grid button {
          width: 100%;
          height: 100%;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          overflow: hidden;
          background: linear-gradient(160deg, #1b2a63, #070b2c);
          cursor: pointer;
          filter: grayscale(1) brightness(0.72);
          transition: filter 0.3s ease, border-color 0.3s ease,
            transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }
        .team-side-grid button img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .team-side-grid button:hover {
          filter: grayscale(0.2) brightness(0.95);
          transform: translateY(-2px);
        }
        .team-side-grid button[aria-pressed="true"] {
          filter: none;
          transform: translateY(-3px);
          border-color: #26abe2;
          box-shadow: 0 10px 24px rgba(38, 171, 226, 0.38);
        }
        .team-side-grid button:focus-visible,
        .team-arrows button:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 2px;
        }

        /* Desktop: 3 cols left | narrower centered feature | 3 cols right */
        @media (min-width: 1024px) {
          .team-body {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(250px, 310px) minmax(0, 1fr);
            align-items: stretch;
            gap: 22px;
          }
          .team-feature {
            max-width: none;
            aspect-ratio: auto;
            height: 100%;
            min-height: 410px;
          }
          .team-side-grid {
            height: 100%;
            grid-template-rows: repeat(3, minmax(0, 1fr));
            gap: 10px;
          }
          .team-side-grid li {
            aspect-ratio: auto;
            height: 100%;
          }
        }

        @keyframes teamIn {
          from {
            opacity: 0;
            transform: scale(1.06);
          }
        }
        @keyframes teamUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .team * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}