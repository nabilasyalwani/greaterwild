"use client";

import { useState } from "react";
import { likeMessage, messagesAreLive } from "@/entities/message";
import { useLocalStorage } from "@/shared/lib/use-local-storage";

const NO_LIKES: string[] = [];

/**
 * Likes only go up (Firestore rules allow +1 and nothing else), so each
 * visitor can like a message once; this device remembers which ones.
 */
export function LikeButton({ id, likes }: { id: string; likes: number }) {
  const [liked, setLiked] = useLocalStorage<string[]>(
    "gw-liked-messages",
    NO_LIKES,
  );
  const [pending, setPending] = useState(false);
  const isLiked = liked.includes(id);
  // In preview mode nothing is stored, so show the click locally.
  const shown = likes + (isLiked && !messagesAreLive ? 1 : 0);

  async function like() {
    if (isLiked || pending) return;
    setPending(true);
    try {
      await likeMessage(id);
      setLiked((l) => [...l, id]);
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={like}
      aria-pressed={isLiked}
      disabled={pending}
      aria-label={
        isLiked
          ? `You liked this message. ${shown} likes`
          : `Like this message. ${shown} likes`
      }
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-rune-cyan/40 bg-transparent px-3.5 font-sans text-[15px] text-rune-cyan aria-pressed:cursor-default aria-pressed:border-rune-cyan aria-pressed:bg-rune-cyan aria-pressed:text-ink-night"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 21 C5 15 2 12 2 8 A5 5 0 0 1 12 6 A5 5 0 0 1 22 8 C22 12 19 15 12 21 Z" />
      </svg>
      {shown}
    </button>
  );
}
