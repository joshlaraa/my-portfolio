import { Link } from "react-router";

import { useDocumentTitle } from "@/hooks/use-document-title";

const CARDS = [
  {
    id: "dead-end",
    digit: "4",
    // The hero's rising steps, breaking off before the destination.
    art: (
      <>
        <path d="M-8 86h34V66h28V46h22" />
        <path d="M84 46h12" strokeDasharray="1 8" />
        <circle cx="103" cy="30" r="5" />
      </>
    ),
  },
  {
    id: "broken-link",
    digit: "0",
    // The hero's linked blocks, pulled apart.
    art: (
      <>
        <rect x="-18" y="18" width="70" height="48" rx="15" />
        <rect x="70" y="50" width="70" height="48" rx="15" />
        <path d="M36 42h14M72 74h14" />
      </>
    ),
  },
  {
    id: "off-course",
    digit: "4",
    // The hero's orbit, with its path drifting away.
    art: (
      <>
        <circle cx="94" cy="20" r="30" />
        <circle cx="94" cy="20" r="49" />
        <path d="M10-4c-4 36 10 56 34 60" />
        <path d="M44 56c24 5 30 22 28 40" strokeDasharray="1 8" />
        <circle cx="72" cy="104" r="4" fill="currentColor" />
      </>
    ),
  },
];

export function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="grid w-full max-w-md grid-cols-3 gap-2 sm:gap-3"
      >
        {CARDS.map(({ id, digit, art }) => (
          <div
            key={id}
            className="relative flex aspect-3/4 items-end overflow-hidden rounded-2xl bg-card-foreground/10 p-4 sm:rounded-[1.35rem]"
          >
            <svg
              viewBox="0 0 120 160"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.11"
              className="pointer-events-none absolute inset-0 size-full mask-[linear-gradient(to_bottom,#000_20%,transparent_82%)]"
            >
              {art}
            </svg>
            <span className="relative text-7xl leading-[0.8] font-black tracking-[-0.055em] sm:text-8xl">
              {digit}
            </span>
          </div>
        ))}
      </div>

      <h1 className="mt-10 text-3xl font-semibold tracking-tighter sm:text-4xl">
        Page not found.
      </h1>
      <p className="mt-2 max-w-md text-pretty text-muted-foreground">
        This page doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 flex h-12 w-full max-w-md items-center justify-center rounded-lg bg-primary px-4 font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
