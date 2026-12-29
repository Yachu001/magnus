"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import Link from "next/link";
import {
  FileText,
  ClipboardCheck,
  MessageSquareHeart,
  CalendarCheck2,
  FileSignature,
  Wrench,
  ArrowRight,
  Pause,
  Play,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface AdmissionStep {
  id: string;
  step: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
}

const ADMISSION_STEPS: AdmissionStep[] = [
  {
    id: "enquiry",
    step: "01",
    shortLabel: "Enquiry",
    title: "Enquiry",
    subtitle: "Share your goals & preferred branch",
    description:
      "Submit a quick enquiry online or at your nearest Magnus center with your qualification and interest in smartphone or laptop chip-level training.",
    outcome: "Instant callback & brochure",
    ctaLabel: "Start Enquiry",
    ctaHref: "/mobile-phone-repair-course",
    icon: FileText,
  },
  {
    id: "eligibility-check",
    step: "02",
    shortLabel: "Eligibility Check",
    title: "Eligibility Check",
    subtitle: "Verify batch fit & track options",
    description:
      "Our admissions desk reviews your background and helps match you to the right course track—whether starting from fundamentals or expanding into board-level rework.",
    outcome: "Track & fee-plan clarity",
    ctaLabel: "Check Courses",
    ctaHref: "#courses",
    icon: ClipboardCheck,
  },
  {
    id: "get-counselled",
    step: "03",
    shortLabel: "Get Counselled",
    title: "Get Counselled",
    subtitle: "1-on-1 career, lab & installment guidance",
    description:
      "Speak with a counselor about lab facilities, installment schedules, education loan assistance, and career paths across India and overseas service hubs.",
    outcome: "Personalized roadmap",
    ctaLabel: "Talk to Counselor",
    ctaHref: "/contact",
    icon: MessageSquareHeart,
  },
  {
    id: "book-slot",
    step: "04",
    shortLabel: "Book Slot",
    title: "Book Slot",
    subtitle: "Reserve your seat & bench allocation",
    description:
      "Lock in your preferred batch timing and workstation slot before seats fill up so your hardware kit and lab schedule are ready.",
    outcome: "Confirmed seat hold",
    ctaLabel: "Reserve a Slot",
    ctaHref: "/mobile-phone-repair-course",
    icon: CalendarCheck2,
  },
  {
    id: "job-assurance-agreement",
    step: "05",
    shortLabel: "Assurance Agreement",
    title: "Sign Job Assurance Agreement",
    subtitle: "Transparent placement & support terms",
    description:
      "Review and complete your documentation and job assurance agreement, outlining training milestones, mentorship, and placement support expectations.",
    outcome: "Documented career backing",
    ctaLabel: "View Placements",
    ctaHref: "/laptop-repairing-course",
    icon: FileSignature,
  },
  {
    id: "get-started",
    step: "06",
    shortLabel: "Get Started",
    title: "Get Started in Class",
    subtitle: "Train on live benches to become a technician",
    description:
      "Step into microscopes, BGA stations, schematics, and fault-finding drills—building real technician confidence from day one.",
    outcome: "Job-ready or lab-ready",
    ctaLabel: "Explore Facilities",
    ctaHref: "/laptop-repair-training",
    icon: Wrench,
  },
];

const STEP_DURATION_MS = 5000;
const TOTAL = ADMISSION_STEPS.length;
const DISPLAY_FONT = "font-[family-name:var(--font-clash)]";

const rise = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AdmissionProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const current = ADMISSION_STEPS[activeIndex];
  const next = ADMISSION_STEPS[(activeIndex + 1) % TOTAL];
  const ActiveIcon = current.icon;

  // Hovering never pauses playback; only explicit Pause/Resume or off-screen state does.
  const paused = userPaused || !inView;

  const selectStep = (index: number) => {
    setActiveIndex(index);
    setCycleKey((key) => key + 1);
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const trackPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
  };

  const resetStageTilt = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section
      ref={sectionRef}
      id="admission-process"
      aria-labelledby="adm-title"
      data-seen={seen}
      className="adm relative isolate flex flex-col justify-center overflow-hidden bg-[#010536] px-4 py-12 text-white sm:px-6 lg:h-[100svh] lg:min-h-[640px] lg:max-h-[960px] lg:px-8 lg:py-6"
    >
      {/* Ambient dark-navy & cyan studio lighting */}
      <div
        aria-hidden
        className="adm-aurora pointer-events-none absolute -left-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#26abe2]/20 blur-[125px]"
      />
      <div
        aria-hidden
        className="adm-aurora pointer-events-none absolute -bottom-44 -right-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-[#0e1846] blur-[130px] [animation-delay:-8s]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(38,171,226,0.32)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]"
      />

      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 lg:h-full lg:justify-between lg:gap-4">
        {/* Header */}
        <header className="adm-in flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#26abe2]/35 bg-[#26abe2]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7dd3fc]">
              <Sparkles size={12} aria-hidden="true" />
              Admission Journey
            </p>
            <h2
              id="adm-title"
              className={`${DISPLAY_FONT} mt-2 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.45rem]`}
            >
              From first enquiry to <span className="adm-sheen">lab bench</span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
              Six clear milestones taking you from initial counselling to hands-on chip-level training.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-pressed={userPaused}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#26abe2]/35 bg-[#0e1846]/90 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:border-[#26abe2] hover:bg-[#26abe2]/15"
          >
            {userPaused ? <Play size={14} /> : <Pause size={14} />}
            {userPaused ? "Resume flow" : "Pause flow"}
          </button>
        </header>

        {/* Stepper Rail */}
        <div className="adm-in relative" style={rise(100)}>
          <div
            aria-hidden
            className="absolute left-[8.33%] right-[8.33%] top-5 hidden h-[2px] bg-white/10 lg:block"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[#26abe2] via-[#7dd3fc] to-white transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${activeIndex / (TOTAL - 1)})` }}
            />
          </div>

          <ol className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
            {ADMISSION_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              const isDone = idx < activeIndex;
              return (
                <li key={item.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => selectStep(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex w-full items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#26abe2] lg:flex-col lg:items-center lg:gap-1.5 lg:border-0 lg:bg-transparent lg:px-1 lg:py-0 lg:text-center ${
                      isActive
                        ? "border-[#26abe2] bg-[#0e1846] text-white shadow-[0_0_24px_rgba(38,171,226,0.22)] lg:bg-transparent lg:shadow-none"
                        : isDone
                          ? "border-[#26abe2]/35 bg-[#0e1846]/50 text-[#bae6fd] lg:bg-transparent"
                          : "border-white/10 bg-[#0e1846]/30 text-slate-400 hover:border-[#26abe2]/50 lg:bg-transparent"
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 lg:h-11 lg:w-11 ${
                        isActive
                          ? "scale-105 border-[#7dd3fc] bg-[#26abe2] text-[#010536] shadow-[0_0_0_6px_rgba(38,171,226,0.2),0_0_24px_rgba(38,171,226,0.6)]"
                          : isDone
                            ? "border-[#26abe2]/60 bg-[#0e1846] text-[#7dd3fc]"
                            : "border-white/15 bg-[#09123b] text-slate-400 group-hover:border-[#26abe2] group-hover:text-white"
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    <span
                      className={`truncate text-xs font-semibold leading-tight ${
                        isActive
                          ? "text-white"
                          : "text-slate-300/80 group-hover:text-white"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Spotlight Stage */}
        <div className="adm-in min-h-0 flex-1" style={rise(200)}>
          <div
            onPointerMove={trackPointer}
            onPointerLeave={resetStageTilt}
            className="adm-stage relative h-full overflow-hidden rounded-[28px] p-px"
          >
            <div className="relative grid h-full items-center gap-6 overflow-hidden rounded-[27px] bg-gradient-to-br from-[#07113d] via-[#0e1846] to-[#040a29] p-5 text-white sm:p-7 lg:grid-cols-[1.45fr_0.75fr] lg:gap-10 lg:px-11 lg:py-8">
              <div aria-hidden className="adm-spot pointer-events-none absolute inset-0" />
              <span
                key={`ghost-${current.id}`}
                aria-hidden
                className={`${DISPLAY_FONT} adm-rise pointer-events-none absolute -bottom-8 right-3 select-none text-[8rem] font-bold leading-none text-[#26abe2]/[0.07] lg:text-[13.5rem]`}
              >
                {current.step}
              </span>

              <div className="relative flex min-w-0 flex-col justify-center">
                <div key={`${current.id}-${cycleKey}`}>
                  <div className="adm-rise flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#26abe2]/45 bg-[#26abe2]/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7dd3fc]">
                      Stage {current.step} of {String(TOTAL).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#26abe2] shadow-[0_0_8px_#26abe2]" />
                      {current.outcome}
                    </span>
                  </div>

                  <h3
                    className={`${DISPLAY_FONT} adm-rise mt-2.5 text-3xl font-semibold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[3.2rem]`}
                    style={rise(60)}
                  >
                    {current.title}
                  </h3>
                  <p
                    className="adm-rise mt-2 text-sm font-semibold text-[#7dd3fc] sm:text-base"
                    style={rise(120)}
                  >
                    {current.subtitle}
                  </p>
                  <p
                    className="adm-rise mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-[15px] lg:line-clamp-3"
                    style={rise(180)}
                  >
                    {current.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-6">
                  <Link
                    href={current.ctaHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#26abe2] px-5 py-2.5 text-sm font-bold text-[#010536] shadow-[0_10px_28px_rgba(38,171,226,0.38)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#67d4ff]"
                  >
                    {current.ctaLabel}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => selectStep((activeIndex + 1) % TOTAL)}
                    className="rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white backdrop-blur transition duration-300 hover:border-[#26abe2] hover:bg-[#26abe2]/15 sm:text-sm"
                  >
                    Next: {next.shortLabel}
                  </button>
                </div>
              </div>

              <div className="relative grid place-items-center py-2 [perspective:900px]">
                <div className="adm-tilt relative grid h-44 w-44 place-items-center sm:h-52 sm:w-52 lg:h-56 lg:w-56">
                  <div
                    aria-hidden
                    className="adm-orbit absolute -inset-2.5 rounded-full border border-dashed border-[#26abe2]/45"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  >
                    <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 rounded-full bg-[#7dd3fc] shadow-[0_0_14px_#26abe2]" />
                  </div>

                  <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="47"
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.4"
                    />
                    <circle
                      key={`ring-${current.id}-${cycleKey}`}
                      cx="50"
                      cy="50"
                      r="47"
                      fill="none"
                      stroke="#26abe2"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      pathLength={100}
                      className="adm-ring"
                      style={{ animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={() => {
                        if (!paused) {
                          selectStep((activeIndex + 1) % TOTAL);
                        }
                      }}
                    />
                  </svg>

                  <div
                    key={current.id}
                    className="adm-pop grid h-32 w-32 place-items-center rounded-full border border-[#7dd3fc]/45 bg-gradient-to-br from-[#26abe2]/25 via-[#0e1846] to-[#010536] text-[#7dd3fc] shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_0_32px_rgba(38,171,226,0.22)] sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                  >
                    <ActiveIcon
                      size={52}
                      strokeWidth={1.45}
                      className="adm-float"
                      style={{ animationPlayState: paused ? "paused" : "running" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .adm {
          --ease: cubic-bezier(0.22, 1, 0.36, 1);
          font-family: var(--font-satoshi), sans-serif;
        }
        .adm[data-seen="true"] .adm-in {
          animation: admRise 0.8s var(--ease) var(--d, 0ms) both;
        }
        .adm-rise {
          animation: admRise 0.65s var(--ease) var(--d, 0ms) both;
        }
        .adm-pop {
          animation: admPop 0.7s var(--ease) both;
        }
        .adm-float {
          animation: admFloat 5s ease-in-out infinite;
        }
        .adm-orbit {
          animation: admSpin 18s linear infinite;
        }
        .adm-aurora {
          animation: admDrift 16s ease-in-out infinite alternate;
        }
        .adm-ring {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: admRing ${STEP_DURATION_MS}ms linear forwards;
        }
        .adm-sheen {
          background: linear-gradient(100deg, #26abe2 20%, #e0f7ff 52%, #26abe2 85%) 0 0 / 240% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: admSheen 6s linear infinite;
        }
        .adm-stage {
          background: rgba(38, 171, 226, 0.28);
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45), 0 0 60px rgba(38, 171, 226, 0.14);
        }
        .adm-stage::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 165%;
          aspect-ratio: 1;
          background: conic-gradient(transparent 0 76%, #7dd3fc 89%, #26abe2 95%, transparent);
          transform: translate(-50%, -50%);
          animation: admBorder 8s linear infinite;
        }
        .adm-spot {
          background: radial-gradient(
            500px circle at var(--mx, 20%) var(--my, 20%),
            rgba(38, 171, 226, 0.22),
            transparent 65%
          );
        }
        .adm-tilt {
          transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 0.35s var(--ease);
        }

        @keyframes admRise {
          from { opacity: 0; transform: translateY(18px); filter: blur(4px); }
          to { opacity: 1; transform: none; filter: none; }
        }
        @keyframes admPop {
          from { opacity: 0; transform: scale(0.86) rotate(-6deg); }
          to { opacity: 1; transform: none; }
        }
        @keyframes admFloat {
          50% { transform: translateY(-6px); }
        }
        @keyframes admSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes admDrift {
          to { transform: translate3d(70px, 45px, 0) scale(1.12); }
        }
        @keyframes admRing {
          to { stroke-dashoffset: 0; }
        }
        @keyframes admSheen {
          from { background-position: 100% 0; }
          to { background-position: -140% 0; }
        }
        @keyframes admBorder {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .adm *, .adm *::before {
            animation: none !important;
            transition: none !important;
          }
          .adm-tilt { transform: none; }
          .adm-sheen { color: #26abe2; }
        }
      `}</style>
    </section>
  );
}