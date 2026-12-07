import { Wordmark } from "@/shared/ui";
import { MainNav } from "./MainNav";

export function SiteHeader() {
  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-[clamp(20px,5vw,72px)] py-[22px]">
      <Wordmark glow />
      <MainNav />
    </header>
  );
}
