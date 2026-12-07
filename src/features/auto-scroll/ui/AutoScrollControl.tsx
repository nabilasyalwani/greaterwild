"use client";

import { ToolButton, ToolGroup } from "@/shared/ui";
import type { useAutoScroll } from "../use-auto-scroll";

export function AutoScrollControl({
  state,
}: {
  state: ReturnType<typeof useAutoScroll>;
}) {
  if (!state.available) return null;
  return (
    <ToolGroup>
      <ToolButton onClick={state.toggle} aria-pressed={state.playing}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d={
              state.playing
                ? "M7 5 H10 V19 H7 Z M14 5 H17 V19 H14 Z"
                : "M8 5 L19 12 L8 19 Z"
            }
          />
        </svg>
        Auto-scroll
      </ToolButton>
      <ToolButton
        onClick={state.cycleSpeed}
        aria-label={`Auto-scroll speed: ${state.speedLabel}. Change speed`}
      >
        {state.speedLabel}
      </ToolButton>
    </ToolGroup>
  );
}
