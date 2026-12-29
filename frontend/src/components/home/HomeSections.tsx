"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BadgeCheck, Check, Clock, Landmark, Laptop, Smartphone, Wallet } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const COURSES = [
  {
    short: "Smartphone",
    title: "Smartphone Technology",
    duration: "12 months + 12 months OJT",
    href: "/mobile-phone-repair-course",
    icon: Smartphone,
    topics: ["Fault diagnosis", "Micro-soldering", "Schematic reading", "Chip-level repair"],
  },
  {
    short: "Phone + Laptop",
    title: "Smartphone + Laptop Technology",
    duration: "12 months + 12 months OJT",
    href: "/smartphone-laptop-course",
    icon: Laptop,
    topics: ["All smartphone topics", "Laptop board diagnostics", "Laptop chip-level repair", "Laptop schematics"],
  },
];

const BADGES = [
  { label: "100% job guarantee", icon: BadgeCheck },
  { label: "Easy fee installments", icon: Wallet },
  { label: "Central Govt education loan assistance", icon: Landmark },
];

// Keys per keyboard row, as relative widths
const KEY_ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
  [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1.9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [2.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.4],
  [1.3, 1.3, 1.3, 6, 1.3, 1.3, 1, 1, 1],
];

export default function CourseSection() {
  const laptopRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Scroll-linked opening, eased each frame
  useEffect(() => {
    const items = [
      { el: laptopRef.current, value: 0, setOpen: setLaptopOpen },
      { el: flipRef.current, value: 0, setOpen: setPhoneOpen },
    ];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      let moving = false;
      items.forEach((item) => {
        if (!item.el) return;
        const rect = item.el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const raw = (window.innerHeight - center) / (window.innerHeight * 0.45);
        const target = reduced ? 1 : Math.min(Math.max(raw, 0), 1);
        item.value += (target - item.value) * (reduced ? 1 : 0.09);
        if (Math.abs(target - item.value) > 0.001) moving = true;
        else item.value = target;
        item.el.style.setProperty("--p", item.value.toFixed(4));
        item.setOpen(item.value > 0.85);
      });
      frame = moving ? requestAnimationFrame(update) : 0;
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    start();
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      window.removeEventListener("resize", start);
    };
  }, []);

  // Alternate the two courses once something is open
  useEffect(() => {
    if (paused || (!laptopOpen && !phoneOpen)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % COURSES.length), 5000);
    return () => clearInterval(timer);
  }, [laptopOpen, phoneOpen, paused]);

  const course = COURSES[active];

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className={`${body.className} course relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#1a2c70,#010536_70%)] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24`}
    >
      <h2 id="courses-heading" className={`${display.className} text-center text-4xl tracking-tight sm:text-5xl`}>
        Choose your course
      </h2>

      <div
        className="mx-auto mt-14 grid max-w-7xl items-center gap-16 lg:grid-cols-12"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {/* Laptop */}
        <div ref={laptopRef} className="laptop mx-auto lg:col-span-8">
          <div className="rig">
            <div className="lid">
              <div className="lid-front">
                <span aria-hidden="true" className="cam" />
                <div className="screen" data-on={laptopOpen}>
                  <div className="topbar">
                    <i /><i /><i />
                    <span>Magnus Institute · Courses</span>
                  </div>
                  <div className="app">
                    <nav aria-label="Courses">
                      {COURSES.map(({ short, icon: Icon }, i) => (
                        <button key={short} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                          <Icon aria-hidden="true" />
                          {short}
                        </button>
                      ))}
                    </nav>
                    <div key={active} className="main">
                      <h3 className={display.className}>{course.title}</h3>
                      <p>{course.duration}</p>
                      <ul>
                        {course.topics.map((topic, i) => (
                          <li key={topic} style={{ animationDelay: `${i * 90}ms` }}>
                            <Check aria-hidden="true" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className={`lid-back ${display.className}`}>M</div>
            </div>

            <div aria-hidden="true" className="deck">
              <span className="hinge" />
              <span className="speaker left" />
              <span className="speaker right" />
              <div className="keys">
                {KEY_ROWS.map((row, r) => (
                  <div key={r}>
                    {row.map((width, k) => (
                      <span key={k} style={{ flex: width }} />
                    ))}
                  </div>
                ))}
              </div>
              <span className="pad" />
              <span className="lip" />
            </div>
          </div>
        </div>

        {/* Flip phone */}
        <div ref={flipRef} className="flip mx-auto lg:col-span-4">
          <div className="flip-body">
            <div className="half top">
              <div className="face inner">
                <span aria-hidden="true" className="punch" />
                <div key={active} className="info">
                  <course.icon aria-hidden="true" className="big" />
                  <h3 className={display.className}>{course.title}</h3>
                  <p>
                    <Clock aria-hidden="true" />
                    {course.duration}
                  </p>
                </div>
              </div>
              <div aria-hidden="true" className="face cover">
                <div className="cover-screen">
                  <strong className={display.className}>Magnus</strong>
                  <small>Courses</small>
                </div>
              </div>
            </div>

            <div className="half bottom">
              <div className="face inner">
                <ul>
                  {BADGES.map(({ label, icon: Icon }) => (
                    <li key={label}>
                      <Icon aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
                <Link href={course.href} className="explore" tabIndex={phoneOpen ? 0 : -1}>
                  Explore course
                  <span className="sr-only">: {course.title}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
                <div className="tabs">
                  {COURSES.map((c, i) => (
                    <button key={c.short} type="button" aria-pressed={i === active} onClick={() => setActive(i)} tabIndex={phoneOpen ? 0 : -1}>
                      {c.short}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.course .laptop, .course .flip { --p: 1; } .course .screen { opacity: 1 !important; }`}</style>
      </noscript>

      <style>{`
        /* ---------- Laptop (sizes in cqw) ---------- */
        .course .laptop {
          position: relative;
          width: 100%;
          max-width: 780px;
          aspect-ratio: 1 / .82;
          container-type: inline-size;
          perspective: 2000px;
        }
        .course .rig {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
          transform: rotateY(calc(22deg - var(--p, 0) * 10deg));
        }
        .course .lid {
          position: absolute;
          left: 8cqw;
          top: 2cqw;
          width: 84cqw;
          height: 54cqw;
          transform-style: preserve-3d;
          transform-origin: bottom;
          transform: rotateX(calc(-104deg + var(--p, 0) * 110deg));
        }
        .course .lid-front, .course .lid-back {
          position: absolute;
          inset: 0;
          border-radius: 2.4cqw 2.4cqw .6cqw .6cqw;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .course .lid-front {
          padding: 2cqw 1.2cqw 1.6cqw;
          background: #050608;
          box-shadow: 0 0 0 .35cqw #aab2c2;
        }
        .course .lid-back {
          display: grid;
          place-items: center;
          font-size: 10cqw;
          color: #eef2fa;
          background: linear-gradient(135deg, #d5dbe6, #8b94a8 55%, #b9c1d0);
          transform: rotateY(180deg) translateZ(.6cqw);
        }
        .course .cam {
          position: absolute;
          top: .6cqw;
          left: 49.6%;
          width: .8cqw;
          height: .8cqw;
          border-radius: 50%;
          background: #1d2b52;
        }
        .course .screen {
          position: relative;
          height: 100%;
          overflow: hidden;
          border-radius: .8cqw;
          background: #f4f8fd;
          color: #010536;
          opacity: 0;
          transition: opacity .8s;
        }
        .course .screen[data-on="true"] { opacity: 1; }
        .course .screen::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(112deg, rgba(255,255,255,.28), transparent 32%);
        }
        .course .topbar {
          display: flex;
          align-items: center;
          gap: .8cqw;
          padding: 1.2cqw 1.6cqw;
          background: #e3eaf5;
          font-size: 1.7cqw;
        }
        .course .topbar i { width: 1.1cqw; height: 1.1cqw; border-radius: 50%; background: #9aa6bd; }
        .course .topbar span { margin-left: 1.5cqw; }
        .course .app { display: grid; grid-template-columns: 22cqw 1fr; height: 100%; }
        .course .app nav { padding: 1.5cqw; background: #010536; }
        .course .app nav button {
          display: flex;
          align-items: center;
          gap: 1cqw;
          width: 100%;
          margin-bottom: 1cqw;
          padding: 1.4cqw;
          border-radius: 1cqw;
          color: #c7d2ee;
          font-size: 1.8cqw;
          text-align: left;
        }
        .course .app nav button[aria-pressed="true"] { background: #26abe2; color: #010536; font-weight: 600; }
        .course .app svg { width: 2.2cqw; height: 2.2cqw; flex-shrink: 0; }
        .course .main { padding: 3cqw; }
        .course .main h3 { font-size: 3.6cqw; line-height: 1.15; }
        .course .main p { margin-top: 1cqw; font-size: 2cqw; font-weight: 600; color: #0077b6; }
        .course .main ul { display: grid; gap: 1.2cqw; margin-top: 2.5cqw; }
        .course .main li {
          display: flex;
          align-items: center;
          gap: 1.2cqw;
          padding: 1.6cqw;
          border-radius: 1.2cqw;
          background: #fff;
          box-shadow: 0 .4cqw 1.2cqw rgba(1,5,54,.1);
          font-size: 2.1cqw;
          animation: courseIn .6s ease-out both;
        }
        .course .main li svg { color: #1598d1; }
        .course .deck {
          position: absolute;
          left: 6cqw;
          top: 56cqw;
          width: 88cqw;
          height: 54cqw;
          transform-style: preserve-3d;
          transform-origin: top;
          transform: rotateX(76deg);
          border-radius: .8cqw .8cqw 3cqw 3cqw;
          background: linear-gradient(180deg, #9aa3b6, #d8dee9 45%, #b3bbcb);
          box-shadow: 0 5cqw 9cqw rgba(0,0,0,.5);
        }
        .course .hinge {
          position: absolute;
          top: 0;
          left: 18%;
          width: 64%;
          height: 2cqw;
          border-radius: 0 0 1cqw 1cqw;
          background: linear-gradient(#20242f, #5c6478);
        }
        .course .keys {
          position: absolute;
          left: 11%;
          right: 11%;
          top: 4cqw;
          padding: .6cqw;
          border-radius: 1cqw;
          background: #8d96a9;
        }
        .course .keys > div { display: flex; gap: .5cqw; margin-bottom: .5cqw; }
        .course .keys span {
          height: 3.9cqw;
          border-radius: .6cqw;
          background: #151821;
          box-shadow: 0 .35cqw 0 #05060a, inset 0 .15cqw 0 rgba(255,255,255,.2);
        }
        .course .speaker {
          position: absolute;
          top: 4cqw;
          width: 6%;
          height: 29cqw;
          background: radial-gradient(#4a5266 35%, transparent 40%) 0 0 / .9cqw .9cqw;
        }
        .course .speaker.left { left: 3%; }
        .course .speaker.right { right: 3%; }
        .course .pad {
          position: absolute;
          bottom: 2cqw;
          left: 33%;
          width: 34%;
          height: 17cqw;
          border-radius: 1.5cqw;
          background: #c5ccda;
          box-shadow: inset 0 0 0 .25cqw #8991a4;
        }
        .course .lip {
          position: absolute;
          top: 100%;
          left: 2%;
          width: 96%;
          height: 1.8cqw;
          border-radius: 0 0 2cqw 2cqw;
          background: linear-gradient(#a7afc0, #555d70);
          transform-origin: top;
          transform: rotateX(-90deg);
        }

        /* ---------- Flip phone ---------- */
        .course .flip { width: 270px; max-width: 100%; height: 580px; perspective: 1600px; }
        .course .flip-body {
          position: relative;
          height: 100%;
          transform-style: preserve-3d;
          transform:
            translateY(calc((1 - var(--p, 0)) * -25%))
            rotateY(calc(-28deg + var(--p, 0) * 18deg))
            rotateX(4deg);
        }
        .course .half { position: absolute; left: 0; width: 100%; height: 50%; transform-style: preserve-3d; }
        .course .top { top: 0; transform-origin: bottom; transform: rotateX(calc((1 - var(--p, 0)) * -178deg)); }
        .course .bottom { top: 50%; }
        .course .face {
          position: absolute;
          inset: 0;
          border: 6px solid #0a0d18;
          box-shadow: 0 0 0 2px #8f9cc4;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          background: linear-gradient(180deg, #0d1d6b, #060f45);
        }
        .course .top .inner { border-radius: 36px 36px 0 0; border-bottom-width: 0; }
        .course .bottom .inner {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 14px;
          border-radius: 0 0 36px 36px;
          border-top: 1px solid #2b3766;
          box-shadow: 0 0 0 2px #8f9cc4, 0 30px 50px rgba(0,0,0,.45);
        }
        .course .cover {
          display: grid;
          place-items: center;
          border-radius: 36px;
          background: linear-gradient(135deg, #aebce6, #34437a 45%, #111936);
          transform: rotateX(180deg) translateZ(1px);
        }
        .course .cover-screen {
          display: grid;
          place-content: center;
          width: 82%;
          height: 68%;
          border-radius: 24px;
          background: #02030a;
          text-align: center;
          font-size: 28px;
        }
        .course .cover-screen small { font-size: 12px; color: #7dd3fc; }
        .course .punch {
          position: absolute;
          top: 10px;
          left: calc(50% - 6px);
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #000;
        }
        .course .info { padding: 44px 18px 0; text-align: center; animation: courseIn .6s ease-out; }
        .course .info .big { width: 52px; height: 52px; margin: 0 auto 16px; color: #26abe2; }
        .course .info h3 { font-size: 22px; line-height: 1.2; }
        .course .info p {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          margin-top: 10px;
          font-size: 12px;
          color: #9fdcff;
        }
        .course .flip svg:not(.big) { width: 15px; height: 15px; flex-shrink: 0; }
        .course .flip ul { display: grid; gap: 7px; }
        .course .flip li {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 10px;
          border-radius: 12px;
          background: rgba(255,255,255,.09);
          font-size: 12px;
          line-height: 1.3;
        }
        .course .flip li svg { color: #26abe2; }
        .course .explore {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          margin-top: auto;
          padding: 11px;
          border-radius: 99px;
          background: #26abe2;
          color: #010536;
          font-size: 14px;
          font-weight: 600;
        }
        .course .tabs { display: flex; gap: 4px; padding: 3px; border-radius: 99px; background: rgba(255,255,255,.09); }
        .course .tabs button { flex: 1; padding: 6px; border-radius: 99px; font-size: 11px; }
        .course .tabs button[aria-pressed="true"] { background: #fff; color: #010536; font-weight: 600; }

        @keyframes courseIn { from { opacity: 0; transform: translateY(12px); } }
        @media (prefers-reduced-motion: reduce) {
          .course .main li, .course .info { animation: none; }
          .course .screen { transition: none; }
        }
      `}</style>
    </section>
  );
}