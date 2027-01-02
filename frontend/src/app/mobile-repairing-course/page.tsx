import type { Metadata } from "next";
import About from "@/components/about/About";
import Hero from "@/components/about/Hero";
import OverviewSection from "@/components/about/OverviewSection";
import InfraSection from "@/components/about/InfraSection";
import AchievementsSection from "@/components/about/AchievementsSection";
import TeamSection from "@/components/about/TeamSection";
import AboutContactCta from "@/components/about/AboutContactCta";
import AboutHero from "@/components/about/AboutHero";

export const metadata: Metadata = {
  title: "About Us | Magnus Institute of Technology",
  description:
    "Learn about Magnus Institute of Technology, our mission, vision, core values, industry affiliations, and hands-on chip-level training.",
  alternates: {
    canonical: "https://magnusinnovative.com/mobile-repairing-course",
  },
};

export default function AboutPage() {
  return (
    <div id="about-page">
      <AboutHero />
      {/* <Hero /> */}
      <OverviewSection />
      <InfraSection />
      <AchievementsSection />
      <TeamSection />
      <AboutContactCta />
    </div>
  );
}