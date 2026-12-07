import Link from "next/link";
import { footerNav, site } from "@/shared/config";
import { RuneBand, Wordmark } from "@/shared/ui";

export function SiteFooter() {
  return (
    <footer className="relative z-[2] flex flex-col gap-8 overflow-hidden border-t border-rune-cyan/25 bg-ink-night/70 px-[clamp(20px,5vw,72px)] pb-12 pt-16">
      <RuneBand className="block overflow-hidden text-sm opacity-45">
        ᚷᚱᛖᚨᛏᛖᚱᚹᛁᛚᛞ ✦ ᚦᛖ ᚢᚾᚠᛁᚾᛁᛊᚺᛖᛞ ᚨᚱᚲᚺᛁᚹᛖ ✦ ᚷᚱᛖᚨᛏᛖᚱᚹᛁᛚᛞ ✦ ᚦᛖ ᚢᚾᚠᛁᚾᛁᛊᚺᛖᛞ
        ᚨᚱᚲᚺᛁᚹᛖ ✦ ᚷᚱᛖᚨᛏᛖᚱᚹᛁᛚᛞ
      </RuneBand>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Wordmark size="lg" href={null} />
        <span className="text-[15px] text-mist">{site.credit}</span>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]"
        >
          {footerNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="py-2.5 text-moon-cream no-underline hover:text-rune-cyan"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
