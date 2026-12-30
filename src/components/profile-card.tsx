import { FaGithub, FaLinkedin, FaRegFileLines } from "react-icons/fa6";

import { SOCIALS } from "@/data/portfolio";

export function ProfileCard() {
  return (
    <aside
      aria-labelledby="profile-name"
      className="lg:sticky lg:top-24 lg:self-start"
    >
      <div className="flex flex-col items-center rounded-[1.75rem] bg-card p-5 text-center text-card-foreground sm:p-6 lg:p-7">
        <div className="relative mb-5 aspect-square w-28 shrink-0 overflow-hidden rounded-2xl bg-[#f5f5f7] sm:w-32 lg:mb-6 lg:w-full">
          <img
            src="/avatar-outline.png"
            alt="Illustrated portrait of Josh Lara"
            width={720}
            height={720}
            className="size-full object-cover mix-blend-multiply"
          />
        </div>

        <h2
          id="profile-name"
          className="text-2xl leading-tight font-bold tracking-tighter sm:text-3xl"
        >
          Josh Lara
        </h2>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-base">
          Hey, I&apos;m Josh! I build software at Honeywell Aerospace. Off the
          clock, you&apos;ll find me at the gym, chasing new places, or finding
          my next favorite song.
        </p>

        <div className="mt-auto w-full pt-6">
          <p className="border-t border-border pt-4 text-center text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            Find me elsewhere
          </p>
          <div className="mt-2 flex justify-center gap-1">
            {SOCIALS.map((social) => {
              const Icon =
                social.label === "LinkedIn"
                  ? FaLinkedin
                  : social.label === "GitHub"
                    ? FaGithub
                    : FaRegFileLines;

              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label}: ${social.handle} (opens in new tab)`}
                  className="inline-flex size-11 items-center justify-center rounded-xl text-card-foreground/70 transition-colors duration-200 hover:bg-card-foreground/10 hover:text-card-foreground"
                >
                  <Icon aria-hidden="true" className="size-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
