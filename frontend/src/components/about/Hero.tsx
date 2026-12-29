"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroSlide {
  id: number;
  src: string;
  alt: string;
}

// Temporary placeholder slides: replace with your final high-res images later.
const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=80",
    alt: "Hands-on mobile and laptop repair lab training",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
    alt: "Chip-level motherboard diagnostics and circuit engineering",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80",
    alt: "Students practicing electronics inspection in the lab",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1920&q=80",
    alt: "Technical mentoring and career readiness session",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80",
    alt: "Magnus Institute of Technology campus and training space",
  },
];

const SLIDE_INTERVAL = 4500;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || HERO_SLIDES.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#010536] px-4 py-16 text-center text-white sm:px-6 lg:px-8"
      aria-labelledby="hero-about-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 5 Auto-Sliding Full-Screen Background Images */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className={`h-full w-full object-cover object-center transition-transform duration-[5500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Navy Scrim for Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(1,5,54,0.45)_0%,rgba(1,5,54,0.86)_100%)]"
      />

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-4">
        <span className="inline-flex items-center rounded-full border border-[#26abe2]/55 bg-[#010536]/75 px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[#26abe2] uppercase backdrop-blur-sm">
          Know More
        </span>

        <h1
          id="hero-about-title"
          className="font-[family-name:var(--font-clash)] text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          About Us
        </h1>

        <p className="max-w-xl font-[family-name:var(--font-satoshi)] text-sm leading-relaxed text-white/85 sm:text-base">
          Magnus Institute of Technology trains technicians in hands-on
          smartphone and laptop chip-level engineering with industry-aligned
          labs and career support.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#mission-vision"
            className="inline-flex items-center gap-2 rounded-full bg-[#26abe2] px-6 py-2.5 text-sm font-semibold text-[#010536] no-underline transition hover:bg-[#3ab8ee]"
          >
            <span>Explore Institute</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Slide Indicators */}
      <div
        className="absolute right-0 bottom-7 left-0 z-10 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Hero background slides"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full border-0 transition-all duration-300 ${
                isActive
                  ? "w-8 bg-[#26abe2]"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}