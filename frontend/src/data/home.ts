export interface HomeCourse {
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

export interface StudentStory {
  name: string;
  location: string;
  role: string;
  image: string;
}

export const HOME_COURSES: HomeCourse[] = [
  {
    badge: "COURSE 1",
    title: "Smartphone Chip-Level Engineering",
    subtitle: "Micro-soldering, schematics, power rails & diagnostics",
    href: "/diploma-smartphone-technology",
    image: "/images/navbar/bg-course1.webp",
  },
  {
    badge: "COURSE 2",
    title: "Smartphone + Laptop Chip-Level Engineering",
    subtitle: "Dual-track hardware, BIOS/EC recovery & lab practice",
    href: "/diploma-smartphone-laptop-technology",
    image: "/images/navbar/br-course2.webp",
  },
];

export const STUDENT_STORIES: StudentStory[] = [
  {
    name: "Zayan",
    location: "Kerala",
    role: "Mobile Service Technician",
    image: "/images/testimonial/Sayani.webp",
  },
  {
    name: "Dilshad",
    location: "Cherpulassery",
    role: "Chip-Level Engineer",
    image: "/images/testimonial/2.webp",
  },
  {
    name: "Akash",
    location: "Wandoor",
    role: "Service Center Specialist",
    image: "/images/testimonial/3.webp",
  },
];

export interface PartnerCompany {
  id: string;
  name: string;
  category: 'Smartphone OEM' | 'Global Hardware' | 'Ecosystem';
  src: string;
  alt: string;
}

export const PARTNER_COMPANIES: PartnerCompany[] = [
  { id: 'apple', name: 'Apple', category: 'Smartphone OEM', src: '/images/partners/apple.jpg', alt: 'Apple partner logo' },
  { id: 'samsung', name: 'Samsung', category: 'Smartphone OEM', src: '/images/partners/samsung.jpg', alt: 'Samsung partner logo' },
  { id: 'huawei', name: 'Huawei', category: 'Global Hardware', src: '/images/partners/huawei.jpg', alt: 'Huawei partner logo' },
  { id: 'lenovo', name: 'Lenovo', category: 'Global Hardware', src: '/images/partners/lenovo.jpg', alt: 'Lenovo partner logo' },
  { id: 'motorola', name: 'Motorola', category: 'Smartphone OEM', src: '/images/partners/motorola.jpg', alt: 'Motorola partner logo' },
  { id: 'oppo', name: 'Oppo', category: 'Smartphone OEM', src: '/images/partners/oppo.jpg', alt: 'Oppo partner logo' },
  { id: 'realme', name: 'Realme', category: 'Ecosystem', src: '/images/partners/realme.jpg', alt: 'Realme partner logo' },
  { id: 'vivo', name: 'Vivo', category: 'Ecosystem', src: '/images/partners/vivo.jpg', alt: 'Vivo partner logo' },
];

export const ASSOCIATED_BRANDS = [
  { name: "Apple", src: "/images/clients/1.webp" },
  { name: "Samsung", src: "/images/clients/2.webp" },
  { name: "Oppo", src: "/images/clients/3.webp" },
  { name: "Nokia", src: "/images/clients/4.webp" },
  { name: "Redmi", src: "/images/clients/5.webp" },
  { name: "Vivo", src: "/images/clients/6.webp" },
  { name: "Lenovo", src: "/images/clients/7.webp" },
  { name: "ASUS", src: "/images/clients/9.webp" },
];