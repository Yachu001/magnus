import Link from "next/link";
import { Briefcase, Mail, MessageSquare, Phone } from "lucide-react";
import { TOP_BAR_DATA } from "@/data/navigation";

export default function TopBar() {
  return (
    <section className="top_contact bg1" aria-label="Top contact bar">
      <div className="container  p-4 bg-red-200">
        <div className="top_contact_cont flex flex-wrap items-center justify-end gap-3 ">
          <p>
            <Phone size={14} aria-hidden="true" />
            <a href={TOP_BAR_DATA.phoneHref}>{TOP_BAR_DATA.phoneDisplay}</a>
          </p>
          <p>
            <Mail size={14} aria-hidden="true" />
            <a href={TOP_BAR_DATA.emailHref}>{TOP_BAR_DATA.email}</a>
          </p>
          <p className="topMenuItem ca">
            <Link href={TOP_BAR_DATA.careers.href}>
              <Briefcase size={14} aria-hidden="true" />
              <span>{TOP_BAR_DATA.careers.label}</span>
            </Link>
          </p>
          <p className="topMenuItem fo">
            <Link href={TOP_BAR_DATA.forum.href}>
              <MessageSquare size={14} aria-hidden="true" />
              <span>{TOP_BAR_DATA.forum.label}</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}