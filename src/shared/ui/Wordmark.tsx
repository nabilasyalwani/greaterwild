import Image from "next/image";
import Link from "next/link";
import { site } from "../config/site";
import { cn } from "../lib/utils";

/** Logo mark + "GreaterWild" in Agresion. */
export function Wordmark({
  href = "/",
  size = "md",
  glow = false,
  className,
}: {
  href?: string | null;
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  className?: string;
}) {
  const mark = { sm: 0, md: 44, lg: 52 }[size];
  const text = { sm: "text-[26px]", md: "text-[30px]", lg: "text-[32px]" }[
    size
  ];
  const content = (
    <>
      {mark > 0 && (
        <Image
          src={site.logo}
          alt=""
          width={mark}
          height={mark}
          className={cn(
            "h-auto",
            glow && "drop-shadow-[0_0_12px_rgba(39,80,153,0.8)]",
          )}
          style={{ height: mark, width: "auto" }}
        />
      )}
      <span className={cn("font-logo leading-none", text)}>{site.name}</span>
    </>
  );
  const classes = cn(
    "flex items-center gap-3 text-moon-cream no-underline hover:text-moon-cream",
    className,
  );
  return href ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <div className={classes}>{content}</div>
  );
}
