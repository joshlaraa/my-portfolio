import {
  BriefcaseBusiness,
  Code2,
  FileText,
} from "lucide-react";

import { DotPattern } from "@/components/ui/dot-pattern";
import { SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-svh overflow-hidden bg-background px-6 text-foreground lg:px-12"
    >
      <SignalHero />
      <DotPattern className="z-0 opacity-30" />
    </section>
  );
}

function SignalHero() {
  return (
    <div className="relative z-10 mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center py-28 text-center">
        <div className="relative size-24 rounded-[1.75rem] bg-white p-3 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.5)] ring-1 ring-black/5 dark:bg-white/95">
          <img
            src="/favicon.png"
            alt=""
            width={64}
            height={64}
            className="size-full rounded-[1.15rem]"
          />
          <span
            aria-label="Available for conversations"
            className="absolute -right-1 -bottom-1 size-3 animate-pulse rounded-full bg-green-500 ring-4 ring-background"
          />
        </div>

        <h1 className="mt-8 max-w-2xl text-5xl leading-[1.02] font-semibold tracking-[-0.06em] text-balance sm:text-6xl md:text-7xl">
          Hi, I&apos;m Josh <span aria-hidden="true">👋</span>
        </h1>
        <p className="mt-5 max-w-xl text-xl leading-snug font-medium tracking-[-0.02em] text-muted-foreground sm:text-2xl">
          I build user-friendly software that makes complex things feel
          simple.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 text-sm text-balance">
          <img
            src="/honeywell-logo.png"
            alt=""
            width={36}
            height={16}
            className="h-4 w-auto object-contain"
          />
          <span>
            Software Engineer I at Honeywell Aerospace
          </span>
        </div>

        <SocialLinks />
      </div>
  );
}

function SocialLinks() {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      {SOCIALS.map((social) => {
        const Icon =
          social.label === "LinkedIn"
            ? BriefcaseBusiness
            : social.label === "GitHub"
              ? Code2
              : FileText;

        return (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label}: ${social.handle} (opens in new tab)`}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-[border-color,background-color,color,transform] duration-200 active:scale-95",
              "border-border bg-background/60 text-muted-foreground hover:border-foreground/20 hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
            {social.label}
          </a>
        );
      })}
    </div>
  );
}
