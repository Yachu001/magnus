"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV_LINKS, COURSES_DROPDOWN } from "@/data/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <div
      ref={navRef}
      className="pointer-events-none fixed top-4 right-0 left-0 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto inline-flex max-w-full items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-black shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
      >
        <ul className="m-0 hidden list-none items-center gap-1 p-0 md:flex">
          {MAIN_NAV_LINKS.map((item) => {
            const hasDropdown = Boolean(item.hasDropdown && COURSES_DROPDOWN.length);
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (hasDropdown &&
                    COURSES_DROPDOWN.some((course) => course.href === pathname));

            const linkClasses = `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-[#26abe2] text-black hover:bg-[#26abe2]"
                : "bg-transparent text-black hover:bg-[#26abe2]/15"
            }`;

            if (hasDropdown) {
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(true)}
                  onMouseLeave={() => setOpenDropdown(false)}
                >
                  <button
                    type="button"
                    aria-expanded={openDropdown}
                    onClick={() => setOpenDropdown((prev) => !prev)}
                    className={`${linkClasses} cursor-pointer border-0`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={15} aria-hidden="true" />
                  </button>

                  {openDropdown && (
                    <div
                      role="menu"
                      className="absolute top-[calc(100%+10px)] left-1/2 grid w-[560px] -translate-x-1/2 grid-cols-2 gap-2 rounded-2xl border border-black/10 bg-white p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.14)]"
                    >
                      {COURSES_DROPDOWN.map((course) => (
                        <Link
                          key={course.href}
                          href={course.href}
                          role="menuitem"
                          className="flex items-center gap-3 rounded-xl p-2.5 text-left text-black no-underline transition-colors hover:bg-[#26abe2]/15"
                        >
                          <img
                            src={course.image}
                            alt={course.alt}
                            className="h-14 w-20 shrink-0 rounded-lg object-cover"
                          />
                          <span className="text-xs leading-snug font-medium">
                            {course.titlePrefix}{" "}
                            <strong className="font-semibold text-[#0e1846]">
                              {course.titleHighlight}
                            </strong>{" "}
                            {course.titleSuffix}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={item.label} className="relative">
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${linkClasses} no-underline`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-[#26abe2] text-black md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="pointer-events-auto fixed top-20 right-4 left-4 grid gap-1.5 rounded-3xl border border-black/10 bg-white p-4 text-black shadow-[0_20px_48px_rgba(0,0,0,0.18)] md:hidden">
          {MAIN_NAV_LINKS.map((item) => {
            const hasDropdown = Boolean(item.hasDropdown && COURSES_DROPDOWN.length);
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (hasDropdown &&
                    COURSES_DROPDOWN.some((course) => course.href === pathname));

            return (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-sm font-semibold no-underline transition-colors ${
                    isActive
                      ? "bg-[#26abe2] text-black"
                      : "text-black hover:bg-[#26abe2]/15"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
                {hasDropdown &&
                  COURSES_DROPDOWN.map((course) => (
                    <Link
                      key={course.href}
                      href={course.href}
                      onClick={() => setMobileOpen(false)}
                      className="mt-1 flex items-center gap-2.5 rounded-xl py-2 pr-3 pl-5 text-xs font-medium text-black no-underline transition-colors hover:bg-[#26abe2]/15"
                    >
                      <img
                        src={course.image}
                        alt={course.alt}
                        className="h-9 w-12 shrink-0 rounded object-cover"
                      />
                      <span>
                        {course.titleHighlight} {course.titleSuffix}
                      </span>
                    </Link>
                  ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}