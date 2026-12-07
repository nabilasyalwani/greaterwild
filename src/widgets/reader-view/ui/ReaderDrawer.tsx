"use client";

import { Drawer } from "@base-ui/react/drawer";
import { Tabs } from "@base-ui/react/tabs";
import { useState, type ReactNode } from "react";
import type { EpisodeLink } from "@/entities/episode";
import { AutoScrollControl, type useAutoScroll } from "@/features/auto-scroll";
import {
  FontList,
  FontSizeControl,
  ThemePicker,
  type useReaderSettings,
} from "@/features/reader-settings";
import { StaggerIn } from "@/shared/ui";
import { ChapterList } from "./ChapterList";

/**
 * Below the lg breakpoint the toolbar and the chapter list don't fit beside
 * the text, so they move into a panel that slides in from the right.
 */
export function ReaderDrawer({
  settings,
  auto,
  episodes,
  current,
  seasonTitle,
}: {
  settings: ReturnType<typeof useReaderSettings>;
  auto: ReturnType<typeof useAutoScroll>;
  episodes: EpisodeLink[];
  current: number;
  seasonTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<DrawerTab>("settings");
  const { size, theme, font, smaller, bigger, setTheme, setFont } = settings;

  // Starting auto-scroll closes the panel so the text is visible. (Tapping
  // inside the panel afterwards would otherwise stop it again.)
  const autoInDrawer = {
    ...auto,
    toggle: () => {
      if (!auto.playing) setOpen(false);
      auto.toggle();
    },
  };

  return (
    <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection="right">
      <Drawer.Trigger
        aria-label="Chapters and reading settings"
        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-inherit shadow-[0_0_0_1px_rgba(137,177,195,0.4)] hover:bg-mist/15 lg:hidden"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h10M4 12h16M4 17h10" />
          <circle cx="18" cy="7" r="2" />
          <circle cx="18" cy="17" r="2" />
        </svg>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-40 min-h-dvh bg-black opacity-[calc(0.6*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-stretch justify-end">
          <Drawer.Popup
            className="flex h-full w-[min(380px,90vw)] flex-col overflow-hidden font-sans shadow-[-1px_0_0_rgba(137,177,195,0.3),-24px_0_60px_rgba(0,0,0,0.4)] outline-none [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:[transform:translateX(100%)] data-starting-style:[transform:translateX(100%)] data-swiping:select-none data-swiping:duration-0"
            style={{ background: theme.bg, color: theme.fg }}
          >
            <Drawer.Content className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5">
                <Drawer.Title className="m-0 font-heading text-[28px] font-normal leading-none">
                  Reading
                </Drawer.Title>
                <Drawer.Close
                  aria-label="Close"
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-inherit shadow-[0_0_0_1px_rgba(137,177,195,0.4)] hover:bg-mist/15"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </Drawer.Close>
              </div>

              <Tabs.Root
                value={tab}
                onValueChange={(v) => setTab(v as DrawerTab)}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="px-5 pb-4">
                  <Tabs.List
                    aria-label="Sidebar sections"
                    className="relative z-0 grid grid-cols-2 rounded-full p-1 shadow-[0_0_0_1px_rgba(137,177,195,0.35)]"
                  >
                    <Tabs.Tab value="settings" className={TAB_CLASS}>
                      <SlidersIcon />
                      Settings
                    </Tabs.Tab>
                    <Tabs.Tab value="chapters" className={TAB_CLASS}>
                      <ListIcon />
                      Chapters
                    </Tabs.Tab>
                    <Tabs.Indicator
                      className="absolute left-0 top-1/2 -z-10 h-[var(--active-tab-height)] w-[var(--active-tab-width)] -translate-y-1/2 translate-x-[var(--active-tab-left)] rounded-full transition-[translate,width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      style={{
                        background: theme.accent,
                        boxShadow: `0 0 18px ${theme.glow}`,
                      }}
                    />
                  </Tabs.List>
                </div>

                <Tabs.Panel
                  value="settings"
                  className={PANEL_CLASS}
                  style={{ "--accent": theme.accent } as React.CSSProperties}
                >
                  <StaggerIn delay={0.12} className="flex flex-col gap-7">
                    <Section label="Text size">
                      <FontSizeControl
                        size={size}
                        onSmaller={smaller}
                        onBigger={bigger}
                      />
                    </Section>
                    <Section label="Font">
                      <FontList font={font} theme={theme} onChange={setFont} />
                    </Section>
                    <Section label="Theme">
                      <ThemePicker theme={theme} onChange={setTheme} />
                    </Section>
                    {auto.available && (
                      <Section label="Auto-scroll">
                        <AutoScrollControl state={autoInDrawer} />
                      </Section>
                    )}
                  </StaggerIn>
                </Tabs.Panel>

                <Tabs.Panel value="chapters" className={PANEL_CLASS}>
                  <nav
                    aria-label={`${seasonTitle} episodes`}
                    className="flex flex-col gap-3"
                  >
                    <SectionLabel>
                      {seasonTitle} · {episodes.length} episodes
                    </SectionLabel>
                    <StaggerIn selector="li" delay={0.1} stagger={0.03}>
                      <ChapterList
                        episodes={episodes}
                        current={current}
                        accent={theme.accent}
                        onNavigate={() => setOpen(false)}
                      />
                    </StaggerIn>
                  </nav>
                </Tabs.Panel>
              </Tabs.Root>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

type DrawerTab = "settings" | "chapters";

const TAB_CLASS =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-transparent px-3 text-sm tracking-[0.04em] text-inherit opacity-75 outline-none transition-[color,opacity] duration-200 hover:opacity-100 focus-visible:shadow-[0_0_0_2px_currentColor] data-active:text-ink-night data-active:opacity-100";

const PANEL_CLASS =
  "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-8 pt-3 outline-none [scrollbar-width:thin] [[hidden]]:hidden";

function SlidersIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h10M4 17h6M18 7h2M14 17h6" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="12" cy="17" r="2" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" strokeWidth="2.6" />
    </svg>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[11px] uppercase tracking-[0.28em] opacity-60">
      {children}
    </span>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <SectionLabel>{label}</SectionLabel>
      {children}
    </div>
  );
}
