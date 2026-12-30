import {
  EXPERIENCE,
  LEADERSHIP,
  type TimelineEntry,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ENTRY_ROW_CLASS =
  "grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 sm:grid-cols-[2rem_minmax(0,1fr)_auto]";
const ENTRY_LOGO_CLASS = "h-[1.375rem] w-8 object-contain object-center";

export function About() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-6 border-b border-border pb-4">
        <h2 className="text-3xl font-bold tracking-[-0.06em] uppercase sm:text-4xl">
          Experience
        </h2>
      </div>

      <p className="mb-10 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        I&apos;m a Phoenix-based software engineer at Honeywell Aerospace.
        Before joining full time, I built applications end-to-end at Honeywell
        and Millennium Health. At California State University San Marcos, I helped raise $160k+ for student
        innovation and led campus organizations.
      </p>
      <div className="space-y-10">
        <WorkHistory entries={EXPERIENCE} />
        <Timeline heading="Leadership" entries={LEADERSHIP} />
      </div>
    </section>
  );
}

function WorkHistory({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div>
      <h3 className="mb-4 text-base font-semibold">Work</h3>
      <ul className="space-y-4">
        {entries.map((entry) => (
          <li
            key={`${entry.org}-${entry.period}`}
            className={ENTRY_ROW_CLASS}
          >
            <div className="row-span-2 flex h-7 items-center sm:row-span-1">
              {entry.logo && (
                <img
                  src={entry.logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={ENTRY_LOGO_CLASS}
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-semibold">{entry.org}</p>
              <p className="text-sm text-muted-foreground">
                {entry.title}
                {entry.location && ` · ${entry.location}`}
              </p>
            </div>
            <time className="col-start-2 text-xs whitespace-nowrap text-muted-foreground tabular-nums sm:col-auto sm:text-right">
              {entry.period}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Timeline({
  heading,
  entries,
}: {
  heading: string;
  entries: TimelineEntry[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-base font-semibold">
        {heading}
      </h3>
      <ul className="space-y-4">
        {entries.map((entry) => (
          <li
            key={`${entry.org}-${entry.period}`}
            className={ENTRY_ROW_CLASS}
          >
            <div className="row-span-2 flex h-7 items-center sm:row-span-1">
              {entry.logo && (
                <img
                  src={entry.logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    ENTRY_LOGO_CLASS,
                    entry.logoAppearance === "monochrome" &&
                      "dark:brightness-0 dark:invert",
                  )}
                />
              )}
            </div>
            <div className="min-w-0">
              <h4 className="font-semibold">{entry.title}</h4>
              <p className="text-sm text-muted-foreground">
                {entry.org}
                {entry.location && ` · ${entry.location}`}
              </p>
            </div>
            <span className="col-start-2 text-xs whitespace-nowrap text-muted-foreground tabular-nums sm:col-auto sm:text-right">
              {entry.period}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
