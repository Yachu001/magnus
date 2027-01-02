import type { Metadata } from "next";
import BlogHero from "@/components/blog/BlogHero";
import BlogListingSection from "@/components/blog/BlogListingSection";

export const metadata: Metadata = {
  title: "Blogs | Mobile & Laptop Repair Guides & News",
  description:
    "Read chip-level repair guides, lab tool recommendations, and career advice from Magnus Institute of Technology.",
  alternates: {
    canonical: "https://magnusinnovative.com/blogs",
  },
};

export default function BlogsPage() {
  return (
    <main>
      <BlogHero />
      <BlogListingSection />
    </main>
  );
}