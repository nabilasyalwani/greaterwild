"use client";

import { useId, useState, type FormEvent } from "react";
import {
  addMessage,
  MESSAGE_MAX_LENGTH,
  messagesAreLive,
  NAME_MAX_LENGTH,
  validateMessage,
  type NewMessage,
} from "@/entities/message";
import { Button, CornerBracket } from "@/shared/ui";

const field =
  "w-full rounded-md border border-moon-cream/30 bg-abyss/80 px-4 py-3.5 font-sans text-[17px] text-moon-cream focus:outline-2 focus:outline-offset-2 focus:outline-rune-cyan";

/**
 * Write to Inun. Saves to Firestore when connected; otherwise hands the
 * message to `onPreview` so the wall still works as a local preview.
 */
export function PostMessageForm({
  onPreview,
}: {
  onPreview?: (message: NewMessage) => void;
}) {
  const nameId = useId();
  const msgId = useId();
  const statusId = useId();
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState<{
    kind: "error" | "ok";
    text: string;
  } | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const input = { name, text };
    const problem = validateMessage(input);
    if (problem) {
      setStatus({ kind: "error", text: problem });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      if (messagesAreLive) await addMessage(input);
      else onPreview?.(input);
      setText("");
      setStatus({ kind: "ok", text: "Your paper boat is on the sea." });
    } catch {
      setStatus({
        kind: "error",
        text: "It didn’t sail. Please try again in a moment.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-describedby={status ? statusId : undefined}
      className="relative grid w-full max-w-[760px] grid-cols-1 gap-x-5 gap-y-[18px] border border-moon-cream/35 bg-[linear-gradient(180deg,rgba(30,46,77,0.6),rgba(26,29,39,0.85))] px-[clamp(24px,5vw,56px)] py-12 shadow-[inset_0_0_0_8px_rgba(26,29,39,0.4),inset_0_0_0_9px_rgba(244,244,199,0.18),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]"
    >
      <CornerBracket double className="-left-px -top-px" />
      <CornerBracket double className="-bottom-px -right-px -scale-100" />
      <div className="flex flex-col gap-2">
        <label htmlFor={nameId} className="text-[15px] font-medium">
          Your name <span className="font-light text-mist">(optional)</span>
        </label>
        <input
          id={nameId}
          className={field}
          type="text"
          autoComplete="name"
          maxLength={NAME_MAX_LENGTH}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={msgId} className="text-[15px] font-medium">
          Message
        </label>
        <textarea
          id={msgId}
          className={`${field} resize-y`}
          rows={4}
          required
          maxLength={MESSAGE_MAX_LENGTH}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <span className="self-end text-[13px] text-mist">
          {text.length} / {MESSAGE_MAX_LENGTH}
        </span>
      </div>
      <div className="flex flex-col items-center gap-3 pt-1.5">
        <Button type="submit" disabled={sending}>
          {sending ? "Folding your boat…" : "Set a paper boat sailing"}
        </Button>
        <p
          id={statusId}
          role="status"
          className={
            status?.kind === "error"
              ? "m-0 text-[15px] text-rose"
              : "m-0 text-[15px] text-rune-cyan"
          }
        >
          {status?.text}
        </p>
      </div>
    </form>
  );
}
