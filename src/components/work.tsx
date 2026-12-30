import { ArrowUpRight } from "lucide-react";

import { PROJECTS, type Project } from "@/data/portfolio";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-[-0.06em] uppercase sm:text-4xl">
          Projects
        </h2>
        <span className="pb-1 text-xs font-medium text-muted-foreground">
          {String(PROJECTS.length).padStart(2, "0")} projects
        </span>
      </div>
      <div className="space-y-3">
        {PROJECTS.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectRow({
  project,
}: {
  project: Project;
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-1 items-center gap-4 rounded-2xl px-3 py-5 transition-colors duration-200 hover:bg-card-foreground/10 sm:grid-cols-[18rem_minmax(0,1fr)] sm:gap-6 sm:px-4 sm:py-6"
      aria-label={`${project.title} (opens in new tab)`}
    >
      <img
        src={project.image.src}
        width={project.image.width}
        height={project.image.height}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full rounded-2xl object-cover sm:aspect-3/2"
      />
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-base leading-tight font-bold tracking-tight sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground"
        />
      </div>
    </a>
  );
}
