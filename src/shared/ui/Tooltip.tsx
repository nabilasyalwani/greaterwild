"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "../lib/utils";

/**
 * Hover/focus tooltip that sits above its trigger. The trigger is rendered by
 * the caller via a render prop so it can be a link or a button.
 */
export function Tooltip({
  content,
  children,
  className,
}: {
  content: ReactNode;
  children: (props: {
    "aria-describedby": string | undefined;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
  }) => ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <span className="relative inline-block">
      {children({
        "aria-describedby": open ? id : undefined,
        onMouseEnter: show,
        onMouseLeave: hide,
        onFocus: show,
        onBlur: hide,
      })}
      {open && (
        <span
          id={id}
          role="tooltip"
          className={cn(
            "absolute bottom-[calc(100%+12px)] left-0 z-30 flex w-[300px] max-w-[80vw] animate-fade-up flex-col gap-1.5 rounded-[10px] bg-abyss px-5 py-[18px] font-sans text-[15px] leading-normal text-moon-cream shadow-[0_0_0_1px_rgba(84,249,251,0.6),0_14px_40px_rgba(0,0,0,0.5)]",
            className,
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
