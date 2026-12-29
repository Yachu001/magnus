import type { MetadataRoute } from "next";

const BASE_URL = "https://magnusinnovative.com";

const ROUTES = [
  "",
  "mobile-repairing-course",
  "laptop-repair-training",
  "mobile-technician-course",
  "laptop-repairing-course",
  "mobile-phone-repair-course",
  "diploma-smartphone-technology",
  "diploma-smartphone-laptop-technology",
  "blogs",
  "forum",
  "termsandconditions",
  "refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: route ? `${BASE_URL}/${route}` : BASE_URL,
    lastModified: now,
  }));
}