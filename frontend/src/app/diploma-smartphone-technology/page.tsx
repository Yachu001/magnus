import type { Metadata } from "next";
import MobileCourseHero from "@/components/courses/MobileCourseHero";
import MobileCourseHeroDark from "@/components/courses/MobileCourseHeroDark";

export const metadata: Metadata = {
  title: "Smartphone Technology Course | Mobile Chip-Level Repair Training",
  description:
    "Explore the Smartphone Technology diploma course with hands-on fault diagnosis, schematic reading, micro-soldering, and OJT guidance.",
  alternates: {
    canonical: "https://magnusinnovative.com/mobile-phone-repair-course",
  },
};

export default function Page() {
  return (
    <main>
      <MobileCourseHero
        enquireHref="#enquiry"
        syllabusHref="/brochure/magnus-brochure.pdf"
      />
      <MobileCourseHeroDark />
      {/* Upcoming sections go here */}
    </main>
  );
}