import { ButtonLink, RuneBand, Wordmark } from "@/shared/ui";

export default function NotFound() {
  return (
    <main className="stars flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <Wordmark size="lg" />
      <RuneBand className="text-base">ᛚᛟᛊᛏ ᛁᚾ ᚦᛖ ᚨᚱᚲᚺᛁᚹᛖ</RuneBand>
      <h1 className="m-0 font-heading text-[clamp(40px,5vw,72px)] font-normal leading-none">
        This page was never written
      </h1>
      <p className="m-0 max-w-[480px] text-lg font-light text-mist">
        Some parts of the archive are still missing. The stories are right where
        she left them.
      </p>
      <ButtonLink href="/stories">Back to the stories</ButtonLink>
    </main>
  );
}
