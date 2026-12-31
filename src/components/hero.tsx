import { StatusBoard } from "@/components/status-board";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 py-5 sm:pt-5 sm:pb-10">
      <div className="flex flex-col items-center justify-center lg:items-start">
        <h1 className="text-center text-[clamp(3.75rem,6.5vw,7.25rem)] leading-[0.8] font-black tracking-[-0.055em] uppercase lg:text-left">
          <span className="block">Software</span>
          <span className="mt-2 block text-muted-foreground">Engineer</span>
        </h1>

        <p className="mt-7 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground sm:text-xl lg:text-left">
          I build user-friendly software that makes complex things feel simple.
        </p>

        <div className="mt-8 grid w-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          <HeroStrength
            title="Lead"
            description="I like taking initiative."
            art="steps"
          />
          <HeroStrength
            title="Collaborate"
            description="I do my best work with others."
            art="links"
          />
          <HeroStrength
            title="Execute"
            description="I turn ideas into outcomes."
            art="orbit"
          />
        </div>

        <StatusBoard />
      </div>
    </section>
  );
}

type StrengthArt = "steps" | "links" | "orbit";

function HeroStrength({
  title,
  description,
  art,
}: {
  title: string;
  description: string;
  art: StrengthArt;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-end overflow-hidden rounded-2xl bg-card p-4 transition-colors duration-200 hover:bg-secondary sm:min-h-32 sm:rounded-[1.35rem]",
        art === "orbit" ? "col-span-2 min-h-28 sm:col-span-1" : "min-h-36",
      )}
    >
      <StatArtwork variant={art} />
      <div className="relative z-10">
        <h2 className="text-base leading-tight font-semibold tracking-tight sm:text-lg">
          {title}
        </h2>
        <p
          className={cn(
            "mt-1.5 text-xs leading-snug text-muted-foreground sm:text-sm",
            // Reserve two lines so side-by-side titles line up.
            art === "orbit" ? "sm:min-h-[2lh]" : "min-h-[2lh]",
          )}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function StatArtwork({ variant }: { variant: StrengthArt }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 110"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute top-0 right-0 aspect-180/110 text-foreground mask-[linear-gradient(to_bottom,#000_20%,transparent_82%)] sm:left-0 sm:aspect-auto sm:h-full sm:w-full",
        variant === "orbit" ? "h-full" : "w-full",
      )}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      opacity="0.11"
    >
      {variant === "steps" && (
        <>
          <path d="M-8 77h38V61h34V44h35V27h43" />
          <circle cx="142" cy="27" r="4" fill="currentColor" />
          <path d="M130 27h25" />
        </>
      )}
      {variant === "links" && (
        <>
          <rect x="25" y="24" width="64" height="43" rx="14" />
          <rect x="91" y="39" width="64" height="43" rx="14" />
          <path d="M73 46h34" />
        </>
      )}
      {variant === "orbit" && (
        <>
          <circle cx="145" cy="12" r="27" />
          <circle cx="145" cy="12" r="43" />
          <path d="M94 0c-2 28 14 43 40 47s37 20 34 49" />
        </>
      )}
    </svg>
  );
}
