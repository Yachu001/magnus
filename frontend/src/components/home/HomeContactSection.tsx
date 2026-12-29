"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Building2,
} from "lucide-react";
import { CONTACT_BRANCHES, HEAD_OFFICE } from "@/data/branches";

const QUALIFICATIONS = ["PG", "Degree", "Plus Two", "SSLC", "Other"];

const COURSES = [
  "Smartphone Chiplevel Engineering",
  "Smartphone + Laptop Chiplevel Engineering",
];

export default function HomeContactSection() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    CONTACT_BRANCHES[0]?.id ?? "bch1"
  );
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    qualification: "",
    course: COURSES[0],
    center: CONTACT_BRANCHES[0]?.name ?? "Manjeri",
  });

  const activeBranch =
    CONTACT_BRANCHES.find((b) => b.id === selectedBranchId) ??
    CONTACT_BRANCHES[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ready to wire to your API endpoint (e.g. /api/enquiries)
    console.log("Home Enquiry Submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        qualification: "",
        course: COURSES[0],
        center: CONTACT_BRANCHES[0]?.name ?? "Manjeri",
      });
    }, 4500);
  };

  return (
    <section
      id="contact"
      aria-labelledby="home-contact-title"
      className="hct relative isolate overflow-hidden bg-[#f4fbfe] px-4 py-16 text-[#0e1846] sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Subtle brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#26abe2]/12 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-[#010536]/10 blur-[120px]"
      />

      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0e1846]">
              <span className="h-2 w-2 rounded-full bg-[#26abe2]" />
              Get in Touch
            </p>
            <h2
              id="home-contact-title"
              className="mt-1.5 font-[family-name:var(--font-clash)] text-3xl font-semibold leading-tight tracking-tight text-[#010536] sm:text-4xl lg:text-[2.6rem]"
            >
              Talk to Our Admissions Team
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Have questions about batches, fees, or hostel facilities? Reach
              out directly or select your nearest Magnus study center.
            </p>
          </div>

          <Link
            href="/mobile-phone-repair-course"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#010536]/15 bg-white px-4 py-2 text-xs font-semibold text-[#010536] shadow-sm transition hover:border-[#26abe2] hover:bg-[#e8f6fc] sm:text-sm"
          >
            <span>Full Contact Page</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </header>

        {/* Main Split Card */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Dark Navy Head Office + Branch Switcher */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#26abe2]/25 bg-gradient-to-br from-[#010536] via-[#0e1846] to-[#081b3f] p-6 text-white shadow-[0_20px_50px_rgba(1,5,54,0.16)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#7dd3fc]">
                <Building2 size={14} aria-hidden="true" />
                <span>{HEAD_OFFICE.title}</span>
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-clash)] text-xl font-semibold text-white">
                {HEAD_OFFICE.institution}
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-slate-200/90">
                <li className="flex items-start gap-2.5">
                  <PhoneCall
                    size={16}
                    className="mt-0.5 shrink-0 text-[#26abe2]"
                    aria-hidden="true"
                  />
                  <a
                    href={HEAD_OFFICE.phoneHref}
                    className="font-medium text-white transition hover:text-[#7dd3fc]"
                  >
                    {HEAD_OFFICE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#26abe2]"
                    aria-hidden="true"
                  />
                  <a
                    href="mailto:info@magnusinnovative.com"
                    className="transition hover:text-[#7dd3fc]"
                  >
                    info@magnusinnovative.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#26abe2]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{HEAD_OFFICE.address}</span>
                </li>
              </ul>

              <hr className="my-6 border-white/15" />

              {/* Branch Dropdown */}
              <div>
                <label
                  htmlFor="home-branch-select"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#7dd3fc]"
                >
                  Select Study Center ({CONTACT_BRANCHES.length} Branches)
                </label>
                <select
                  id="home-branch-select"
                  value={selectedBranchId}
                  onChange={(e) => setSelectedBranchId(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-white/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#010536] outline-none transition focus:border-[#26abe2] focus:ring-2 focus:ring-[#26abe2]/30"
                >
                  {CONTACT_BRANCHES.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Active Branch Details */}
              <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/[0.06] p-3.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                <p className="flex items-start gap-2">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-[#26abe2]"
                    aria-hidden="true"
                  />
                  <span>{activeBranch.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <PhoneCall
                    size={15}
                    className="shrink-0 text-[#26abe2]"
                    aria-hidden="true"
                  />
                  <a
                    href={activeBranch.phoneHref}
                    className="font-semibold text-white transition hover:text-[#7dd3fc]"
                  >
                    {activeBranch.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            {/* Live Google Map */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-[#010536]">
              <iframe
                key={activeBranch.id}
                src={activeBranch.mapEmbedUrl}
                title={`Google Map location for Magnus ${activeBranch.name} branch`}
                width="100%"
                height="190"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Quick Enquiry Form */}
          <div className="flex flex-col justify-center rounded-[24px] border border-[#010536]/10 bg-white p-6 shadow-[0_16px_45px_rgba(1,5,54,0.06)] sm:p-8 lg:col-span-7 lg:p-10">
            <div className="mb-6">
              <h3 className="font-[family-name:var(--font-clash)] text-2xl font-semibold text-[#010536] sm:text-3xl">
                Quick Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Fill in your details and our counselor will call you back with
                batch schedules and fee details.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-12 text-center"
              >
                <CheckCircle2
                  size={44}
                  className="text-emerald-600"
                  aria-hidden="true"
                />
                <h4 className="mt-3 font-[family-name:var(--font-clash)] text-xl font-semibold text-emerald-950">
                  Enquiry Received!
                </h4>
                <p className="mt-1 max-w-md text-sm text-emerald-800">
                  Thank you for reaching out. Our admissions team will contact
                  you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hct-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="hct-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-[#010536] outline-none transition focus:border-[#26abe2] focus:bg-white focus:ring-2 focus:ring-[#26abe2]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hct-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="hct-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-[#010536] outline-none transition focus:border-[#26abe2] focus:bg-white focus:ring-2 focus:ring-[#26abe2]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hct-qual"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Educational Qualification *
                    </label>
                    <select
                      id="hct-qual"
                      required
                      value={formData.qualification}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          qualification: e.target.value,
                        })
                      }
                      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-[#010536] outline-none transition focus:border-[#26abe2] focus:bg-white focus:ring-2 focus:ring-[#26abe2]/20"
                    >
                      <option value="">Select Qualification</option>
                      {QUALIFICATIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hct-center"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Preferred Study Center *
                    </label>
                    <select
                      id="hct-center"
                      required
                      value={formData.center}
                      onChange={(e) =>
                        setFormData({ ...formData, center: e.target.value })
                      }
                      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-[#010536] outline-none transition focus:border-[#26abe2] focus:bg-white focus:ring-2 focus:ring-[#26abe2]/20"
                    >
                      {CONTACT_BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.name}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hct-course"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Interested Course *
                  </label>
                  <select
                    id="hct-course"
                    required
                    value={formData.course}
                    onChange={(e) =>
                      setFormData({ ...formData, course: e.target.value })
                    }
                    className="w-full cursor-pointer rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-[#010536] outline-none transition focus:border-[#26abe2] focus:bg-white focus:ring-2 focus:ring-[#26abe2]/20"
                  >
                    {COURSES.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    Or call us directly at{" "}
                    <a
                      href={HEAD_OFFICE.phoneHref}
                      className="font-semibold text-[#010536] underline decoration-[#26abe2] underline-offset-2 hover:text-[#26abe2]"
                    >
                      {HEAD_OFFICE.phoneDisplay}
                    </a>
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#010536] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(1,5,54,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#26abe2] hover:text-[#010536]"
                  >
                    <span>Send Enquiry</span>
                    <Send
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .hct {
          font-family: var(--font-satoshi), sans-serif;
        }
      `}</style>
    </section>
  );
}