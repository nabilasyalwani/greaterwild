"use client";

import { useEffect, useState } from "react";
import {
  ANONYMOUS,
  MessageCard,
  messagesAreLive,
  subscribeToMessages,
  type Message,
  type NewMessage,
} from "@/entities/message";
import { LikeButton } from "@/features/like-message";
import { PostMessageForm } from "@/features/post-message";
import { SectionLabel } from "@/shared/ui";

/**
 * Chapter V: paper boats. Live from Firestore when configured; otherwise a
 * local preview so the page can be designed and tested without a backend.
 */
export function MessageWall() {
  const [live, setLive] = useState<Message[] | null>(null);
  const [preview, setPreview] = useState<Message[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!messagesAreLive) return;
    return subscribeToMessages(
      (msgs) => {
        setLive(msgs);
        setError(false);
      },
      () => setError(true),
    );
  }, []);

  const addPreview = (m: NewMessage) =>
    setPreview((list) => [
      {
        id: `local-${Date.now()}`,
        text: m.text.trim(),
        name: m.name.trim() || ANONYMOUS,
        createdAt: new Date(),
        likes: 0,
      },
      ...list,
    ]);

  const messages = messagesAreLive ? (live ?? []) : preview;
  const loading = messagesAreLive && live === null && !error;
  const count = messages.length;

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12">
      <div className="flex flex-col items-center gap-4 text-center">
        <SectionLabel>Chapter V · Paper boats</SectionLabel>
        <h2 className="m-0 font-heading text-[clamp(38px,4.4vw,64px)] font-normal leading-[1.05]">
          Whenever you miss her
        </h2>
        <p className="m-0 max-w-[560px] text-[19px] font-light leading-[1.65] text-mist">
          Write to Inun. Each message is folded into a paper boat and set out on
          the sea.
        </p>
        <span className="text-[15px] tracking-[0.2em] text-rune-cyan">
          {loading
            ? "GATHERING THE BOATS…"
            : `${count} PAPER BOAT${count === 1 ? "" : "S"} ON THE SEA`}
        </span>
      </div>

      <PostMessageForm onPreview={addPreview} />

      {!messagesAreLive && (
        <p className="m-0 max-w-[560px] text-center text-sm text-mist">
          Preview mode: the message wall isn’t connected yet, so boats you send
          here stay on this page only.
        </p>
      )}
      {error && (
        <p role="alert" className="m-0 text-center text-[15px] text-rose">
          The sea is quiet right now. Messages couldn’t be loaded; please try
          again later.
        </p>
      )}

      <div
        className="grid w-full grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6"
        aria-live="polite"
        aria-busy={loading}
      >
        {messages.map((m) => (
          <MessageCard
            key={m.id}
            message={m}
            actions={<LikeButton id={m.id} likes={m.likes} />}
          />
        ))}
      </div>
    </div>
  );
}
