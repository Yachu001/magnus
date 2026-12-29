"use client";

import { useState } from "react";
import { Award, CheckCircle2, FileCheck2, ShieldCheck, X } from "lucide-react";

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  authority: string;
  framework: string;
  levelOrId: string;
  summary: string;
  image: string;
  alt: string;
  highlights: string[];
}

const makeDummyCertImage = (label: string, subLabel: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="140" viewBox="0 0 320 140">
      <rect width="320" height="140" rx="12" fill="#010536"/>
      <circle cx="52" cy="70" r="24" fill="#26abe2" fill-opacity="0.22" stroke="#26abe2" stroke-width="2"/>
      <circle cx="52" cy="70" r="8" fill="#26abe2"/>
      <text x="94" y="64" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="700">${label}</text>
      <text x="94" y="90" fill="#7dd3fc" font-family="Arial, sans-serif" font-size="13" font-weight="600">${subLabel}</text>
    </svg>`
  )}`;

const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "tssc",
    code: "CERT 01",
    title: "TSSC Skill Certification",
    authority: "Telecom Sector Skill Council",
    framework: "NSQF Aligned",
    levelOrId: "TP ID: TSSC-2526-43757",
    summary:
      "Industry-recognized telecom and handheld device credential aligned with national skill standards.",
    image: makeDummyCertImage("TSSC", "Skill Certification"),
    alt: "Telecom Sector Skill Council certification preview",
    highlights: [
      "17 Magnus branches accredited",
      "Practical diagnostics & service validation",
      "Recognized across telecom service workflows",
    ],
  },
  {
    id: "essci",
    code: "CERT 02",
    title: "ESSCI Electronics Credential",
    authority: "Electronic Sector Skill Council of India",
    framework: "NSQF Aligned",
    levelOrId: "TP ID: TP/379",
    summary:
      "Structured electronics certification focused on board-level inspection, testing, and rework.",
    image: makeDummyCertImage("ESSCI", "Electronics Credential"),
    alt: "ESSCI certification preview",
    highlights: [
      "Hardware & schematic competency checks",
      "Lab-verified soldering discipline",
      "Aligned with electronics sector pathways",
    ],
  },
  {
    id: "ncvet",
    code: "CERT 03",
    title: "NCVET Recognition",
    authority: "National Council for Vocational Education & Training",
    framework: "National Framework",
    levelOrId: "NSQF Qualification",
    summary:
      "Benchmarking vocational outcomes so graduates can transition smoothly into technical roles.",
    image: makeDummyCertImage("NCVET", "National Recognition"),
    alt: "NCVET recognition badge",
    highlights: [
      "Standardized assessment criteria",
      "Clear occupational role mapping",
      "Supports domestic & overseas profiles",
    ],
  },
  {
    id: "magnus-diploma",
    code: "CERT 04",
    title: "Magnus Chip-Level Diploma",
    authority: "Magnus Institute of Technology",
    framework: "Practical Lab Track",
    levelOrId: "Smartphone & Laptop",
    summary:
      "Institutional completion record documenting hands-on BGA rework, fault-finding, and lab hours.",
    image: makeDummyCertImage("MAGNUS", "Chip-Level Diploma"),
    alt: "Magnus Institute of Technology diploma credential",
    highlights: [
      "Micro-soldering & power-rail portfolio",
      "Faculty-evaluated repair case studies",
      "Access to alumni & forum support",
    ],
  },
];

