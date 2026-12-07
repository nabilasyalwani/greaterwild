"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/shared/config";
import { cn } from "@/shared/lib/utils";

export function MainNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap gap-x-[34px] gap-y-1 text-base tracking-[0.06em]"
    >
      {mainNav.map((link) => {
        const active = isActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "py-2.5 no-underline transition-colors hover:text-rune-cyan",
              active
                ? "text-rune-cyan [text-shadow:0_0_12px_rgba(84,249,251,0.7)]"
                : "text-moon-cream",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
