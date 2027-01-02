"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, PhoneCall, Wrench } from "lucide-react";
import { MOBILE_COURSE_DATA } from "@/data/mobileCourse";

export default function MobilePhoneCoursePage() {
  const {
    badge,
    title,
    duration,
    subtitle,
    primaryCta,
    secondaryCta,
    highlights,
    modules,
    faqs,
  } = MOBILE_COURSE_DATA;

  return (
    <div className="bg-[#f4fbfe] text-[#010536]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#010536] px-6 py-20 text-white sm:px-12 lg:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#26abe2]/20 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/40 bg-[#26abe2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7dd3fc]">
              <Wrench size={14} aria-hidden="true" />
              {badge}
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="flex items-center gap-2 text-sm font-semibold text-[#26abe2]">
              <Clock size={16} aria-hidden="true" />
              {duration}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#26abe2] px-6 py-3.5 text-sm font-semibold text-[#010536] transition hover:bg-[#7dd3fc]"
              >
                <PhoneCall size={16} aria-hidden="true" />
                {primaryCta.label}
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#26abe2] hover:text-[#7dd3fc]"
              >
                {secondaryCta.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Highlight Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                Program Highlights
              </h2>
              <ul className="mt-5 space-y-4">
                {highlights.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 last:border-none last:pb-0"
                  >
                    <span className="flex items-center gap-2.5 text-sm text-white/85">
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#26abe2]"
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#26abe2]/15 px-2.5 py-0.5 text-xs font-semibold text-[#7dd3fc]">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section
        aria-labelledby="syllabus-heading"
        className="mx-auto max-w-7xl px-6 py-20 sm:px-12 lg:px-20"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0077b6]">
            Curriculum
          </p>
          <h2
            id="syllabus-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0e1846] sm:text-4xl"
          >
            What you will master
          </h2>
          <p className="mt-3 text-slate-600">
            Structured around real diagnostic workflows so graduates can handle
            both bench-level repairs and customer-facing service centers.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {modules.map((mod) => (
            <article
              key={mod.code}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-[#26abe2]/60"
            >
              <span className="text-xs font-bold tracking-widest text-[#26abe2]">
                MODULE {mod.code}
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#0e1846]">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{mod.summary}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {mod.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#0077b6]"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Enquiry / FAQ Band */}
      <section
        id="enquiry"
        className="border-t border-slate-200 bg-white px-6 py-20 sm:px-12 lg:px-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#0e1846] sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-[#f4fbfe] p-5"
                >
                  <h3 className="font-semibold text-[#0e1846]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#010536] p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7dd3fc]">
                Admissions &amp; Counselling
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Book a free course walkthrough
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Speak with our academic counselors about batch dates, lab
                access, fee installments, and branch availability.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="tel:+918368900500"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#010536] transition hover:bg-[#d4ebf5]"
                >
                  Call +91 83689 00500
                </a>
                <Link
                  href="/mobile-phone-repair-course"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#26abe2]"
                >
                  Open Contact &amp; Branch Selector
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}