export default function CertificationsSection() {
  const [selected, setSelected] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="cert-section"
    >
      <style>{`
        .cert-section {
          position: relative;
          background:
            radial-gradient(circle at 12% 18%, rgba(38, 171, 226, 0.11) 0%, transparent 42%),
            radial-gradient(circle at 88% 82%, rgba(14, 24, 70, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, #f8fafc 0%, #f2f2f2 50%, #ffffff 100%);
          color: #0e1846;
          padding: 5.5rem 0;
          overflow: hidden;
          font-family: var(--font-satoshi), -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .cert-edge-top,
        .cert-edge-bottom {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cert-edge-top {
          margin-bottom: 2.5rem;
        }

        .cert-edge-bottom {
          margin-top: 2.75rem;
        }

        .cert-edge-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(
            90deg,
            rgba(14, 24, 70, 0.08),
            rgba(38, 171, 226, 0.55),
            rgba(14, 24, 70, 0.08)
          );
        }

        .cert-edge-text {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(0.78rem, 1.1vw, 0.92rem);
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 1px rgba(14, 24, 70, 0.55);
          white-space: nowrap;
          user-select: none;
        }

        .cert-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .cert-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .cert-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #26abe2;
          margin-bottom: 0.5rem;
        }

        .cert-header h2 {
          margin: 0;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 600;
          line-height: 1.1;
          letter-spacing: -0.015em;
          color: #0e1846;
        }

        .cert-header p {
          margin: 0;
          max-width: 44ch;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #475569;
        }

        .cert-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .cert-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          background: #ffffff;
          border: 1px solid rgba(14, 24, 70, 0.12);
          border-radius: 22px;
          padding: 1.35rem;
          box-shadow: 0 10px 28px rgba(1, 5, 54, 0.05);
          transition:
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .cert-card:hover {
          transform: translateY(-5px);
          border-color: #26abe2;
          box-shadow: 0 20px 42px rgba(1, 5, 54, 0.12);
        }

        .cert-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .cert-code {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #010536;
          background: rgba(38, 171, 226, 0.14);
          padding: 0.3rem 0.65rem;
          border-radius: 999px;
        }

        .cert-pill {
          font-size: 0.72rem;
          font-weight: 600;
          color: #475569;
        }

        .cert-preview {
          position: relative;
          height: 156px;
          border-radius: 16px;
          background: linear-gradient(145deg, #010536 0%, #0e1846 100%);
          border: 1px solid rgba(38, 171, 226, 0.24);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          overflow: hidden;
        }

        .cert-preview::after {
          content: "";
          position: absolute;
          inset: 10px;
          border: 1px dashed rgba(255, 255, 255, 0.22);
          border-radius: 11px;
          pointer-events: none;
        }

        .cert-preview img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          z-index: 1;
          transition: transform 0.3s ease;
        }

        .cert-card:hover .cert-preview img {
          transform: scale(1.04);
        }

        .cert-read-more {
          width: 100%;
          border: 1px solid rgba(14, 24, 70, 0.14);
          background: #f8fafc;
          color: #010536;
          border-radius: 999px;
          padding: 0.6rem 1rem;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        .cert-read-more:hover,
        .cert-read-more:focus-visible {
          background: #010536;
          border-color: #010536;
          color: #ffffff;
          outline: none;
        }

        /* Modal */
        .cert-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1050;
          background: rgba(1, 5, 54, 0.72);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .cert-modal {
          position: relative;
          width: 100%;
          max-width: 540px;
          background: #ffffff;
          color: #0e1846;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 0 28px 68px rgba(1, 5, 54, 0.35);
          border: 1px solid rgba(38, 171, 226, 0.35);
        }

        .cert-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: 1px solid rgba(14, 24, 70, 0.14);
          background: #f8fafc;
          color: #010536;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .cert-modal-title {
          margin: 0 0 0.35rem;
          font-family: var(--font-clash), sans-serif;
          font-size: 1.6rem;
          font-weight: 600;
          line-height: 1.25;
          color: #0e1846;
        }

        .cert-modal-authority {
          margin: 0 0 0.75rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: #26abe2;
        }

        .cert-modal-summary {
          margin: 0 0 1rem;
          font-size: 0.92rem;
          line-height: 1.55;
          color: #475569;
        }

        .cert-modal-list {
          list-style: none;
          padding: 0;
          margin: 1rem 0 0;
          display: grid;
          gap: 0.6rem;
        }

        .cert-modal-list li {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.92rem;
          color: #334155;
        }

        @media (max-width: 1100px) {
          .cert-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .cert-section {
            padding: 4rem 0;
          }
          .cert-grid {
            grid-template-columns: 1fr;
          }
          .cert-edge-text {
            letter-spacing: 0.14em;
            font-size: 0.72rem;
          }
        }
      `}</style>

      {/* Top Bordered Section Title */}
      <div className="cert-edge-top" aria-hidden="true">
        <span className="cert-edge-line" />
        <span className="cert-edge-text">Accredited Credentials</span>
        <span className="cert-edge-line" />
      </div>

      <div className="cert-container">
        <header className="cert-header">
          <div>
            <div className="cert-eyebrow">
              <ShieldCheck size={15} aria-hidden="true" />
              Certifications
            </div>
            <h2 id="certifications-heading">Industry-Aligned Credentials</h2>
          </div>
          <p>
            Four core certifications and recognition tracks supporting our
            practical smartphone and laptop training pathways.
          </p>
        </header>

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-top-row">
                <span className="cert-code">{cert.code}</span>
                <span className="cert-pill">{cert.framework}</span>
              </div>

              <div className="cert-preview">
                <img
                  src={cert.image}
                  alt={cert.alt}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fb) return;
                    img.dataset.fb = "1";
                    img.src = makeDummyCertImage(cert.code, cert.framework);
                  }}
                />
              </div>

              <button
                type="button"
                className="cert-read-more"
                onClick={() => setSelected(cert)}
                aria-label={`Read more about ${cert.title}`}
              >
                Read more
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Bordered Section Title */}
      <div className="cert-edge-bottom" aria-hidden="true">
        <span className="cert-edge-line" />
        <span className="cert-edge-text">Skill India &amp; Lab Standards</span>
        <span className="cert-edge-line" />
      </div>

      {selected && (
        <div
          className="cert-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-close"
              onClick={() => setSelected(null)}
              aria-label="Close certification details"
            >
              <X size={18} />
            </button>

            <div className="cert-eyebrow">
              <Award size={15} aria-hidden="true" />
              {selected.framework} · {selected.levelOrId}
            </div>

            <h3 className="cert-modal-title">{selected.title}</h3>
            <p className="cert-modal-authority">{selected.authority}</p>
            <p className="cert-modal-summary">{selected.summary}</p>

            <ul className="cert-modal-list">
              {selected.highlights.map((point) => (
                <li key={point}>
                  <CheckCircle2
                    size={16}
                    color="#26abe2"
                    style={{ flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                marginTop: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.82rem",
                color: "#475569",
              }}
            >
              <FileCheck2 size={16} color="#010536" aria-hidden="true" />
              <span>
                Verification details are issued upon batch completion and
                assessment clearance.
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}