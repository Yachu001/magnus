"use client";

import { useState } from "react";
import type React from "react";
import { ArrowDownRight, Download, ShieldCheck, X } from "lucide-react";

interface CoreValue {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  staggerClass: string;
}

const CORE_VALUES: CoreValue[] = [
  {
    title: "Integrity",
    description:
      "We uphold the highest ethical standards in education and operations.",
    icon: "/images/about/icon/core-values-1.webp",
    bgColor: "#26abe2",
    staggerClass: "cv-top",
  },
  {
    title: "Innovation",
    description:
      "We embrace emerging technologies to stay ahead of the curve.",
    icon: "/images/about/icon/core-values-2.webp",
    bgColor: "#1f98cc",
    staggerClass: "cv-mid",
  },
  {
    title: "Community",
    description:
      "We foster a supportive and collaborative learning environment.",
    icon: "/images/about/icon/core-values-3.webp",
    bgColor: "#1b85b3",
    staggerClass: "cv-bottom",
  },
  {
    title: "Adaptability",
    description: "We evolve continuously with the changing tech landscape.",
    icon: "/images/about/icon/core-values-4.webp",
    bgColor: "#18759e",
    staggerClass: "cv-mid",
  },
  {
    title: "Empowerment",
    description:
      "We equip learners with the skills and confidence to transform their careers.",
    icon: "/images/about/icon/core-values-5.webp",
    bgColor: "#15678a",
    staggerClass: "cv-top",
  },
];

const SETS_US_APART = [
  "Technical Excellence with hands-on learning",
  "Industry Connections for job placement",
  "Innovation-Driven Curriculum to stay future-ready",
  "Comprehensive Career Guidance & Entrepreneurial Support",
  "Master Communication Skills in Hindi and English",
  "Soft Skills & Career Guidance",
  "Experienced Faculty with Industry Expertise",
];

const NEXT_GEN_ITEMS = [
  {
    title: "Master Smartphone Repair",
    description:
      "Learn the latest repair techniques to excel in mobile service.",
    image: "/images/about/next-generation-1.webp",
    alt: "Mobile and laptop repairing bench",
    alignRightImg: false,
  },
  {
    title: "Advanced Laptop Repair Courses",
    description:
      "Gain multi-device repair expertise to enhance career prospects.",
    image: "/images/about/next-generation-2.webp",
    alt: "Mobile repairing institute lab",
    alignRightImg: false,
  },
  {
    title: "Hands-On Skill Development",
    description:
      "Train using industry-standard tools for real-world proficiency.",
    image: "/images/about/next-generation-3.webp",
    alt: "Phone repairing course practical session",
    alignRightImg: true,
  },
  {
    title: "Career Growth Opportunities",
    description: "Benefit from career guidance and entrepreneurial training.",
    image: "/images/about/next-generation-4.webp",
    alt: "Mobile mechanic course career support",
    alignRightImg: true,
  },
];

