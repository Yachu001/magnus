"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Lightbulb,
  MessageCircle,
} from "lucide-react";

const WHY_ITEMS = [
  {
    title: "Technical Excellence",
    icon: GraduationCap,
    points: [
      { label: "Hands-on practice", text: "Learn by working on real devices, so every concept is tried out with your own hands." },
      { label: "Real repair tools", text: "Get comfortable with the tools and equipment used at a professional repair bench." },
      { label: "Fault finding", text: "Practise diagnosing problems step by step before you decide how to repair them." },
      { label: "Guided lab work", text: "Work through practical tasks with a trainer who corrects mistakes and builds your confidence." },
    ],
  },
  {
    title: "Industry Connections",
    icon: BriefcaseBusiness,
    points: [
      { label: "Industry exposure", text: "See how the trade works and what employers expect from a technician." },
      { label: "Placement support", text: "Get help finding openings and taking your next step into a job." },
      { label: "Interview preparation", text: "Practise presenting your skills clearly and answering common interview questions." },
      { label: "Work readiness", text: "Build the habits a workplace values: punctuality, care and accountability." },
    ],
  },
  {
    title: "Innovation Curriculum",
    icon: Lightbulb,
    points: [
      { label: "Future-ready skills", text: "Build a base that helps you keep learning as devices and technology change." },
      { label: "New technology", text: "Explore newer devices, features and the repair challenges they bring." },
      { label: "Problem solving", text: "Learn to think through unfamiliar faults instead of memorising fixed fixes." },
      { label: "Updated methods", text: "Study current repair methods alongside the fundamentals behind them." },
    ],
  },
  {
    title: "Communication & Soft Skills",
    icon: MessageCircle,
    points: [
      { label: "Spoken English", text: "Practise explaining problems and solutions to customers in clear English." },
      { label: "Hindi communication", text: "Speak confidently with customers and colleagues in Hindi." },
      { label: "Teamwork", text: "Learn to share work, ask for help and support your teammates." },
      { label: "Work etiquette", text: "Develop polite, professional behaviour for the shop floor and the office." },
    ],
  },
  {
    title: "Career Guidance",
    icon: Compass,
    points: [
      { label: "Career counselling", text: "Understand your options and choose a path that suits your strengths." },
      { label: "Expert faculty", text: "Learn from faculty with industry expertise who can guide your decisions." },
      { label: "Start your own shop", text: "Get entrepreneurial support to plan your own repair business." },
      { label: "Personal mentoring", text: "Discuss your goals and doubts with a mentor as you progress." },
    ],
  },
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
    alt: "Student working with technical equipment",
    className: "why-gallery-one",
    topic: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    alt: "Professionals collaborating in a workplace",
    className: "why-gallery-two",
    topic: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85",
    alt: "Students collaborating on a project",
    className: "why-gallery-three",
    topic: 3,
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
    alt: "Students learning together",
    className: "why-gallery-four",
    topic: 4,
  },
];

