"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Courses", href: "/certify" },
  { label: "Flashcards", href: "/certify/flashcards" },
  { label: "Scenarios", href: "/certify/scenarios" },
  { label: "Guides", href: "/certify/guides" },
  { label: "Blog", href: "/certify/blog" },
  { label: "Standards", href: "/certify/standards" },
  { label: "My Certs", href: "/certify/my-certificates" },
  { label: "Verify", href: "/certify/verify" },
] as const;

export function CertifySubnav() {
  const pathname = usePathname() ?? "";

  return (
    <nav
      aria-label="Certify navigation"
      className="no-print border-b border-line bg-surface"
    >
      <div className="no-scrollbar mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-4">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/certify"
              ? pathname === "/certify" || pathname.startsWith("/certify/course")
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 py-3 text-[13px] font-medium transition-colors ${
                active
                  ? "border-accent text-ink"
                  : "border-transparent text-soft hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
