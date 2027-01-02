import Link from "next/link";
import { ArrowRight, PhoneCall, Sparkles } from "lucide-react";

const SOCIAL_CHANNELS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    hoverClass:
      "hover:border-[#E1306C]/70 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-[0_10px_24px_rgba(221,42,123,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    hoverClass:
      "hover:border-[#FF0000]/70 hover:bg-[#FF0000] hover:text-white hover:shadow-[0_10px_24px_rgba(255,0,0,0.32)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    hoverClass:
      "hover:border-[#1877F2]/70 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_10px_24px_rgba(24,119,242,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8v3.2h2.7V22h2.8Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    hoverClass:
      "hover:border-[#0A66C2]/70 hover:bg-[#0A66C2] hover:text-white hover:shadow-[0_10px_24px_rgba(10,102,194,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.9 8.5H3.6V19h3.3V8.5ZM5.25 3.5A1.92 1.92 0 1 0 5.3 7.34a1.92 1.92 0 0 0-.05-3.84ZM20.4 13c0-3-1.6-4.7-4-4.7-1.8 0-2.7 1-3.2 1.7V8.5H9.9c.04.9 0 10.5 0 10.5h3.3v-5.8c0-.3.02-.6.1-.8.25-.6.8-1.25 1.8-1.25 1.25 0 1.75.95 1.75 2.35V19h3.3v-6Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/917012984146?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20Magnus",
    hoverClass:
      "hover:border-[#25D366]/70 hover:bg-[#25D366] hover:text-[#010536] hover:shadow-[0_10px_24px_rgba(37,211,102,0.32)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.82 14.08c-.24.68-1.4 1.3-1.92 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.15-.19-1.18-1.57-1.18-3s.75-2.23 1.02-2.53c.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.13.08.73-.16 1.41Z" />
      </svg>
    ),
  },
];

export default function AboutContactCta() {
  return (
    <section
      aria-labelledby="about-contact-cta-heading"
      className="relative isolate bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#010536] via-[#071B49] to-[#0b2561] px-6 py-12 text-white shadow-[0_28px_70px_rgba(1,5,54,0.22)] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Ambient Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#26abe2]/22 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#38bdf8]/12 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#26abe2]/55 to-transparent"
          />

          {/* Subtle Dot Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & Social Strip */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/35 bg-[#26abe2]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inside Magnus</span>
              </div>

              <h2
                id="about-contact-cta-heading"
                className="mt-5 font-[family-name:var(--font-clash)] text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
              >
                Want to know more about us?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Explore our chip-level labs, campus life, and student journeys—or
                speak directly with our admissions counselors to find the right
                path for you.
              </p>

              {/* Classy Brand-Colored Social Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <span className="mr-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                  Follow us
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SOCIAL_CHANNELS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className={`group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${item.hoverClass}`}
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Action Panel */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
                  Direct Admissions Desk
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Have questions about batches, fees, or nearby branches?
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href="/mobile-phone-repair-course"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#26abe2] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-[#010536] shadow-[0_12px_30px_rgba(38,171,226,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>Contact Us</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href="tel:+918590101200"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-medium tracking-wide text-slate-200 transition-colors hover:border-[#26abe2]/50 hover:text-[#7dd3fc] sm:text-sm"
                  >
                    <PhoneCall
                      className="h-3.5 w-3.5 text-[#26abe2]"
                      aria-hidden="true"
                    />
                    <span>+91 8590 101 200</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}