export default function WhyChooseUs() {
  // Selected item: [card index, item index]
  const [selected, setSelected] = useState<[number, number]>([2, 0]);
  const [group, point] = selected;
  const current = WHY_ITEMS[group].points[point];
  const PhoneIcon = WHY_ITEMS[group].icon;

  return (
    <section
      id="why-choose-us"
      className="why-choose-section relative isolate overflow-hidden bg-[#f5f9ff] px-5 py-15 text-[#07143f] sm:px-8 sm:py-18 lg:px-10 lg:py-21"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-sky-200/35 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-200/35 blur-[130px]" />
        <div className="why-background-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-[1600px]">
        <header className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-[#087eae] uppercase shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#26abe2] shadow-[0_0_10px_#26abe2]" />
            The Magnus Advantage
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-[#07143f] sm:text-4xl lg:text-5xl">
            Why Choose <span className="text-[#159bd0]">Us?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            More than technical lessons — get the practical experience, industry
            awareness, and personal development to move confidently towards your goals.
          </p>
        </header>

        {/* Two image cards on each side, phone in the centre */}
        <div className="why-mosaic">
          {GALLERY_IMAGES.map((image, i) => (
            <button
              key={image.src}
              type="button"
              className={`why-tile why-gallery ${image.className}`}
              aria-pressed={group === image.topic}
              // Click again to return to the fifth topic
              onClick={() => setSelected([group === image.topic ? 2 : image.topic, 0])}
            >
              <img src={image.src} alt={image.alt} />
              <span className="why-image-caption">{WHY_ITEMS[image.topic].title}</span>
            </button>
          ))}

          {/* Centre column spans both rows */}
          <div className="why-phone-cell">
            <div className="why-phone-halo" />
            <div className="why-phone">
              <div className="why-phone-metal">
                <div className="why-phone-screen">
                  <div className="why-phone-island"><span /></div>
                  <div className="why-phone-topline">
                    <span>MAGNUS</span>
                    <span className="why-live-dot" />
                  </div>
                  <div className="why-phone-content" key={`${group}-${point}`} aria-live="polite">
                    <div className="why-phone-icon">
                      <PhoneIcon size={22} strokeWidth={1.7} />
                    </div>
                    <p className="why-phone-eyebrow">{WHY_ITEMS[group].title}</p>
                    <h3>{current.label}</h3>
                    <p className="why-phone-description">{current.text}</p>
                  </div>
                  <div className="why-phone-menu">
                    {WHY_ITEMS[group].points.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={point === index}
                        onClick={() => setSelected([group, index])}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <div className="why-phone-home" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .why-background-grid {
          opacity: .42;
          background-image:
            linear-gradient(rgba(14,116,190,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,116,190,.045) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
        }
        .why-mosaic {
          --mosaic-height: clamp(540px, 39vw, 600px);
          display: grid;
          height: var(--mosaic-height);
          max-width: 1150px;
          margin-inline: auto;
          --phone-col: clamp(270px, 24vw, 320px);
          /* image cards at 75% of the free width */
          --card-col: calc((100% - var(--phone-col) - 36px) * 0.375);
          grid-template-columns: var(--card-col) var(--phone-col) var(--card-col);
          justify-content: center;
          /* space 7%, card 40%, gap 6%, card 40%, space 7% */
          grid-template-rows: 7% 40% 6% 40% 7%;
          column-gap: 18px;
          row-gap: 0;
          align-items: stretch;
        }
        .why-tile {
          min-width: 0;
          min-height: 0;
          height: 100%;
          border-radius: 20px;
        }
        .why-gallery {
          position: relative;
          overflow: hidden;
          padding: 0;
          border: 3px solid transparent;
          cursor: pointer;
          text-align: left;
          background: #dbeafe;
          box-shadow: 0 14px 38px rgba(7,35,91,.10);
        }
        .why-gallery img {
          width: 100%;
          height: 100%;
          min-height: 0;
          object-fit: cover;
          transition: transform .7s cubic-bezier(.2,.7,.2,1), filter .5s ease;
        }
        .why-gallery[aria-pressed="true"] { border-color: #38bdf8; }
        .why-gallery:hover img {
          transform: scale(1.07);
          filter: saturate(1.12);
        }
        .why-gallery::after {
          position: absolute;
          inset: 35% 0 0;
          content: "";
          background: linear-gradient(transparent, rgba(1,5,30,.66));
          pointer-events: none;
        }
        .why-image-caption {
          position: absolute;
          z-index: 1;
          right: 14px;
          bottom: 14px;
          left: 14px;
          color: white;
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
        }
        .why-gallery-one { grid-column: 1; grid-row: 2; }
        .why-gallery-two { grid-column: 3; grid-row: 2; }
        .why-gallery-three { grid-column: 1; grid-row: 4; }
        .why-gallery-four { grid-column: 3; grid-row: 4; }
        .why-phone-cell {
          position: relative;
          grid-column: 2;
          grid-row: 1 / -1;
          display: flex;
          min-width: 0;
          height: 100%;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .why-phone-halo {
          position: absolute;
          width: 125%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56,189,248,.25), rgba(59,130,246,.08) 48%, transparent 70%);
          filter: blur(20px);
        }
        .why-phone {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          padding: 7px;
          border: 1px solid rgba(255,255,255,.85);
          border-radius: 43px;
          background: linear-gradient(135deg, #f8fafc 0%, #64748b 9%, #e2e8f0 16%, #475569 52%, #f8fafc 88%, #64748b 100%);
          box-shadow:
            16px 22px 38px rgba(5,24,63,.25),
            0 45px 65px rgba(14,116,190,.13),
            inset 1px 1px 2px white,
            inset -2px -2px 4px rgba(15,23,42,.4);
        }
        .why-phone-metal {
          height: 100%;
          overflow: hidden;
          border: 2px solid #0f172a;
          border-radius: 36px;
          background: #06143c;
        }
        .why-phone-screen {
          position: relative;
          display: flex;
          height: 100%;
          flex-direction: column;
          overflow: hidden;
          padding: 20px 15px 14px;
          color: white;
          background:
            radial-gradient(ellipse at 50% 10%, rgba(38,171,226,.42), transparent 55%),
            linear-gradient(155deg, #102b66 0%, #06143c 52%, #020923 100%);
        }
        .why-phone-island {
          position: absolute;
          z-index: 2;
          top: 8px;
          left: 50%;
          width: 76px;
          height: 18px;
          border-radius: 20px;
          background: #020617;
          transform: translateX(-50%);
        }
        .why-phone-island span {
          position: absolute;
          top: 6px;
          right: 11px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #172554;
        }
        .why-phone-topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          color: rgba(219,234,254,.8);
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .18em;
        }
        .why-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #38bdf8;
          box-shadow: 0 0 10px #38bdf8;
        }
        .why-phone-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: center;
          animation: phoneContentIn .45s ease both;
        }
        .why-phone-icon {
          display: grid;
          width: 44px;
          height: 44px;
          margin: 0 0 12px;
          place-items: center;
          border: 1px solid rgba(125,211,252,.35);
          border-radius: 17px;
          background: linear-gradient(145deg, rgba(56,189,248,.25), rgba(255,255,255,.05));
          color: #7dd3fc;
          box-shadow: 0 12px 30px rgba(0,0,0,.15);
        }
        .why-phone-eyebrow {
          color: #7dd3fc;
          font-size: 10px;
          font-weight: 800;
        }
        .why-phone-content h3 {
          margin-top: 9px;
          color: white;
          font-size: clamp(17px, 1.35vw, 23px);
          font-weight: 750;
          line-height: 1.12;
          letter-spacing: -.035em;
        }
        .why-phone-description {
          margin-top: 12px;
          color: rgba(226,232,240,.85);
          font-size: 12px;
          line-height: 1.7;
        }
        .why-phone-home {
          width: 76px;
          height: 3px;
          margin: 0 auto 2px;
          border-radius: 10px;
          background: rgba(255,255,255,.7);
        }
        @keyframes phoneContentIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .why-phone-menu { display: grid; gap: 4px; padding-bottom: 10px; }
        .why-phone-menu button {
          padding: 5px 9px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 8px;
          color: #fff;
          font-size: 11px;
          text-align: left;
          cursor: pointer;
        }
        .why-phone-menu button[aria-pressed="true"] { border-color: #38bdf8; background: rgba(56,189,248,.28); }
        @media (max-width: 899px) {
          .why-mosaic {
            height: auto;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: 200px 540px 200px;
            gap: 14px;
          }
          .why-gallery-one { grid-column: 1; grid-row: 1; }
          .why-gallery-two { grid-column: 2; grid-row: 1; }
          .why-phone-cell { grid-column: 1 / -1; grid-row: 2; }
          .why-gallery-three { grid-column: 1; grid-row: 3; }
          .why-gallery-four { grid-column: 2; grid-row: 3; }
          .why-phone { width: 280px; }
          .why-image-caption { font-size: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .why-phone, .why-gallery img, .why-phone-content { transition: none; animation: none; }
        }
      `}</style>
    </section>
  );
}