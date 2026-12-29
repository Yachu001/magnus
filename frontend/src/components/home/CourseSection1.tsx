import Link from "next/link";
import { ArrowRight, Check, Clock, Laptop, Smartphone } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const COURSES = [
  {
    badge: "MOBILE TRACK",
    duration: "12m + 12m OJT",
    title: "Smartphone Technology",
    href: "/mobile-phone-repair-course",
    icon: Smartphone,
    topics: [
      "Fault diagnosis & testing",
      "Micro-soldering & IC reballing",
      "Schematic reading & tracing",
    ],
    featured: false,
  },
  {
    badge: "DUAL TRACK • MOST POPULAR",
    duration: "12m + 12m OJT",
    title: "Smartphone + Laptop Technology",
    href: "/smartphone-laptop-course",
    icon: Laptop,
    topics: [
      "Everything in mobile repair",
      "Laptop board-level diagnostics",
      "BIOS flashing & power-rail tracing",
    ],
    featured: true,
  },
];

const HIGHLIGHTS = [
  "Earn While You Learn (OJT)",
  "Easy Monthly Installments",
  "Govt Education Loan Assistance",
];

const LAYERS = ["bottom", "middle", "top"];

export default function CourseSection1() {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className={`${body.className} course1 relative flex items-center overflow-hidden bg-[#0077b6] px-6 py-16 text-white sm:px-10 lg:min-h-svh lg:px-14 lg:py-20`}
    >
      {/* Depth overlays anchored to #0077b6 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.16),rgba(0,53,84,0.48)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Summary, title, subtitle & trust highlights */}
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#005582]/60 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-100 uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-200" />
            Our Programs
          </p>

          <h2
            id="courses-heading"
            className={`${display.className} mt-4 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl`}
          >
            Master Chip-Level <span className="text-sky-200">Tech Repair</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-sky-50/90 sm:text-base">
            Comprehensive hands-on smartphone and laptop chip-level training
            with live diagnostic labs, micro-soldering, and real-world service
            benches.
          </p>

          <div className="mt-5 inline-flex items-center rounded-xl border border-white/30 bg-[#004c75]/80 px-4 py-2.5 text-xs font-semibold text-sky-100 shadow-[0_0_24px_rgba(0,45,70,0.3)] sm:text-sm">
            100% Job Guarantee with Legal Agreement
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-sky-50">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check
                  size={16}
                  className="shrink-0 text-sky-200"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CENTER: Animated exploded smartphone */}
        <div className="flex justify-center lg:col-span-4">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 h-16 w-56 rounded-full border border-sky-200/50 bg-sky-200/20 blur-[2px] [transform:rotateX(72deg)]"
            />
            <div
              className="teardown"
              role="img"
              aria-label="Exploded view of a smartphone and its components"
            >
              {LAYERS.map((layer) => (
                <img
                  key={layer}
                  src={`/images/courses/${layer}.webp`}
                  alt=""
                  className={layer}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: 2 stacked course cards */}
        <div className="space-y-5 lg:col-span-4">
          {COURSES.map(
            ({ badge, duration, title, href, icon: Icon, topics, featured }) => (
              <article
                key={title}
                className={`group relative flex flex-col rounded-2xl border p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 sm:p-6 ${
                  featured
                    ? "border-sky-200/75 bg-[#004f7a]/90 shadow-[0_14px_40px_rgba(0,38,60,0.35)]"
                    : "border-white/25 bg-[#005b8c]/80 hover:border-sky-200/70 hover:shadow-[0_14px_36px_rgba(0,38,60,0.28)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/12 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-sky-100 uppercase">
                    <Icon size={12} aria-hidden="true" />
                    {badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-100/90">
                    <Clock size={13} className="text-sky-200" aria-hidden="true" />
                    {duration}
                  </span>
                </div>

                <h3
                  className={`${display.className} mt-3.5 text-xl leading-snug text-white`}
                >
                  {title}
                </h3>

                <ul className="mt-3 mb-5 space-y-1.5 text-xs text-sky-50/90 sm:text-sm">
                  {topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-200" />
                      {topic}
                    </li>
                  ))}
                </ul>

                <Link
                  href={href}
                  className={`mt-auto flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition after:absolute after:inset-0 after:rounded-2xl ${
                    featured
                      ? "bg-white text-[#0077b6] hover:bg-sky-100"
                      : "border border-white/35 bg-[#003e61] text-white group-hover:bg-white group-hover:text-[#0077b6]"
                  }`}
                >
                  <span>Explore Course</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            )
          )}
        </div>
      </div>

      <style>{`
        .course1 .teardown {
          position: relative;
          width: min(100%, 380px, 54svh);
          min-width: 240px;
          aspect-ratio: 1190 / 1890;
        }
        .course1 .teardown img {
          position: absolute;
          left: -22.69%;
          top: -13.23%;
          width: 145.21%;
          height: 121.9%;
          max-width: none;
          filter: drop-shadow(0 18px 28px rgba(0, 42, 68, 0.55));
        }
        .course1 .teardown .top {
          animation: course1Down 4.2s ease-in-out infinite;
        }
        .course1 .teardown .bottom {
          animation: course1Up 4.2s ease-in-out infinite;
        }
        @keyframes course1Down {
          0%, 100% { transform: translateY(0%); }
          50% { transform: translateY(5%); }
        }
        @keyframes course1Up {
          0%, 100% { transform: translateY(0%); }
          50% { transform: translateY(-5%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .course1 .teardown img { animation: none !important; }
        }
      `}</style>
    </section>
  );
}