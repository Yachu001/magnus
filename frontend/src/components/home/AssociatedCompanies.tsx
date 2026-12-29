'use client';

import { useState } from 'react';

interface PartnerCompany {
  id: string;
  name: string;
  src: string;
  alt: string;
}

const PARTNER_COMPANIES: PartnerCompany[] = [
  { id: 'apple', name: 'Apple', src: '/images/partners/apple.jpg', alt: 'Apple partner logo' },
  { id: 'samsung', name: 'Samsung', src: '/images/partners/samsung.jpg', alt: 'Samsung partner logo' },
  { id: 'huawei', name: 'Huawei', src: '/images/partners/huawei.jpg', alt: 'Huawei partner logo' },
  { id: 'lenovo', name: 'Lenovo', src: '/images/partners/lenovo.jpg', alt: 'Lenovo partner logo' },
  { id: 'motorola', name: 'Motorola', src: '/images/partners/motorola.jpg', alt: 'Motorola partner logo' },
  { id: 'oppo', name: 'Oppo', src: '/images/partners/oppo.jpg', alt: 'Oppo partner logo' },
  { id: 'realme', name: 'Realme', src: '/images/partners/realme.jpg', alt: 'Realme partner logo' },
  { id: 'vivo', name: 'Vivo', src: '/images/partners/vivo.jpg', alt: 'Vivo partner logo' },
];

const ROW_ONE = PARTNER_COMPANIES.slice(0, 4);
const ROW_TWO = PARTNER_COMPANIES.slice(4, 8);

const fallbackSvg = (label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48" viewBox="0 0 160 48">
      <rect width="160" height="48" rx="8" fill="#f6f8fb"/>
      <text x="80" y="30" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0e1846">${label}</text>
    </svg>`
  )}`;

function PartnerCard({ company }: { company: PartnerCompany }) {
  return (
    <div className="ac-card">
      <div className="ac-logo-frame">
        <img
          src={company.src}
          alt={company.alt}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.dataset.fallback) return;
            img.dataset.fallback = '1';
            img.src = fallbackSvg(company.name.toUpperCase());
          }}
        />
      </div>
      <span className="ac-meta">{company.name}</span>
    </div>
  );
}

export default function AssociatedCompanies() {
  const [isPaused, setIsPaused] = useState(false);

  // Repeat each half-set enough times so wide viewports never show a gap during looping
  const rowOneLoop = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const rowTwoLoop = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <section className="ac-section" aria-labelledby="associated-companies-heading">
      <style>{`
        .ac-section {
          position: relative;
          background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 100%);
          padding: 5rem 0;
          border-top: 1px solid rgba(14, 24, 70, 0.06);
          border-bottom: 1px solid rgba(14, 24, 70, 0.06);
          overflow: hidden;
        }

        /* Side padding on both left and right edges */
        .ac-inner {
          max-width: 1360px;
          margin: 0 auto;
          padding-left: clamp(1.5rem, 6vw, 6rem);
          padding-right: clamp(1.5rem, 6vw, 6rem);
        }

        .ac-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .ac-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #26abe2;
          margin-bottom: 0.5rem;
        }

        .ac-eyebrow::before {
          content: '';
          width: 18px;
          height: 2px;
          background: #26abe2;
          border-radius: 2px;
        }

        .ac-title {
          margin: 0;
          font-size: clamp(2rem, 3.6vw, 2.85rem);
          font-weight: 700;
          line-height: 1.1;
          color: #0e1846;
        }

        .ac-subtitle {
          margin: 0;
          max-width: 440px;
          font-size: 0.95rem;
          line-height: 1.6;
          color: #526071;
        }

        .ac-pause-btn {
          border: 1px solid rgba(14, 24, 70, 0.14);
          background: #ffffff;
          color: #0e1846;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 0.55rem 1.1rem;
          border-radius: 999px;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }

        .ac-pause-btn:hover,
        .ac-pause-btn[aria-pressed='true'] {
          border-color: #26abe2;
          color: #010536;
          box-shadow: 0 6px 18px rgba(38, 171, 226, 0.16);
        }

        .ac-rows {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .ac-marquee-wrap {
          position: relative;
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
        }

        .ac-track-ltr,
        .ac-track-rtl {
          display: flex;
          width: max-content;
          gap: 1.25rem;
          padding: 0.35rem 0;
          will-change: transform;
        }

        /* Line 1: Left to Right */
        .ac-track-ltr {
          animation: acScrollLtr 26s linear infinite;
        }

        /* Line 2: Right to Left */
        .ac-track-rtl {
          animation: acScrollRtl 26s linear infinite;
        }

        .ac-marquee-wrap:hover .ac-track-ltr,
        .ac-marquee-wrap:hover .ac-track-rtl,
        .ac-paused .ac-track-ltr,
        .ac-paused .ac-track-rtl {
          animation-play-state: paused;
        }

        @keyframes acScrollLtr {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes acScrollRtl {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .ac-card {
          position: relative;
          flex: 0 0 220px;
          height: 126px;
          background: #ffffff;
          border: 1px solid rgba(14, 24, 70, 0.08);
          border-radius: 18px;
          padding: 1.15rem 1.35rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          box-shadow: 0 8px 24px rgba(1, 5, 54, 0.04);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.28s ease,
            box-shadow 0.28s ease;
        }

        .ac-card:hover {
          transform: translateY(-4px);
          border-color: rgba(38, 171, 226, 0.55);
          box-shadow: 0 16px 32px rgba(1, 5, 54, 0.09);
        }

        .ac-logo-frame {
          width: 100%;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .ac-logo-frame img {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          filter: grayscale(100%) contrast(1.05);
          opacity: 0.85;
          transition: filter 0.28s ease, opacity 0.28s ease, transform 0.28s ease;
        }

        .ac-card:hover .ac-logo-frame img {
          filter: grayscale(0%) contrast(1);
          opacity: 1;
          transform: scale(1.05);
        }

        .ac-meta {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #7c8b9d;
        }

        @media (max-width: 575.98px) {
          .ac-section {
            padding: 3.5rem 0;
          }

          .ac-card {
            flex: 0 0 175px;
            height: 114px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ac-track-ltr,
          .ac-track-rtl {
            animation: none;
          }
        }
      `}</style>

      <div className="ac-inner">
        <div className="ac-header">
          <div>
            <span className="ac-eyebrow">Industry Ecosystem</span>
            <h2 id="associated-companies-heading" className="ac-title">
              Associated Companies
            </h2>
          </div>

          <p className="ac-subtitle">
            Hardware ecosystems and device manufacturers aligned with our chip-level diagnostics curriculum.
          </p>

          <button
            type="button"
            className="ac-pause-btn"
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        </div>

        <div className={`ac-rows ${isPaused ? 'ac-paused' : ''}`}>
          {/* Line 1: Left to Right */}
          <div className="ac-marquee-wrap">
            <div className="ac-track-ltr">
              {rowOneLoop.map((company, idx) => (
                <PartnerCard key={`r1-${company.id}-${idx}`} company={company} />
              ))}
            </div>
          </div>

          {/* Line 2: Right to Left */}
          <div className="ac-marquee-wrap">
            <div className="ac-track-rtl">
              {rowTwoLoop.map((company, idx) => (
                <PartnerCard key={`r2-${company.id}-${idx}`} company={company} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}