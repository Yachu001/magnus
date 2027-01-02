import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import HomeHero from "@/components/home/HomeHero";
import StatsBarSection from "@/components/home/StatsBarSection";
import AdmissionProcessSection from "@/components/home/AdmissionProcessSection";
import AssociatedCompanies from "@/components/home/AssociatedCompanies";
import BenefitsCarouselSection from "@/components/home/BenefitsCarouselSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import PlacementsSection from "@/components/home/PlacementsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title:
    "Magnus Institute of Technology | Mobile & Laptop Repair Training Kerala",
  description:
    "Join Mobile & Laptop Repair Training in Kerala at Magnus Innovative Institute. Get hands-on practical training, expert guidance, and career-focused certification.",
  alternates: {
    canonical: "https://magnusinnovative.com",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#010536] text-white">
      <Navbar />

      <main id="main-content" className="w-full">
        <HomeHero />
        <StatsBarSection />
        <PlacementsSection />
        <BenefitsCarouselSection />
        <AssociatedCompanies />
        <AdmissionProcessSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </div>
  );
}