"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, Landmark, Wallet } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const COURSES = [
  {
    title: "Smartphone Technology",
    duration: "12 months + 12 months OJT",
    text: "Chip-level smartphone repair, from fault diagnosis to micro-soldering.",
    href: "/mobile-phone-repair-course",
  },
  {
    title: "Smartphone + Laptop Technology",
    duration: "12 months + 12 months OJT",
    text: "Everything in smartphone repair, plus laptop board-level diagnostics.",
    href: "/smartphone-laptop-course",
  },
];

const BADGES = [
  { label: "100% job guarantee", icon: BadgeCheck },
  { label: "Easy fee installments", icon: Wallet },
  { label: "Central Govt education loan assistance", icon: Landmark },
];

export default function CourseSection() {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className={`${body.className} course relative overflow-hidden bg-[#010536] px-6 py-16 text-white sm:px-14 lg:px-20 lg:py-24`}
    >
      <h2
        id="courses-heading"
        className={`${display.className} text-center text-4xl tracking-tight sm:text-5xl`}
      >
        Choose your course
      </h2>

      <div className="mx-auto mt-12 grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* 3D Scene: Still Laptop + Smartphone Arriving from Right */}
        <div aria-hidden="true" className="device-stage mx-auto">
          <div className="device-glow" />

          {/* Still Laptop */}
          <div className="laptop-3d">
            <div className="laptop-lid">
              <div className="laptop-camera" />
              <div className="laptop-screen">
                <div className="laptop-wallpaper" />
                <div className="laptop-glare" />
              </div>
            </div>
            <div className="laptop-base">
              <span className="laptop-notch" />
            </div>
          </div>

          {/* Smartphone sliding in from right into position */}
          <div className="phone-3d-enter">
            <div className="phone-body">
              <div className="phone-camera-dot" />
              <div className="phone-screen">
                <div className="phone-wave" />
                <div className="phone-glare" />
              </div>
            </div>
          </div>

          <div className="device-floor" />
        </div>

        {/* Course cards */}
        <div className="space-y-6">
          {COURSES.map((course) => (
            <article
              key={course.title}
              className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#26abe2]/60 hover:shadow-[0_20px_50px_rgba(38,171,226,0.2)] sm:p-8"
            >
              <h3 className={`${display.className} text-2xl`}>{course.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#26abe2]">
                <Clock size={16} aria-hidden="true" />
                {course.duration}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {course.text}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {BADGES.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#26abe2]/30 bg-[#26abe2]/10 px-3 py-1.5 text-xs"
                  >
                    <Icon
                      size={14}
                      className="shrink-0 text-[#26abe2]"
                      aria-hidden="true"
                    />
                    {label}
                  </li>
                ))}
              </ul>

              <Link
                href={course.href}
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#010536] transition hover:bg-[#d4ebf5]"
              >
                Explore course
                <span className="sr-only">: {course.title}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .course .device-stage {
          position: relative;
          width: 100%;
          max-width: 600px;
          aspect-ratio: 1.15 / 1;
          container-type: inline-size;
          perspective: 1600px;
          overflow: hidden;
          border-radius: 28px;
          background: radial-gradient(
            circle at 55% 45%,
            rgba(38, 171, 226, 0.22),
            rgba(14, 24, 70, 0.55) 58%,
            transparent 82%
          );
        }

        .course .device-glow {
          position: absolute;
          inset: 14% 10%;
          border-radius: 999px;
          background: radial-gradient(
            ellipse at center,
            rgba(38, 171, 226, 0.25),
            transparent 70%
          );
          filter: blur(24px);
          pointer-events: none;
        }

        /* Still 3D Laptop */
        .course .laptop-3d {
          position: absolute;
          left: 6cqw;
          bottom: 15cqw;
          width: 66cqw;
          transform-style: preserve-3d;
          transform: rotateY(-6deg) rotateX(2deg);
        }

        .course .laptop-lid {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10.5;
          border-radius: 2.6cqw 2.6cqw 0.8cqw 0.8cqw;
          padding: 2.2cqw;
          background: linear-gradient(160deg, #1b2436 0%, #090d16 100%);
          border: 0.45cqw solid rgba(148, 185, 225, 0.42);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.55),
            inset 0 0 0 0.25cqw rgba(255, 255, 255, 0.08);
        }

        .course .laptop-camera {
          position: absolute;
          top: 0.9cqw;
          left: 50%;
          width: 0.9cqw;
          height: 0.9cqw;
          border-radius: 50%;
          transform: translateX(-50%);
          background: #38bdf8;
          box-shadow: 0 0 6px rgba(56, 189, 248, 0.7);
        }

        .course .laptop-screen {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 1.2cqw;
          overflow: hidden;
          background: #040b24;
        }

        .course .laptop-wallpaper {
          position: absolute;
          inset: -12%;
          background:
            repeating-conic-gradient(
              from 215deg at 88% 92%,
              rgba(255, 255, 255, 0.85) 0deg 6deg,
              rgba(37, 99, 235, 0.95) 6deg 15deg,
              rgba(14, 165, 233, 0.9) 15deg 22deg,
              rgba(7, 23, 66, 0.95) 22deg 30deg
            );
          filter: blur(1.2px);
          transform: scale(1.08);
        }

        .course .laptop-glare {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            125deg,
            rgba(255, 255, 255, 0.16) 0%,
            transparent 42%
          );
          pointer-events: none;
        }

        .course .laptop-base {
          position: relative;
          width: 112%;
          height: 2.8cqw;
          margin-left: -6%;
          border-radius: 0 0 1.8cqw 1.8cqw;
          background: linear-gradient(90deg, #1e293b 0%, #64748b 25%, #334155 50%, #64748b 78%, #1e293b 100%);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
        }

        .course .laptop-notch {
          position: absolute;
          top: 0;
          left: 50%;
          width: 11cqw;
          height: 0.9cqw;
          transform: translateX(-50%);
          border-radius: 0 0 0.8cqw 0.8cqw;
          background: #0f172a;
        }

        /* Smartphone sliding in from right into docked position */
        .course .phone-3d-enter {
          position: absolute;
          right: 6cqw;
          bottom: 12cqw;
          width: 24cqw;
          aspect-ratio: 9 / 18.8;
          transform-style: preserve-3d;
          animation: phoneSlideFromRight 1.35s cubic-bezier(0.16, 1, 0.3, 1) both;
          will-change: transform, opacity;
        }

        .course .phone-body {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 3.4cqw;
          padding: 1.1cqw;
          background: linear-gradient(155deg, #2a374a 0%, #0b111c 100%);
          border: 0.45cqw solid rgba(125, 211, 252, 0.45);
          box-shadow:
            -12px 18px 36px rgba(0, 0, 0, 0.65),
            0 0 28px rgba(38, 171, 226, 0.22);
        }

        .course .phone-camera-dot {
          position: absolute;
          top: 2.1cqw;
          left: 50%;
          width: 1.4cqw;
          height: 1.4cqw;
          border-radius: 50%;
          transform: translateX(-50%);
          background: #020617;
          box-shadow: inset 0 0 0 0.25cqw rgba(56, 189, 248, 0.65);
          z-index: 2;
        }

        .course .phone-screen {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 2.5cqw;
          overflow: hidden;
          background:
            radial-gradient(circle at 82% 88%, rgba(56, 189, 248, 0.65), transparent 46%),
            radial-gradient(circle at 28% 42%, rgba(235, 214, 178, 0.42), transparent 42%),
            linear-gradient(165deg, #07131e 0%, #040912 65%, #092638 100%);
        }

        .course .phone-wave {
          position: absolute;
          inset: -15%;
          border-radius: 45%;
          border: 2.4cqw solid rgba(224, 242, 254, 0.25);
          transform: rotate(-28deg) translateX(12%);
          filter: blur(2.2cqw);
        }

        .course .phone-glare {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.14) 0%,
            transparent 48%
          );
          pointer-events: none;
        }

        .course .device-floor {
          position: absolute;
          left: 8%;
          right: 8%;
          bottom: 8cqw;
          height: 5cqw;
          border-radius: 50%;
          background: rgba(1, 5, 54, 0.85);
          filter: blur(2.5cqw);
        }

        @keyframes phoneSlideFromRight {
          0% {
            opacity: 0;
            transform: translate3d(135%, 0, 0) rotateY(-14deg);
          }
          70% {
            opacity: 1;
            transform: translate3d(-3%, 0, 0) rotateY(2deg);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) rotateY(0deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .course .phone-3d-enter {
            animation: none;
            transform: none;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}