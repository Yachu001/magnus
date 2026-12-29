export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface CourseMenuItem {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  href: string;
  image: string;
  alt: string;
}

export const TOP_BAR_DATA = {
  phoneDisplay: "+91 83689 00500",
  phoneHref: "tel:+918368900500",
  whatsappHref:
    "https://wa.me/918368900500?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20the%20courses",
  email: "info@magnusinnovative.com",
  emailHref: "mailto:info@magnusinnovative.com",
  careers: {
    label: "Careers",
    href: "/mobile-repairing-institute",
  },
  forum: {
    label: "Magnus Forum",
    href: "/forum",
  },
};

export const COURSES_DROPDOWN: CourseMenuItem[] = [
  {
    titlePrefix: "Electronics & Communication in",
    titleHighlight: "Smartphone Chiplevel",
    titleSuffix: "Engineering",
    href: "/diploma-smartphone-technology",
    image: "/images/navbar/bg-course1.webp",
    alt: "Smartphone chip-level engineering course",
  },
  {
    titlePrefix: "Electronics & Communication in",
    titleHighlight: "Smartphone + Laptop Chiplevel",
    titleSuffix: "Engineering",
    href: "/diploma-smartphone-laptop-technology",
    image: "/images/navbar/br-course2.webp",
    alt: "Smartphone and laptop chip-level engineering course",
  },
];

// Minimal 7-item navbar aligned with the pill-nav request while keeping legacy SEO slugs intact
export const MAIN_NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/mobile-repairing-course" },
  { label: "Courses", href: "/diploma-smartphone-technology", hasDropdown: true },
  { label: "Branches", href: "/institute-of-mobile-repairing" },
  { label: "Blogs", href: "/blogs" },
  { label: "Feedbacks", href: "/smart-phone-repair-course" },
  { label: "Contact", href: "/mobile-phone-repair-course" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/mobile-repairing-course" },
  { label: "Facilities", href: "/laptop-repair-training" },
  { label: "Faculties", href: "/mobile-technician-course" },
  { label: "Placements", href: "/laptop-repairing-course" },
  { label: "Our branches", href: "/institute-of-mobile-repairing" },
  { label: "R & D", href: "/chip-level-repairing" },
  { label: "Testimonials", href: "/smart-phone-repair-course" },
  { label: "Careers", href: "/mobile-repairing-institute" },
  { label: "Terms & Conditions", href: "/termsandconditions" },
  { label: "Blogs", href: "/blogs" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Magnus Forum", href: "/forum" },
  { label: "Contact", href: "/mobile-phone-repair-course" },
];

export const FOOTER_COURSES = [
  {
    label: "Smartphone Chiplevel Engineering",
    href: "/diploma-smartphone-technology",
  },
  {
    label: "Smartphone + Laptop Chiplevel Engineering",
    href: "/diploma-smartphone-laptop-technology",
  },
];

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/magnusinstituteoftechnology" },
  { name: "Instagram", href: "https://www.instagram.com/magnus_instituteoftechnology/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/magnus-institute-of-technology/" },
  { name: "X (Twitter)", href: "https://x.com/InstituteO14393" },
  { name: "YouTube", href: "https://www.youtube.com/@magnusinnovative" },
  { name: "Pinterest", href: "https://www.pinterest.com/magnusinstituteoftechnology/" },
];

export const STUDY_CENTERS = [
  "Tirur",
  "Kochi",
  "Changanassery",
  "Thrissur",
  "Kasaragod",
  "Kannur",
  "Kozhikode",
  "Manjeri",
  "Palakkad",
  "Attingal",
  "Tamil Nadu",
  "Maharashtra",
];