const AFFILIATION_BADGES = [
  {
    icon: "/images/about/co-icon-1.webp",
    label: "Industry Recognized Training",
  },
  {
    icon: "/images/about/co-icon-2.webp",
    label: "NSQF Aligned Training",
  },
  {
    icon: "/images/about/co-icon-3.webp",
    label: "Practical Skill-Based Learning",
  },
  {
    icon: "/images/about/co-icon-4.webp",
    label: "Quality Training by Affiliated Framework",
  },
];

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
    }, 1800);
  };

  return (
    <div className="about-page">
      <style>{`
        .about-page {
          background-color: #ffffff;
          color: #1a1a1a;
          font-family: var(--font-satoshi), -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .about-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .about-ptb {
          padding: 4.75rem 0;
        }

        .about-uline {
          position: relative;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2rem, 3.6vw, 2.85rem);
          font-weight: 600;
          color: #0e1846;
          text-align: center;
          margin: 0 0 3rem;
        }

        .about-uline::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: -14px;
          transform: translateX(-50%);
          width: 90px;
          height: 4px;
          background-color: #26abe2;
          border-radius: 2px;
        }

        /* 1. Hero Banner */
        .about-hero {
          position: relative;
          min-height: 350px;
          background-image: url("/images/about.webp");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          z-index: 1;
        }

        .about-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(1, 5, 54, 0.58);
          z-index: -1;
        }

        .about-hero h1 {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2.15rem, 4vw, 3.1rem);
          font-weight: 600;
          color: #ffffff;
          line-height: 1.15;
          margin: 0;
        }

        .about-hero h1 span {
          display: block;
          font-family: var(--font-satoshi), sans-serif;
          font-size: clamp(0.95rem, 1.4vw, 1.15rem);
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.92);
          margin-top: 0.4rem;
        }

        /* 2. Company Overview Intro */
        .about-intro {
          background-color: #f2f2f2;
          text-align: center;
        }

        .about-intro h2 {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 600;
          color: #0e1846;
          line-height: 1.15;
          margin: 0 0 0.75rem;
        }

        .about-intro h2 span {
          display: block;
          font-family: var(--font-satoshi), sans-serif;
          font-size: clamp(1.25rem, 2.2vw, 1.75rem);
          font-weight: 700;
          color: #26abe2;
          margin-top: 0.25rem;
        }

        .about-intro-copy {
          font-size: 0.98rem;
          line-height: 1.65;
          color: #374151;
          max-width: 780px;
          margin: 0 auto 1.75rem;
        }

        .about-join-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          background-color: #26abe2;
          color: #ffffff;
          font-family: var(--font-clash), sans-serif;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 0.85rem 2.2rem;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(38, 171, 226, 0.22);
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }

        .about-join-btn .arrow-icon {
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .about-join-btn:hover {
          background-color: #1fa0d6;
          box-shadow: 0 12px 28px rgba(38, 171, 226, 0.55);
        }

        .about-join-btn:hover .arrow-icon {
          transform: translateX(6px);
        }

        /* 3. Mission & Vision */
        .mission-vision-sec {
          background-color: #ffffff;
          padding: 5.5rem 1rem 4.5rem;
        }

        .vison-wrap {
          position: relative;
          max-width: 1080px;
          margin: 0 auto;
          background-color: #010536;
          border-radius: 36px;
          padding: 0 3.75rem 4.5rem 3.5rem;
          color: #ffffff;
          overflow: visible;
        }

        .vison-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3.5rem;
          align-items: start;
        }

        .mission-img-box {
          width: calc(100% + 4.5rem);
          margin-left: -5.5rem;
          margin-top: 9.5rem;
          margin-bottom: 2.25rem;
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
        }

        .vision-img-box {
          width: 100%;
          margin-top: 2.5rem;
          margin-bottom: 2.25rem;
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
        }

        .mission-img-box img,
        .vision-img-box img {
          width: 100%;
          aspect-ratio: 4 / 3.1;
          object-fit: cover;
          display: block;
        }

        .mv-eyebrow {
          display: block;
          font-size: 1.2rem;
          font-weight: 500;
          color: #26abe2;
          margin-bottom: 0.45rem;
        }

        .mv-heading {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(1.75rem, 2.6vw, 2.25rem);
          font-weight: 600;
          line-height: 1.18;
          color: #ffffff;
          margin: 0 0 1.15rem;
        }

        .mv-text {
          font-size: 0.95rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.88);
          margin: 0 0 1.75rem;
        }

        .brochure-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.88rem 1.75rem;
          border: 1.5px solid #26abe2;
          border-radius: 50px;
          color: #ffffff;
          font-family: var(--font-clash), sans-serif;
          font-size: 0.98rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          background: transparent;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }

        .brochure-btn:hover {
          background-color: #26abe2;
          color: #010536;
          transform: translateY(-2px);
        }

        /* 4. Core Values */
        .core-values ul {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.15rem;
          list-style: none;
          padding: 0;
          margin: 1.5rem 0 0;
          align-items: start;
        }

        .core-values ul li {
          border-radius: 22px;
          padding: 2rem 1.25rem 2.25rem;
          text-align: center;
          color: #ffffff;
          min-height: 255px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 12px 26px rgba(1, 5, 54, 0.08);
        }

        .core-values ul li.cv-mid {
          margin-top: 4.5rem;
        }

        .core-values ul li.cv-bottom {
          margin-top: 9rem;
        }

        .core-values ul li img {
          width: 54px;
          height: 54px;
          object-fit: contain;
          margin-bottom: 0.75rem;
        }

        .core-values ul li h3 {
          font-family: var(--font-satoshi), sans-serif;
          font-size: 1.22rem;
          font-weight: 700;
          margin: 0 0 0.65rem;
        }

        .core-values ul li p {
          font-size: 0.88rem;
          line-height: 1.5;
          margin: 0;
        }

        /* 5. What Sets Us Apart */
        .bg-banner-1 {
          position: relative;
          padding: 5.5rem 0;
          color: #ffffff;
          clip-path: inset(0);
          z-index: 1;
        }

        .bg-banner-1::before {
          content: "";
          position: fixed;
          inset: 0;
          background-image: url("/images/about/bg-banner1.webp");
          background-size: cover;
          background-position: center;
          z-index: -1;
          pointer-events: none;
        }

        .sets-apart-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: center;
        }

        .bg-banner-1 h2 {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2rem, 3.6vw, 2.95rem);
          font-weight: 600;
          color: #ffffff;
          margin: 0;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
        }

        .bg-banner-1 ul {
          background-color: #ffffff;
          border-radius: 26px;
          padding: 2.5rem 2.75rem;
          list-style: none;
          margin: 0;
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.25);
        }

        .bg-banner-1 ul li {
          position: relative;
          padding-left: 1.65rem;
          font-size: 0.96rem;
          line-height: 1.55;
          color: #2b2f38;
          margin-bottom: 0.95rem;
        }

        .bg-banner-1 ul li:last-child {
          margin-bottom: 0;
        }

        .bg-banner-1 ul li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.48rem;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background-color: #26abe2;
        }

        /* 6. Next Generation */
        .next-gen-lead {
          font-size: 0.95rem;
          color: #374151;
          text-align: center;
          max-width: 720px;
          margin: 0 auto 4.25rem;
        }

        .next-gen ul {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 4rem 3.75rem;
          list-style: none;
          padding: 0 1.75rem;
          margin: 0;
        }

        .next-gen ul li {
          position: relative;
          background-color: #010536;
          color: #ffffff;
          border-radius: 26px;
          padding: 2.35rem 2.25rem 2.75rem;
          min-height: 255px;
          display: flex;
          align-items: center;
          gap: 1.65rem;
        }

        .next-gen ul li.img-right {
          flex-direction: row-reverse;
        }

        .next-gen ul li img {
          width: 52%;
          height: 225px;
          object-fit: cover;
          border-radius: 22px;
          margin-top: -4.25rem;
          flex-shrink: 0;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.25);
        }

        .next-gen ul li:not(.img-right) img {
          margin-left: -3.75rem;
        }

        .next-gen ul li.img-right img {
          margin-right: -3.75rem;
        }

        .next-gen ul li h3 {
          font-family: var(--font-satoshi), sans-serif;
          font-size: 1.32rem;
          font-weight: 700;
          margin: 0 0 0.7rem;
        }

        .next-gen ul li p {
          font-size: 0.92rem;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
        }

        /* 7 & 8. Affiliations */
        .abt-essci {
          background-color: #f2f2f2;
        }

        .abt-essci-subtitle {
          font-size: 1.12rem;
          color: #2b2f38;
          text-align: center;
          margin: 0 0 2.75rem;
        }

        .affil-split-box {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 16px 38px rgba(1, 5, 54, 0.12);
        }

        .affil-left {
          background-color: #010536;
          color: #ffffff;
          padding: 2.75rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .affil-logo-main {
          max-width: 215px;
          height: auto;
          margin-bottom: 1.5rem;
        }

        .affil-left p {
          font-size: 0.94rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.9);
          margin: 0 0 1.75rem;
        }

        .icon-main {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.35rem;
        }

        .icon-main img {
          width: 46px;
          height: 46px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .icon-main h3 {
          font-family: var(--font-satoshi), sans-serif;
          font-size: 1.02rem;
          font-weight: 400;
          line-height: 1.4;
          margin: 0;
        }

        .branches-main {
          background-color: #ffffff;
          color: #111827;
          border-radius: 16px;
          padding: 1.15rem 1.5rem;
          display: grid;
          grid-template-columns: 120px 1fr;
          gap: 1rem;
          align-items: center;
        }

        .branches-main img {
          max-width: 115px;
          height: auto;
        }

        .branches-main p {
          margin: 0;
          color: #374151;
        }

        .affil-right {
          background-color: #26abe2;
          padding: 2.75rem 2.5rem;
        }

        .affil-right-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem 1.35rem;
        }

        .affil-tile-box {
          background-color: #ffffff;
          border-radius: 14px;
          height: 92px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem;
          margin-bottom: 0.75rem;
        }

        .affil-tile-box img {
          max-width: 110px;
          max-height: 62px;
          object-fit: contain;
        }

        .affil-tile-card h4 {
          font-family: var(--font-satoshi), sans-serif;
          font-size: 0.96rem;
          font-weight: 700;
          color: #0e1846;
          margin: 0 0 0.25rem;
        }

        .affil-tile-card p {
          font-size: 0.86rem;
          line-height: 1.45;
          color: #0e1846;
          margin: 0;
        }

        .sub-cont {
          margin-top: 2.25rem;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .badge-item {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .badge-item img {
          width: 48px;
          height: 48px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .badge-item span {
          font-size: 0.95rem;
          font-weight: 500;
          line-height: 1.35;
          color: #111827;
        }

        /* 9. Bottom Banner */
        .bg-banner-2 {
          background-color: #ffffff;
          background-image: url("/images/about/bg-banner2.webp");
          background-size: cover;
          background-position: left center;
          padding: 6rem 0;
        }

        .bg-banner-2-box {
          max-width: 640px;
          margin-left: auto;
          text-align: center;
        }

        .bg-banner-2 h2 {
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(2rem, 3.6vw, 2.95rem);
          font-weight: 600;
          line-height: 1.15;
          color: #0e1846;
          margin: 0 0 1.25rem;
        }

        .bg-banner-2 p {
          font-size: 0.95rem;
          line-height: 1.65;
          color: #374151;
          margin: 0 0 1.25rem;
        }

        .bg-banner-2 span {
          display: block;
          font-size: 0.98rem;
          font-weight: 700;
          color: #111827;
        }

        /* Enquiry Modal */
        .about-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(1, 5, 54, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          z-index: 1060;
        }

        .about-modal-box {
          position: relative;
          width: 100%;
          max-width: 720px;
          max-height: 92vh;
          overflow-y: auto;
          background: #ffffff;
          border-radius: 16px;
          padding: 2.25rem 2rem;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        }

        .about-modal-close {
          position: absolute;
          top: 14px;
          right: 16px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: #f3f4f6;
          color: #010536;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .about-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .about-modal-box input,
        .about-modal-box select {
          width: 100%;
          padding: 0.8rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 0.94rem;
          outline: none;
        }

        .about-modal-box input:focus,
        .about-modal-box select:focus {
          border-color: #26abe2;
        }

        .about-modal-submit {
          background-color: #010536;
          color: #ffffff;
          font-family: var(--font-clash), sans-serif;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.8rem 2.25rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        @media (max-width: 991.98px) {
          .vison-wrap {
            padding: 2.25rem 1.5rem 2.75rem;
            border-radius: 26px;
          }

          .vison-grid,
          .sets-apart-grid,
          .next-gen ul,
          .affil-split-box,
          .sub-cont {
            grid-template-columns: 1fr;
          }

          .mission-img-box,
          .vision-img-box {
            width: 100%;
            margin-left: 0;
            margin-top: 0;
          }

          .core-values ul {
            grid-template-columns: 1fr;
          }

          .core-values ul li.cv-mid,
          .core-values ul li.cv-bottom {
            margin-top: 0;
          }

          .next-gen ul {
            padding: 0 1rem;
          }

          .next-gen ul li img {
            width: 48%;
            height: 145px;
            margin-top: -1.35rem;
          }

          .next-gen ul li:not(.img-right) img {
            margin-left: -2.25rem;
          }

          .next-gen ul li.img-right img {
            margin-right: -2.25rem;
          }

          .bg-banner-2 {
            background-position: top center;
            background-size: 100% auto;
            padding-top: 15rem;
          }

          .about-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* 1. Hero Banner */}
      <section className="about-hero">
        <div className="about-container">
          <h1>
            About Us
            <span>Company Overview</span>
          </h1>
        </div>
      </section>

      {/* 2. Company Overview Intro */}
      <section className="about-intro about-ptb">
        <div className="about-container">
          <h2>
            Magnus Institute of Technology
            <span>Shaping Tomorrow&apos;s Tech Leaders</span>
          </h2>
          <p className="about-intro-copy">
            Magnus Institute is Kerala&apos;s leading institute for mobile phone
            and laptop repair training, offering state-of-the-art education and
            hands-on experience. We provide industry-recognized certification,
            making us the top choice for tech professionals.
          </p>
          <button
            type="button"
            className="about-join-btn"
            onClick={() => setIsModalOpen(true)}
          >
            <span>Join Now</span>
            <ArrowDownRight size={18} className="arrow-icon" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="mission-vision-sec">
        <div className="vison-wrap">
          <div className="vison-grid">
            <div>
              <div className="mission-img-box">
                <img
                  src="/images/about/mission.webp"
                  alt="Student inspecting circuit board on tablet"
                />
              </div>
              <span className="mv-eyebrow">Our Mission</span>
              <h2 className="mv-heading">Empowering Future Innovators</h2>
              <p className="mv-text">
                Our mission is to equip students with practical skills and
                technical expertise to excel in the ever-evolving technology
                industry. We aim to deliver comprehensive, hands-on training in
                chip-level smartphone and laptop engineering.
              </p>
            </div>

            <div>
              <div className="vision-img-box">
                <img
                  src="/images/about/vision.webp"
                  alt="Digital security globe on laptop screen"
                />
              </div>
              <span className="mv-eyebrow">Our Vision</span>
              <h2 className="mv-heading">
                Leading the Future of Technical Education
              </h2>
              <p className="mv-text">
                Our vision is to set new industry standards in technical
                education and inspire a culture of excellence. At Magnus
                Institute of Technology, we envision a future where every
                graduate steps out with confidence and career readiness.
              </p>
              <a
                href="/images/about/magnus-brochure.pdf"
                download
                className="brochure-btn"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="core-values about-ptb">
        <div className="about-container">
          <h2 className="about-uline">Core Values</h2>
          <ul>
            {CORE_VALUES.map((val) => (
              <li
                key={val.title}
                className={val.staggerClass}
                style={{ backgroundColor: val.bgColor }}
              >
                <img src={val.icon} alt={`${val.title} icon`} />
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. What Sets Us Apart */}
      <section className="bg-banner-1">
        <div className="about-container sets-apart-grid">
          <h2>What Sets Us Apart</h2>
          <ul>
            {SETS_US_APART.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Next Generation */}
      <section className="next-gen about-ptb">
        <div className="about-container">
          <h2 className="about-uline">
            Training the Next Generation of Tech Leaders
          </h2>
          <p className="next-gen-lead">
            MagnusTech specializes in building future leaders in the tech repair
            industry with programs designed for practical success:
          </p>
          <ul>
            {NEXT_GEN_ITEMS.map((item) => (
              <li
                key={item.title}
                className={item.alignRightImg ? "img-right" : ""}
              >
                <img src={item.image} alt={item.alt} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. TSSC Affiliated */}
      <section className="abt-essci about-ptb">
        <div className="about-container">
          <h2 className="about-uline">TSSC AFFILIATED</h2>
          <p className="abt-essci-subtitle">
            Building skilled workforce for the Telecom &amp; Electronics industry
            of India
          </p>

          <div className="affil-split-box">
            <div className="affil-left">
              <div>
                <img
                  className="affil-logo-main"
                  src="/images/about/tssc-logo.webp"
                  alt="Telecom Sector Skill Council"
                />
                <p>
                  Magnus Institute of Technology is an affiliated training
                  partner of Telecom Sector Skill Council (TSSC), offering
                  NSQF-aligned skill training courses through a recognized skill
                  development framework.
                </p>
                <div className="icon-main">
                  <img src="/images/about/person.webp" alt="" />
                  <h3>
                    <b>ID NO:</b> <br />
                    TSSC-2526-43757
                  </h3>
                </div>
              </div>

              <div className="branches-main">
                <img
                  src="/images/about/branches-17.webp"
                  alt="17 Branches Accredited"
                />
                <p>
                  17 Magnus branches are accredited under the TSSC training
                  framework.
                </p>
              </div>
            </div>

            <div className="affil-right">
              <div className="affil-right-grid">
                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/affiliated.webp"
                      alt="Affiliated By"
                    />
                  </div>
                  <h4>AFFILIATED BY</h4>
                  <p>Telecom Sector Skill Council (TSSC)</p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/ncvet-logo.webp"
                      alt="NCVET"
                    />
                  </div>
                  <h4>RECOGNIZED BY</h4>
                  <p>
                    National Council for Vocational Education and Training
                    (NCVET)
                  </p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img src="/images/about/logo/nsqf.webp" alt="NSQF" />
                  </div>
                  <h4>FRAMEWORK</h4>
                  <p>National Skills Qualification Framework (NSQF)</p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/course.webp"
                      alt="Course Type"
                    />
                  </div>
                  <h4>COURSE TYPE</h4>
                  <p>NSQF-aligned Skill Training Course</p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/branch.webp"
                      alt="Branch Network"
                    />
                  </div>
                  <h4>BRANCH NETWORK</h4>
                  <p>17 Magnus Branches Accredited Under TSSC</p>
                </div>
              </div>
            </div>
          </div>

          <div className="sub-cont">
            {AFFILIATION_BADGES.map((badge) => (
              <div className="badge-item" key={badge.label}>
                <img src={badge.icon} alt="" />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ESSCI Affiliated */}
      <section className="abt-essci about-ptb">
        <div className="about-container">
          <h2 className="about-uline">ESSCI Affiliated</h2>
          <p className="abt-essci-subtitle">
            Building skilled workforce for the Electronics industry of India
          </p>

          <div className="affil-split-box">
            <div className="affil-left">
              <div>
                <img
                  className="affil-logo-main"
                  src="/images/about/essci-white-logo.webp"
                  alt="ESSCI Skilling India in Electronics"
                />
                <p>
                  Magnus Institute of Technology is an affiliated training
                  partner of Electronic Sector Skill Council of India (ESSCI),
                  offering NSQF-aligned skill training courses through a
                  recognized skill development framework.
                </p>

                <div className="icon-main">
                  <img src="/images/about/book.webp" alt="" />
                  <h3>
                    <b>Sector :</b> <br />
                    Electronic Sector Skill Council of India (ESSCI)
                  </h3>
                </div>

                <div className="icon-main">
                  <img src="/images/about/person.webp" alt="" />
                  <h3>
                    <b>TP ID :</b> <br />
                    TP/379
                  </h3>
                </div>
              </div>
            </div>

            <div className="affil-right">
              <div className="affil-right-grid">
                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/affiliated.webp"
                      alt="Affiliated By"
                    />
                  </div>
                  <h4>AFFILIATED BY</h4>
                  <p>Electronic Skill Council Of India (ESSCI)</p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/ncvet-logo.webp"
                      alt="NCVET"
                    />
                  </div>
                  <h4>RECOGNIZED BY</h4>
                  <p>
                    National Council for Vocational Education and Training
                    (NCVET)
                  </p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img src="/images/about/logo/nsqf.webp" alt="NSQF" />
                  </div>
                  <h4>FRAMEWORK</h4>
                  <p>National Skills Qualification Framework (NSQF)</p>
                </div>

                <div className="affil-tile-card">
                  <div className="affil-tile-box">
                    <img
                      src="/images/about/logo/course.webp"
                      alt="Course Type"
                    />
                  </div>
                  <h4>COURSE TYPE</h4>
                  <p>NSQF Aligned Skill Training Course</p>
                </div>
              </div>
            </div>
          </div>

          <div className="sub-cont">
            {AFFILIATION_BADGES.map((badge) => (
              <div className="badge-item" key={`essci-${badge.label}`}>
                <img src={badge.icon} alt="" />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Bottom Banner */}
      <section className="bg-banner-2">
        <div className="about-container">
          <div className="bg-banner-2-box">
            <h2>
              Start Your Future with Kerala&apos;s Leading Technical Institute
            </h2>
            <p>
              At Magnus Institute of Technology, we turn passion into a
              profession. Whether you dream of becoming a technical expert or
              launching your own service center, our industry-recognized courses
              will help you succeed in the fast-evolving world of mobile,
              laptop, and IT services.
            </p>
            <span>
              Contact us today to begin your journey toward a thriving technical
              career!
            </span>
          </div>
        </div>
      </section>

      {/* Join Now Enquiry Modal */}
      {isModalOpen && (
        <div
          className="about-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Course Enquiry Form"
        >
          <div
            className="about-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="about-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#26abe2",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.4rem",
              }}
            >
              <ShieldCheck size={15} aria-hidden="true" />
              Admissions Desk
            </div>

            <h3
              style={{
                fontFamily: "var(--font-clash), sans-serif",
                fontSize: "1.75rem",
                fontWeight: 600,
                color: "#010536",
                margin: "0 0 1.25rem",
              }}
            >
              Enquiry
            </h3>

            {submitted ? (
              <div
                style={{
                  padding: "1rem 1.25rem",
                  borderRadius: "10px",
                  background: "#ecfdf5",
                  color: "#065f46",
                  fontWeight: 600,
                }}
              >
                Thank you! Our academic counselor will contact you shortly.
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit}>
                <div className="about-form-grid">
                  <input type="text" name="name" placeholder="Name" required />
                  <input
                    type="text"
                    name="lastname"
                    placeholder="Last Name"
                  />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile"
                    required
                  />
                  <input type="email" name="emailid" placeholder="Email-ID" />
                  <select name="qualification" required defaultValue="">
                    <option disabled value="">
                      Educational Qualification
                    </option>
                    <option value="PG">PG</option>
                    <option value="Degree">Degree</option>
                    <option value="Plus Two">Plus Two</option>
                    <option value="SSLC">SSLC</option>
                  </select>
                  <select name="course" required defaultValue="">
                    <option disabled value="">
                      Course
                    </option>
                    <option value="Smartphone Technology">
                      Smartphone Technology
                    </option>
                    <option value="Smartphone Technology + Laptop Technology">
                      Smartphone Technology + Laptop Technology
                    </option>
                  </select>
                  <select name="center" required defaultValue="">
                    <option disabled value="">
                      Study Center
                    </option>
                    <option value="Tirur">Tirur</option>
                    <option value="Kochi">Kochi</option>
                    <option value="Changanassery">Changanassery</option>
                    <option value="Thrissur">Thrissur</option>
                    <option value="Kasaragod">Kasaragod</option>
                    <option value="Kannur">Kannur</option>
                    <option value="Kozhikode">Kozhikode</option>
                    <option value="Manjeri">Manjeri</option>
                    <option value="Palakkad">Palakkad</option>
                    <option value="Attingal">Attingal</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Maharashtra">Maharashtra</option>
                  </select>
                </div>

                <div style={{ textAlign: "right", marginTop: "1.25rem" }}>
                  <button type="submit" className="about-modal-submit">
                    Send
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}