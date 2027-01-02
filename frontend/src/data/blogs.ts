export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Chip-Level Repair"
    | "Career Guide"
    | "Tools & Labs"
    | "Industry News";
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  featured?: boolean;
  content: string[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Chip-Level Repair",
  "Career Guide",
  "Tools & Labs",
  "Industry News",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "complete-guide-smartphone-chip-level-repair",
    title: "A Beginner's Complete Guide to Smartphone Chip-Level Repair",
    excerpt:
      "Understand how schematic reading, DC power supply diagnostics, and micro-soldering turn dead motherboards into working devices.",
    category: "Chip-Level Repair",
    author: "Arjun Nair",
    authorRole: "Lead Hardware Instructor",
    publishedAt: "Dec 18, 2026",
    readTime: "6 min read",
    coverImage:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    content: [
      "Modern smartphones pack multi-layered PCBs, power management ICs, and microscopic passive components. Moving beyond screen and battery swaps requires a structured approach to board-level troubleshooting.",
      "Every diagnostic workflow starts with visual inspection under a stereo microscope, followed by measuring current draw on a regulated DC power supply. This immediately narrows down whether a fault is a primary short, secondary leakage, or a boot-sequence failure.",
      "Once the faulty rail is isolated using schematics and diode-mode readings, precision hot-air rework and micro-soldering allow technicians to reball or replace BGA chips cleanly without lifting pads.",
    ],
  },
  {
    id: "2",
    slug: "top-tools-every-mobile-repair-lab-needs",
    title: "Top 7 Essential Tools Every Modern Repair Lab Needs in 2027",
    excerpt:
      "From trinocular microscopes to thermal imaging cameras, here is the equipment setup that professionals rely on daily.",
    category: "Tools & Labs",
    author: "Fathima Rahman",
    authorRole: "Lab Operations Head",
    publishedAt: "Dec 10, 2026",
    readTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Having reliable diagnostic instruments saves hours on every repair ticket and prevents accidental board damage.",
      "Prioritize a stable trinocular microscope with LED ring lighting, a precision micro-soldering station with rapid thermal recovery, a programmable DC power supply, and a digital multimeter capable of accurate diode-mode readings.",
      "For high-volume service centers, adding a thermal camera and an ultrasonic cleaner drastically speeds up liquid-damage recovery and short-circuit detection.",
    ],
  },
  {
    id: "3",
    slug: "career-opportunities-after-mobile-repair-training",
    title: "Career Opportunities After Completing Chip-Level Engineering",
    excerpt:
      "Explore high-demand roles in authorized service centers, Gulf countries, and how to launch your own profitable repair studio.",
    category: "Career Guide",
    author: "Muhammed Shafi",
    authorRole: "Placement Coordinator",
    publishedAt: "Nov 28, 2026",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    content: [
      "As flagship smartphones and laptops become more expensive, customers increasingly prefer certified board-level repair over full motherboard replacements.",
      "Graduates with hands-on diagnostic skills can step into roles across authorized service centers, multi-brand repair hubs, and overseas markets in the UAE, Oman, and Saudi Arabia.",
      "Many technicians also choose the entrepreneurship route—setting up lean, high-trust repair labs with direct vendor access for original spares and tools.",
    ],
  },
  {
    id: "4",
    slug: "how-to-diagnose-laptop-no-power-motherboard-faults",
    title: "How to Diagnose Laptop No-Power Motherboard Faults Step by Step",
    excerpt:
      "Learn the exact power-rail sequence checks for 19V VIN, 3V/5V always-on rails, and EC chip communication.",
    category: "Chip-Level Repair",
    author: "Vishnu Prasad",
    authorRole: "Senior Laptop Trainer",
    publishedAt: "Nov 15, 2026",
    readTime: "7 min read",
    coverImage:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    content: [
      "A laptop showing zero response on the power button is rarely a single-guess problem. Following the power sequence in order keeps repairs predictable.",
      "Begin by checking the 19V adapter rail and input MOSFETs, then verify the 3.3V and 5V always-on coils. Next, confirm BIOS chip activity and embedded controller (EC) signals with an oscilloscope.",
      "Documenting resistance-to-ground measurements on every major inductor builds a fast troubleshooting habit that scales across any laptop brand.",
    ],
  },
  {
    id: "5",
    slug: "why-hands-on-training-beats-theory-in-electronics",
    title: "Why Hands-On Lab Practice Beats Theory in Electronics Repair",
    excerpt:
      "Theory explains how circuits work, but real dead boards build the muscle memory and confidence needed on the job.",
    category: "Career Guide",
    author: "Neha Menon",
    authorRole: "Academic Advisor",
    publishedAt: "Nov 02, 2026",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Reading about voltage dividers and I2C lines is essential, yet real repair mastery happens only when you hold the soldering iron and probe live boards.",
      "Working on real customer-style faults—water damage, drop-impact broken tracks, and dead PMICs—prepares students to handle unpredictable cases calmly under tight turnaround times.",
    ],
  },
  {
    id: "6",
    slug: "rise-of-type-c-fast-charging-ic-repairs",
    title: "The Rise of USB Type-C PD & Fast-Charging IC Repairs",
    excerpt:
      "Fast-charging protocols bring higher voltages and new failure patterns. Here is what technicians should watch for.",
    category: "Industry News",
    author: "Roshan Ali",
    authorRole: "R&D Specialist",
    publishedAt: "Oct 21, 2026",
    readTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80",
    content: [
      "USB Power Delivery (PD) and proprietary 65W–120W fast-charging systems have made charging ports and PD controller ICs one of the most frequent repair tickets today.",
      "Technicians who understand CC-line communication, over-voltage protection (OVP) chips, and thermal sensors can solve charging issues accurately instead of blindly swapping ports.",
    ],
  },
];