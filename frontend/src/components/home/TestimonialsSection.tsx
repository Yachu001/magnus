"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import {
  BatteryFull,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Play,
  Share2,
  Signal,
  ThumbsUp,
  Wifi,
} from "lucide-react";

interface Testimonial {
  videoId: string;
  name: string;
  handle: string;
  role: string;
  views: string;
  likes: string;
  comments: string;
  caption: string;
  thumbnail: string;
}

// Replace videoId and thumbnail with your actual YouTube Shorts IDs and images.
const TESTIMONIALS: Testimonial[] = [
  {
    videoId: "aqz-KE-bpKQ",
    name: "Arjun Nair",
    handle: "@arjun_magnus",
    role: "Mobile & Laptop Technician",
    views: "43K views",
    likes: "4.3K",
    comments: "184",
    caption: "Mobile & Laptop Technician Testimonial #shorts #magnus #mobilerepair",
    thumbnail: "https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
  },
  {
    videoId: "eRsGyueVLvQ",
    name: "Rahul Menon",
    handle: "@rahul_tech",
    role: "Laptop Repair Specialist",
    views: "24K views",
    likes: "2.1K",
    comments: "96",
    caption: "From zero experience to fixing motherboards in 3 months! #shorts #laptoprepair",
    thumbnail: "https://i.ytimg.com/vi/eRsGyueVLvQ/hqdefault.jpg",
  },
  {
    videoId: "R6MlUcmOul8",
    name: "Sneha Krishnan",
    handle: "@sneha_fixes",
    role: "Chip-Level Technician",
    views: "38K views",
    likes: "3.8K",
    comments: "142",
    caption: "How Magnus helped me launch my own repair studio #shorts #magnus",
    thumbnail: "https://i.ytimg.com/vi/R6MlUcmOul8/hqdefault.jpg",
  },
  {
    videoId: "M7lc1UVf-VE",
    name: "Faisal Rahman",
    handle: "@faisal_repairs",
    role: "Mobile Repair Technician",
    views: "12K views",
    likes: "1.4K",
    comments: "58",
    caption: "Hands-on training made all the difference! #shorts #mobilerepair",
    thumbnail: "https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg",
  },
  {
    videoId: "WhWc3b3KhnY",
    name: "Meera Joseph",
    handle: "@meera_magnus",
    role: "Laptop Technician",
    views: "28K views",
    likes: "2.9K",
    comments: "110",
    caption: "Best practical electronics course in Kerala #shorts #magnusgraduate",
    thumbnail: "https://i.ytimg.com/vi/WhWc3b3KhnY/hqdefault.jpg",
  },
  {
    videoId: "_cMxraX_5RE",
    name: "Karthik Das",
    handle: "@karthik_tech",
    role: "Hardware Engineer",
    views: "31K views",
    likes: "3.1K",
    comments: "129",
    caption: "Got placed immediately after completing my diploma! #shorts #techcareer",
    thumbnail: "https://i.ytimg.com/vi/_cMxraX_5RE/hqdefault.jpg",
  },
];

const COUNT = TESTIMONIALS.length;
const DURATION = 4500;

function ShortsIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z"
        fill="#26abe2"
      />
      <path d="M10 14.65v-5.3L15 12l-5 2.65z" fill="#010536" />
    </svg>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const running = inView && !playing && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setActive((c) => (c + 1) % COUNT),
      DURATION
    );
    return () => clearTimeout(timer);
  }, [active, running]);

  const current = TESTIMONIALS[active];

  const select = (index: number) => {
    setActive((index + COUNT) % COUNT);
    setPlaying(false);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="yts yts-light"
      aria-labelledby="yts-title"
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") select(active - 1);
        if (e.key === "ArrowRight") select(active + 1);
      }}
    >
      <style>{`
        .yts.yts-light {
          position: relative;
          background:
            radial-gradient(circle at 18% 82%, rgba(38, 171, 226, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 82% 16%, rgba(14, 24, 70, 0.08) 0%, transparent 55%),
            linear-gradient(180deg, #f8fafc 0%, #f2f2f2 55%, #ffffff 100%);
          color: #0e1846;
          padding: 88px 0 72px;
          overflow: hidden;
          font-family: var(--font-satoshi), -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Header */
        .yts-light .yts-header {
          text-align: center;
          margin-bottom: 48px;
          padding: 0 16px;
        }

        .yts-light .yts-header h2 {
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          line-height: 1.1;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(28px, 4vw, 46px);
          font-weight: 600;
          letter-spacing: -0.015em;
          color: #0e1846;
        }

        .yts-light .yts-header p {
          margin: 8px auto 0;
          max-width: 46ch;
          font-size: 16px;
          line-height: 1.55;
          color: #475569;
        }

        /* Stage Layout */
        .yts-light .yts-stage {
          --phone-h: clamp(500px, 68vh, 620px);
          --phone-w: calc(var(--phone-h) / 2.08);
          --gap: clamp(10px, 1.4vw, 20px);
          --card-w: min(
            calc(var(--phone-h) * 0.42),
            calc((min(50vw, 720px) - var(--phone-w) / 2 - 2 * var(--gap) - 12px) / 2)
          );
          --card-h: calc(var(--card-w) / 0.58);
          position: relative;
          height: var(--phone-h);
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* Side Floating Navigation Buttons */
        .yts-light .yts-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(14, 24, 70, 0.16);
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          color: #010536;
          display: grid;
          place-items: center;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(14, 24, 70, 0.12);
          transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .yts-light .yts-nav-btn:hover {
          background: #26abe2;
          border-color: #26abe2;
          color: #010536;
          transform: translateY(-50%) scale(1.06);
        }
        .yts-light .yts-nav-prev {
          left: clamp(12px, 3vw, 40px);
        }
        .yts-light .yts-nav-next {
          right: clamp(12px, 3vw, 40px);
        }

        /* Active Center Phone Frame */
        .yts-light .yts-phone {
          position: absolute;
          z-index: 5;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: var(--phone-w);
          height: var(--phone-h);
          box-sizing: border-box;
          padding: 9px;
          background: #0b1128;
          border-radius: 44px;
          border: 1.5px solid rgba(38, 171, 226, 0.55);
          box-shadow:
            inset 0 0 0 2px #1e2952,
            0 28px 60px rgba(14, 24, 70, 0.22),
            0 0 36px rgba(38, 171, 226, 0.16);
        }

        .yts-light .yts-screen {
          position: relative;
          height: 100%;
          width: 100%;
          border-radius: 35px;
          overflow: hidden;
          background: #000;
          display: flex;
          flex-direction: column;
        }

        /* Dynamic Island */
        .yts-light .yts-island {
          position: absolute;
          z-index: 8;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 30%;
          max-width: 90px;
          height: 22px;
          border-radius: 20px;
          background: #000;
        }

        /* Status Bar overlaid on top of video */
        .yts-light .yts-status {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 7;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          font-size: 11.5px;
          font-weight: 700;
          color: #fff;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
          pointer-events: none;
        }
        .yts-light .yts-status span {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        /* Shorts Top App Bar */
        .yts-light .yts-topbar {
          position: absolute;
          top: 40px;
          left: 0;
          right: 0;
          z-index: 7;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 4px 14px;
          color: #fff;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
          pointer-events: none;
        }
        .yts-light .yts-topbar-brand {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        /* Video / Media Layer inside Phone */
        .yts-light .yts-media {
          position: relative;
          flex: 1;
          width: 100%;
          height: 100%;
          background: #000;
          overflow: hidden;
          animation: yts-fade 0.45s ease;
        }
        .yts-light .yts-media img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .yts-light .yts-media iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
        .yts-light .yts-media-gradient {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(1, 5, 54, 0.55) 0%, transparent 22%, transparent 55%, rgba(1, 5, 54, 0.88) 100%);
          pointer-events: none;
        }

        /* Center Play Button */
        .yts-light .yts-play {
          position: absolute;
          z-index: 6;
          left: 50%;
          top: 46%;
          transform: translate(-50%, -50%);
          width: 58px;
          height: 58px;
          border-radius: 50%;
          border: 1.5px solid rgba(255, 255, 255, 0.85);
          background: rgba(1, 5, 54, 0.72);
          backdrop-filter: blur(6px);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .yts-light .yts-play:hover {
          transform: translate(-50%, -50%) scale(1.1);
          background: #26abe2;
          border-color: #26abe2;
          color: #010536;
        }
        .yts-light .yts-play svg {
          margin-left: 3px;
        }

        /* Right Side Action Rail */
        .yts-light .yts-rail {
          position: absolute;
          z-index: 6;
          right: 10px;
          bottom: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          color: #fff;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75);
          pointer-events: none;
        }
        .yts-light .yts-rail-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          font-size: 10px;
          font-weight: 600;
        }
        .yts-light .yts-rail-avatar {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          border: 1.5px solid #26abe2;
          overflow: hidden;
          margin-top: 2px;
        }
        .yts-light .yts-rail-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: static;
        }

        /* Bottom Overlay Info inside Phone */
        .yts-light .yts-overlay-info {
          position: absolute;
          z-index: 6;
          left: 12px;
          right: 54px;
          bottom: 22px;
          color: #fff;
          pointer-events: none;
        }
        .yts-light .yts-channel-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 7px;
        }
        .yts-light .yts-channel-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #26abe2, #0e1846);
          display: grid;
          place-items: center;
          font-size: 11px;
          font-weight: 700;
          flex: none;
        }
        .yts-light .yts-channel-meta {
          min-width: 0;
          line-height: 1.15;
        }
        .yts-light .yts-channel-meta strong {
          display: block;
          font-size: 11.5px;
          font-weight: 700;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .yts-light .yts-channel-meta small {
          font-size: 9.5px;
          color: rgba(255, 255, 255, 0.8);
        }
        .yts-light .yts-caption {
          margin: 0 0 8px;
          font-size: 10.5px;
          line-height: 1.32;
          color: rgba(255, 255, 255, 0.94);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Home Indicator */
        .yts-light .yts-home {
          position: absolute;
          z-index: 7;
          bottom: 5px;
          left: 50%;
          transform: translateX(-50%);
          width: 34%;
          height: 3.5px;
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.78);
          pointer-events: none;
        }

        /* Side Cards */
        .yts-light .yts-card {
          position: absolute;
          top: 50%;
          width: var(--card-w);
          height: var(--card-h);
          border-radius: 16px;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid rgba(14, 24, 70, 0.14);
          box-shadow: 0 14px 32px rgba(14, 24, 70, 0.12);
          transform: translate(-50%, -50%);
          transition:
            left 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.4s ease,
            transform 0.35s ease,
            border-color 0.25s ease,
            visibility 0.4s;
          cursor: pointer;
          padding: 0;
          text-align: left;
        }
        .yts-light .yts-card:hover {
          transform: translate(-50%, -53%) scale(1.03);
          border-color: #26abe2;
          box-shadow: 0 20px 40px rgba(14, 24, 70, 0.18);
        }
        .yts-light .yts-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .yts-light .yts-card-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(1, 5, 54, 0.18) 0%, transparent 35%, rgba(1, 5, 54, 0.88) 100%);
        }
        .yts-light .yts-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #26abe2;
          color: #010536;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.06em;
          padding: 3px 7px;
          border-radius: 4px;
        }
        .yts-light .yts-card-meta {
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 12px;
          color: #fff;
        }
        .yts-light .yts-card-views {
          font-size: 10px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.84);
          margin-bottom: 3px;
        }
        .yts-light .yts-card-title {
          font-family: var(--font-clash), sans-serif;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.25;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .yts-light .yts-card-role {
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.76);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-top: 2px;
        }

        /* Pagination Dots */
        .yts-light .yts-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 32px;
        }
        .yts-light .yts-dot {
          width: 24px;
          height: 24px;
          display: grid;
          place-items: center;
          border: 0;
          padding: 0;
          background: none;
          cursor: pointer;
        }
        .yts-light .yts-dot span {
          width: 8px;
          height: 6px;
          border-radius: 9px;
          overflow: hidden;
          background: rgba(14, 24, 70, 0.2);
          transition: width 0.25s ease;
        }
        .yts-light .yts-dot-active { width: 48px; }
        .yts-light .yts-dot-active span { width: 40px; background: #26abe2; }
        .yts-light .yts-dot-active i {
          display: block;
          height: 100%;
          background: #010536;
          transform-origin: left;
          animation: yts-fill ${DURATION}ms linear forwards;
        }
        @keyframes yts-fill { from { transform: scaleX(0); } }
        @keyframes yts-fade { from { opacity: 0.35; } }

        .yts-light button:focus-visible {
          outline: 2px solid #010536;
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          .yts-light * { animation: none !important; transition: none !important; }
        }

        /* Responsive Mobile */
        @media (max-width: 900px) {
          .yts-light {
            padding: 64px 0 56px;
          }
          .yts-light .yts-stage {
            --phone-h: min(70vh, 560px);
            --phone-w: min(82vw, calc(var(--phone-h) / 2.08));
            touch-action: pan-y;
          }
          .yts-light .yts-card {
            display: none;
          }
        }
      `}</style>

      {/* Section Header */}
      <header className="yts-header">
        <h2 id="yts-title">
          <ShortsIcon size={34} />
          Student Testimonials
        </h2>
        <p>Magnus graduates on what they learned and where it took them.</p>
      </header>

      {/* Interactive Stage */}
      <div
        className="yts-stage"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) select(active + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <button
          type="button"
          className="yts-nav-btn yts-nav-prev"
          onClick={() => select(active - 1)}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          className="yts-nav-btn yts-nav-next"
          onClick={() => select(active + 1)}
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} />
        </button>

        {/* Center Active Smartphone */}
        <div className="yts-phone">
          <div className="yts-screen">
            <div className="yts-island" aria-hidden="true" />
            <div className="yts-status" aria-hidden="true">
              <span>9:41</span>
              <span>
                <Signal size={12} />
                <Wifi size={12} />
                <BatteryFull size={15} />
              </span>
            </div>

            {!playing && (
              <div className="yts-topbar" aria-hidden="true">
                <div className="yts-topbar-brand">
                  <ShortsIcon size={18} />
                  Shorts
                </div>
              </div>
            )}

            <div className="yts-media" key={current.videoId}>
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${current.videoId}?autoplay=1&playsinline=1&rel=0`}
                  title={`${current.name} testimonial`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={current.thumbnail}
                    alt={`${current.name} testimonial`}
                  />
                  <div className="yts-media-gradient" aria-hidden="true" />
                  <button
                    type="button"
                    className="yts-play"
                    aria-label={`Play ${current.name}'s testimonial`}
                    onClick={() => setPlaying(true)}
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                </>
              )}
            </div>

            {/* Hide overlays while the YouTube player iframe is active */}
            {!playing && (
              <>
                <div className="yts-rail" aria-hidden="true">
                  <div className="yts-rail-item">
                    <ThumbsUp size={20} />
                    <span>{current.likes}</span>
                  </div>
                  <div className="yts-rail-item">
                    <MessageSquare size={20} />
                    <span>{current.comments}</span>
                  </div>
                  <div className="yts-rail-item">
                    <Share2 size={20} />
                    <span>Share</span>
                  </div>
                  <div className="yts-rail-avatar">
                    <img src={current.thumbnail} alt="" />
                  </div>
                </div>

                <div className="yts-overlay-info">
                  <div className="yts-channel-row">
                    <div className="yts-channel-avatar">
                      {current.name.charAt(0)}
                    </div>
                    <div className="yts-channel-meta">
                      <strong>{current.handle}</strong>
                      <small>Magnus Graduate</small>
                    </div>
                  </div>
                  <p className="yts-caption">{current.caption}</p>
                </div>
              </>
            )}

            {!playing && <div className="yts-home" aria-hidden="true" />}
          </div>
        </div>

        {/* Surrounding Carousel Cards */}
        {TESTIMONIALS.map((item, i) => {
          let offset = i - active;
          if (offset > COUNT / 2) offset -= COUNT;
          if (offset < -COUNT / 2) offset += COUNT;

          const isVisible = offset !== 0 && Math.abs(offset) <= 2;

          let left = "50%";
          if (offset === -1) {
            left = "calc(50% - var(--phone-w)/2 - var(--gap) - var(--card-w)/2)";
          } else if (offset === -2) {
            left = "calc(50% - var(--phone-w)/2 - 2*var(--gap) - 1.5*var(--card-w))";
          } else if (offset === 1) {
            left = "calc(50% + var(--phone-w)/2 + var(--gap) + var(--card-w)/2)";
          } else if (offset <= -3) {
            left = "calc(50% - var(--phone-w)/2 - 3*var(--gap) - 2.5*var(--card-w))";
          } else if (offset >= 3) {
            left = "calc(50% + var(--phone-w)/2 + 3*var(--gap) + 2.5*var(--card-w))";
          } else if (offset === 2) {
            left = "calc(50% + var(--phone-w)/2 + 2*var(--gap) + 1.5*var(--card-w))";
          }

          const style: React.CSSProperties = {
            left,
            opacity: isVisible ? (Math.abs(offset) === 2 ? 0.72 : 1) : 0,
            visibility: isVisible ? undefined : "hidden",
            zIndex: isVisible ? 4 - Math.abs(offset) : 1,
          };

          return (
            <button
              key={item.videoId}
              type="button"
              className="yts-card"
              style={style}
              onClick={() => select(i)}
              aria-label={`Select ${item.name}'s testimonial`}
            >
              <img src={item.thumbnail} alt={item.name} />
              <div className="yts-card-scrim" aria-hidden="true" />
              <span className="yts-badge">
                <Play size={8} fill="#010536" color="#010536" />
                SHORTS
              </span>
              <div className="yts-card-meta">
                <div className="yts-card-views">{item.views}</div>
                <div className="yts-card-title">{item.name}</div>
                <div className="yts-card-role">{item.role}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="yts-dots" role="group" aria-label="Choose testimonial">
        {TESTIMONIALS.map((item, i) => (
          <button
            key={item.videoId}
            type="button"
            aria-current={i === active}
            aria-label={`Show ${item.name}'s testimonial`}
            className={`yts-dot ${i === active ? "yts-dot-active" : ""}`}
            onClick={() => select(i)}
          >
            <span>{i === active && running && <i key={active} />}</span>
          </button>
        ))}
      </div>
    </section>
  );
}