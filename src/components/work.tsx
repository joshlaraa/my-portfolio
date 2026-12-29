import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { PROJECTS, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Work() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    const updateScrollState = () => {
      const firstCard = scroller.querySelector<HTMLElement>(
        "[data-project-card]",
      );
      const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
      const scrollerLeft = scroller.getBoundingClientRect().left;
      const firstCardLeft =
        firstCard?.getBoundingClientRect().left ?? scrollerLeft;

      setCanScrollPrevious(firstCardLeft < scrollerLeft - 8);
      setCanScrollNext(scroller.scrollLeft < maxScrollLeft - 8);
    };

    updateScrollState();
    scroller.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      scroller.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollProjects = (direction: "previous" | "next") => {
    const scroller = scrollerRef.current;
    const firstCard = scroller?.querySelector<HTMLElement>(
      "[data-project-card]",
    );

    if (!scroller || !firstCard) {
      return;
    }

    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 0;
    const distance = firstCard.offsetWidth + gap;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";

    scroller.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior,
    });
  };

  return (
    <section
      id="work"
      className="scroll-mt-24 overflow-hidden pt-32 pb-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="px-6 lg:px-12">
          <div className="mb-10 flex items-end justify-between gap-6 sm:mb-14">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-balance sm:text-5xl md:text-6xl">
              A few things I&apos;ve built.
            </h2>
            <span className="hidden shrink-0 pb-1 text-sm text-muted-foreground sm:block">
              {PROJECTS.length} projects
            </span>
          </div>
        </div>

        <div
          ref={scrollerRef}
          aria-label="Projects"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-end px-6 lg:px-12">
          <div className="flex gap-2">
            <CarouselButton
              direction="previous"
              disabled={!canScrollPrevious}
              onClick={() => scrollProjects("previous")}
            />
            <CarouselButton
              direction="next"
              disabled={!canScrollNext}
              onClick={() => scrollProjects("next")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article
      data-project-card
      className="group flex min-h-[31rem] shrink-0 snap-start basis-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[1.75rem] bg-muted/75 ring-1 ring-border/60 transition-transform duration-300 hover:-translate-y-1 sm:basis-[21rem] lg:basis-[22rem]"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} (opens in new tab)`}
        className="flex h-full flex-col rounded-[1.75rem] focus-visible:outline-none"
      >
        <div className="relative aspect-[1.45] overflow-hidden bg-muted">
          <img
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
            className="block size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance">
              {project.title}
            </h3>
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:rotate-45"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <p className="mt-auto pt-6 text-xs text-muted-foreground">
            {project.tags.slice(0, 3).join(" · ")}
          </p>
        </div>
      </a>
    </article>
  );
}

function CarouselButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const isPrevious = direction === "previous";
  const Icon = isPrevious ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={isPrevious ? "Show previous projects" : "Show next projects"}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-10 place-items-center rounded-full border border-border bg-background text-foreground transition-[background-color,color,opacity,transform] duration-200",
        "hover:bg-foreground hover:text-background active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-background disabled:hover:text-foreground",
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
