import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";

import StatsBarSection from "@/components/home/StatsBarSection";
import AboutSection from "@/components/home/AboutSection";
import CourseSection from "@/components/home/HomeSections";
import CourseSection1 from "@/components/home/CourseSection1";
import TeamSection from "@/components/home/teamSection";
import AssociatedCompanies from "@/components/home/AssociatedCompanies";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import PlacementsSection from "@/components/home/PlacementsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import Footer from "@/components/layout/Footer";
import BenefitsCarouselSection from "@/components/home/BenefitsCarouselSection";
import AdmissionProcessSection from "@/components/home/AdmissionProcessSection";
import HomeContactSection from "@/components/home/HomeContactSection";
import { Combine, Contact } from "lucide-react";
import ContactSection from "@/components/home/ContactSection";
import FloatingPhoneShowcase from "@/components/home/FloatingPhoneShowcase";
import HomeHero from "@/components/home/HomeHero";
import ZoomShowcase from "@/components/home/ZoomShowcase";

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
      {/* Sticky pill navbar with 16px (top-4) gap from top */}

      <main id="main-content" className="-mt-16">
        {/* Hero section (HeroSection_2.tsx) */}
        {/* <FloatingPhoneShowcase /> */}
        <HomeHero />
        {/* <CombinedZoomStage /> */}

        
        
        {/* <HeroSection />  */}

        {/* About / Why Magnus */}
        {/* <AboutOverviewSection /> */}
        {/* <AboutSection /> */}
        
        {/* <CourseSection /> */}
        {/* <CourseSection1 /> */}
        <StatsBarSection />
        <TeamSection />
        <AdmissionProcessSection />
        <AssociatedCompanies />
        <BenefitsCarouselSection />
        <WhyChooseUsSection />
        <PlacementsSection />
        <CertificationsSection />
        <TestimonialsSection />
        <ContactSection />
        
        
      </main>
    </div>
  );
}