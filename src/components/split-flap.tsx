import { useEffect, useState } from "react";

const GLYPHS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:";
const LENGTH = 16;

/** Advances each cell through the alphabet until it reaches its letter, like a real board. */
export function SplitFlap({ text }: { text: string }) {
  const target = text.padEnd(LENGTH).slice(0, LENGTH);
  const [shown, setShown] = useState(" ".repeat(LENGTH));

  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setInterval(
      () => {
        setShown((current) => {
          if (current === target) return current;
          if (instant) return target;
          return Array.from(current, (char, i) =>
            char === target[i]
              ? char
              : GLYPHS[(GLYPHS.indexOf(char) + 1) % GLYPHS.length],
          ).join("");
        });
      },
      45,
    );
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <p className="flex gap-0.5 sm:gap-1">
      <span className="sr-only">{text}</span>
      {Array.from(shown, (char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="relative grid aspect-3/5 min-w-0 flex-1 place-items-center rounded-md bg-card sm:rounded-lg text-[clamp(0.7rem,3.6vw,1.35rem)] font-semibold text-card-foreground after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-background/40"
        >
          {char}
        </span>
      ))}
    </p>
  );
}
