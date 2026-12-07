import type { ReactNode } from "react";
import { PaperBoat } from "@/shared/ui";
import { formatMessageDate, type Message } from "../model";

/** A message as a lantern-lit paper boat. `actions` holds the like button. */
export function MessageCard({
  message,
  actions,
}: {
  message: Message;
  actions?: ReactNode;
}) {
  return (
    <article className="relative flex flex-col gap-4 rounded-[10px] bg-[linear-gradient(180deg,rgba(26,29,39,0.92),rgba(34,69,129,0.55))] px-[26px] pb-[22px] pt-[30px] shadow-[0_0_0_1px_rgba(84,249,251,0.35),0_0_50px_rgba(84,249,251,0.08)]">
      <PaperBoat
        width={46}
        className="animate-bob self-center drop-shadow-[0_0_10px_rgba(84,249,251,0.6)]"
      />
      <p className="m-0 whitespace-pre-line text-center text-lg leading-relaxed [overflow-wrap:anywhere]">
        {message.text}
      </p>
      <div className="flex items-center justify-between gap-2.5 border-t border-rune-cyan/20 pt-3">
        <span className="text-sm leading-snug text-mist">
          <span className="text-moon-cream">{message.name}</span>
          <br />
          {formatMessageDate(message.createdAt)}
        </span>
        {actions}
      </div>
    </article>
  );
}
