import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/mobile-repairing-course" },
  { label: "Facilities", href: "/laptop-repair-training" },
  { label: "Faculties", href: "/mobile-technician-course" },
  { label: "Placements", href: "/laptop-repairing-course" },
  { label: "Our Branches", href: "/institute-of-mobile-repairing" },
  { label: "R & D", href: "/chip-level-repairing" },
  { label: "Testimonials", href: "/smart-phone-repair-course" },
  { label: "Careers", href: "/mobile-repairing-institute" },
  { label: "Blogs", href: "/blogs" },
  { label: "Magnus Forum", href: "/forum" },
  { label: "Contact", href: "/mobile-phone-repair-course" },
];

const COURSES = [
  {
    label: "Smartphone Chiplevel Engineering",
    href: "/diploma-smartphone-technology",
  },
  {
    label: "Smartphone + Laptop Chiplevel Engineering",
    href: "/diploma-smartphone-laptop-technology",
  },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/magnusinstituteoftechnology",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/magnus_instituteoftechnology/",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/magnus-institute-of-technology/",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@magnusinnovative",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="m-footer" aria-label="Site Footer">
      <style>{`
        .m-footer {
          background: #010536;
          color: rgba(255, 255, 255, 0.72);
          border-top: 1px solid rgba(38, 171, 226, 0.22);
          font-family: var(--font-satoshi), -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 0.9rem;
          line-height: 1.6;
        }
        .m-footer-wrap { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
        .m-footer-main {
          display: grid;
          grid-template-columns: 1.3fr 1.4fr 1fr 1.1fr;
          gap: 3rem;
          padding-top: 4rem;
          padding-bottom: 3rem;
        }
        .m-footer a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .m-footer a:hover { color: #26abe2; }
        .m-footer a:focus-visible { outline: 2px solid #26abe2; outline-offset: 3px; }
        .m-footer img { max-width: 180px; height: auto; display: block; }
        .m-footer address { font-style: normal; margin: 1.25rem 0; }
        .m-footer .m-footer-cta {
          display: inline-block;
          padding: 0.6rem 1.25rem;
          border-radius: 999px;
          background: #26abe2;
          color: #010536;
          font-weight: 700;
        }
        .m-footer .m-footer-cta:hover { background: #ffffff; color: #010536; }
        .m-footer h3 {
          margin: 0 0 1rem;
          font-family: var(--font-clash), sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
        }
        .m-footer ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.6rem; }
        .m-footer ul.m-footer-two { grid-template-columns: 1fr 1fr; column-gap: 1.25rem; }
        .m-footer-email { overflow-wrap: anywhere; }
        .m-footer-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.25rem;
          padding-bottom: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.82rem;
        }
        .m-footer-row { display: flex; flex-wrap: wrap; gap: 1.25rem; }
        @media (max-width: 1000px) {
          .m-footer-main { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        }
        @media (max-width: 560px) {
          .m-footer-main { grid-template-columns: 1fr; padding-top: 3rem; }
        }
      `}</style>

      <div className="m-footer-wrap m-footer-main">
        <div>
          <Link href="/" aria-label="Magnus Home">
            <img
              src="/images/navbar/magnus-w-logo.webp"
              alt="Official logo of Magnus Institute of Technology"
            />
          </Link>
          <address>
            Magnus Innovative Technical Services Pvt. Ltd, JSS Shopping Mall,
            CH Bypass, Kuthukal Jn, Manjeri-676123, Kerala
          </address>
          <Link href="/mobile-phone-repair-course" className="m-footer-cta">
            Admissions &amp; Enquiry
          </Link>
        </div>

        <nav aria-label="Quick links">
          <h3>Quick links</h3>
          <ul className="m-footer-two">
            {QUICK_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Courses">
          <h3>Courses</h3>
          <ul>
            {COURSES.map((course) => (
              <li key={course.href}>
                <Link href={course.href}>{course.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>
              <a href="tel:+918368900500">+91 83689 00500</a>
            </li>
            <li className="m-footer-email">
              <a href="mailto:info@magnusinnovative.com">
                info@magnusinnovative.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="m-footer-wrap">
        <div className="m-footer-bottom">
          <span>© {currentYear} Magnus. All rights reserved.</span>
          <div className="m-footer-row">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
              </a>
            ))}
          </div>
          <div className="m-footer-row">
            <Link href="/termsandconditions">Terms &amp; Conditions</Link>
            <Link href="/refund-policy">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}