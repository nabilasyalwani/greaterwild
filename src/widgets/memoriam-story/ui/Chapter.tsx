import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

/**
 * One chapter band of the memoriam page. Pass `painting` to lay a faded
 * artwork behind it; without one, the page's sky shows through.
 */
export function Chapter({
  id,
  painting,
  className,
  children,
}: {
  id?: string;
  painting?: string | null;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative z-[2] isolate scroll-mt-10 overflow-hidden px-[clamp(20px,5vw,72px)] pb-[120px] pt-10",
        className,
      )}
    >
      {painting && (
        <>
          <Image
            src={painting}
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover opacity-50 blur-[1px]"
          />
          <span
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#1A1D27_0%,rgba(26,29,39,0.35)_22%,rgba(26,29,39,0.45)_78%,#1A1D27_100%)]"
            aria-hidden="true"
          />
        </>
      )}
      {children}
    </section>
  );
}

/** Ornamented glass panel with corner brackets. */
export function OrnatePanel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative border border-moon-cream/35 bg-[linear-gradient(180deg,rgba(30,46,77,0.6),rgba(26,29,39,0.85))] shadow-[inset_0_0_0_8px_rgba(26,29,39,0.4),inset_0_0_0_9px_rgba(244,244,199,0.18),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
