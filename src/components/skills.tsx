import type { IconType } from "react-icons";
import { Database } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiCss,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiHtml5,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

type Tool = {
  name: string;
  icon: IconType;
  color: string;
  url: string;
};

const TOOLS: Tool[] = [
  {
    name: "Python",
    icon: SiPython,
    color: "#3776ab",
    url: "https://www.python.org/",
  },
  {
    name: "C++",
    icon: SiCplusplus,
    color: "#00599c",
    url: "https://isocpp.org/",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178c6",
    url: "https://www.typescriptlang.org/",
  },
  {
    name: "SQL",
    icon: Database,
    color: "#6e6e73",
    url: "https://www.postgresql.org/docs/current/sql.html",
  },
  {
    name: "HTML",
    icon: SiHtml5,
    color: "#e34f26",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    name: "CSS",
    icon: SiCss,
    color: "#1572b6",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  { name: "React", icon: SiReact, color: "#61dafb", url: "https://react.dev/" },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#000000",
    url: "https://nextjs.org/",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#5fa04e",
    url: "https://nodejs.org/",
  },
  {
    name: "AWS",
    icon: FaAws,
    color: "#ff9900",
    url: "https://aws.amazon.com/",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#2496ed",
    url: "https://www.docker.com/",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#f05032",
    url: "https://git-scm.com/",
  },
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-8 border-b border-border pb-4">
        <h2 className="text-3xl font-bold tracking-[-0.06em] uppercase sm:text-4xl">
          Tools
        </h2>
      </div>
      <ul
        className="grid grid-cols-3 gap-1 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Tools and technologies"
      >
        {TOOLS.map(({ name, icon: Icon, color, url }) => (
          <li key={name}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} official site (opens in new tab)`}
              className="flex flex-col items-center gap-2 rounded-xl p-2.5 text-center transition-colors duration-200 hover:bg-card-foreground/10 sm:flex-row sm:gap-3 sm:text-left"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-white">
                <Icon
                  aria-hidden="true"
                  className="size-8"
                  style={{ color }}
                />
              </span>
              <span className="font-medium">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
