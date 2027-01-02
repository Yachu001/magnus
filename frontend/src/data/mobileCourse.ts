export interface CourseModule {
  code: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export const MOBILE_COURSE_DATA = {
  badge: "Diploma Program",
  title: "Smartphone Technology",
  duration: "12 Months Training + 12 Months OJT",
  subtitle:
    "Chip-level smartphone engineering from fault diagnosis and schematic tracing to micro-soldering, IC reballing, and real-world service bench execution.",
  primaryCta: { label: "Enquire Now", href: "/mobile-phone-repair-course#enquiry" },
  secondaryCta: { label: "Compare Dual Track", href: "/smartphone-laptop-course" },
  highlights: [
    { label: "100% job guarantee with agreement", value: "Placement" },
    { label: "Earn while you learn", value: "OJT Track" },
    { label: "Easy monthly installments", value: "Flexible Fees" },
    { label: "Central Govt loan assistance", value: "Financing" },
  ],
  modules: [
    {
      code: "01",
      title: "Electronics Fundamentals & Test Instruments",
      summary: "Build core measurement accuracy before touching live boards.",
      topics: [
        "DC power supply behavior, current consumption & short-circuit isolation",
        "Multimeter diode/continuity modes & thermal camera diagnostics",
        "ESD safety, rework stations & oscilloscope basics",
      ],
    },
    {
      code: "02",
      title: "Schematic Reading & Power Rails",
      summary: "Trace faults logically instead of guessing components.",
      topics: [
        "Boardview navigation, LDOs, buck converters & PMIC lines",
        "Charging circuits, USB-C PD negotiation & battery gas gauges",
        "Boot sequence analysis & no-power fault trees",
      ],
    },
    {
      code: "03",
      title: "Micro-Soldering & BGA Reballing",
      summary: "Hands-on precision work under stereo microscopes.",
      topics: [
        "SMD component replacement, FPC connectors & shield removal",
        "CPU, RAM, NAND & baseband reballing workflows",
        "Underfill cleanup & delamination prevention",
      ],
    },
    {
      code: "04",
      title: "Display, RF, Sensors & Firmware",
      summary: "Complete end-to-end Android and iOS service readiness.",
      topics: [
        "OLED/LCD backlight, touch lines & TrueTone/EEPROM workflows",
        "Network/RF sections, PA stages & antenna switching",
        "Flashing, partition recovery & customer handover QA",
      ],
    },
  ] satisfies CourseModule[],
  faqs: [
    {
      question: "Do I need prior electronics experience to join?",
      answer:
        "No. The curriculum starts with foundational electronics and multimeter diagnostics before advancing to schematic tracing and BGA reballing.",
    },
    {
      question: "How does the 12-month OJT work?",
      answer:
        "After core lab training, students transition into supervised On-the-Job Training to build speed, documentation habits, and real-world ticket resolution.",
    },
    {
      question: "Can I upgrade to Smartphone + Laptop Technology later?",
      answer:
        "Admissions counselors can help check transfer or upgrade options depending on your current batch and center availability.",
    },
  ] satisfies CourseFaq[],
};