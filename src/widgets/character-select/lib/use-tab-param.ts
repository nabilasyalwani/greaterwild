"use client";

import { useState, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/**
 * The active tab, mirrored in `?tab=` so links like
 * /encyclopedia?tab=places#orphanage open the right panel. Reads the URL on
 * the client only, so the page itself stays static.
 */
export function useTabParam<T extends string>(
  valid: readonly T[],
  fallback: T,
) {
  const fromUrl = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("tab"),
    () => null,
  );
  const [picked, setPicked] = useState<T | null>(null);
  const urlTab = valid.includes(fromUrl as T) ? (fromUrl as T) : null;
  const tab = picked ?? urlTab ?? fallback;

  const setTab = (next: T) => {
    setPicked(next);
    const url = new URL(window.location.href);
    if (next === fallback) url.searchParams.delete("tab");
    else url.searchParams.set("tab", next);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  };

  return [tab, setTab] as const;
}
