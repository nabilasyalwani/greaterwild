import { ButtonLink } from "@/shared/ui";

export function MemoriamTeaser({ authorName }: { authorName: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-night px-6 py-[140px] text-center">
      <div className="stars absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
        <span className="text-sm tracking-[0.4em] text-rose">IN MEMORIAM</span>
        <h2 className="m-0 font-heading text-[clamp(36px,4vw,58px)] font-normal leading-[1.1]">
          Gather here, for Inun
        </h2>
        <p className="m-0 text-[19px] font-light leading-[1.65] text-mist">
          {authorName} began GreaterWild in 2021. Her story stops at Episode 17;
          her characters keep living in everyone who read them.
        </p>
        <ButtonLink
          href="/in-memoriam#wall"
          variant="ghost"
          tone="var(--rose)"
          className="mt-2"
        >
          Leave her a message
        </ButtonLink>
      </div>
    </section>
  );
}
