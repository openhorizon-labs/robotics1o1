"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "@/components/search";
import { Wordmark } from "@/components/wordmark";

const links = [
  { href: "/paths", label: "Pathways", narrow: false },
  { href: "/learn", label: "My learning", narrow: true },
];

/**
 * One header for every page: home, the two places to browse from, the
 * learner's own page, and search. Pages add a readout on the right.
 */
export function SiteHeader({
  sticky = false,
  children,
}: {
  sticky?: boolean;
  children?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <header
      className={`flex items-center justify-between gap-4 border-b border-hair bg-ground py-4 print:hidden ${
        sticky ? "sticky top-0 z-10" : ""
      }`}
    >
      <Link
        href="/"
        aria-label="Robotics 1O1, course index"
        className="shrink-0 transition-colors hover:text-signal-deep"
      >
        <Wordmark className="text-base" />
      </Link>
      <div className="flex items-center gap-3 sm:gap-5">
        <nav aria-label="Site" className="flex items-center gap-3 sm:gap-5">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`t-legend transition-colors hover:text-ink ${
                  link.narrow ? "" : "hidden sm:inline"
                } ${active ? "text-ink underline decoration-signal decoration-2 underline-offset-[6px]" : "text-muted"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Search />
        {children}
      </div>
    </header>
  );
}
