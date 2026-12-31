import {
  FiCode,
  FiBriefcase,
  FiDisc,
  FiFolder,
  FiHome,
  FiMail,
} from "react-icons/fi";

import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "hero", icon: FiHome, label: "Home" },
  { id: "work", icon: FiFolder, label: "Projects" },
  { id: "experience", icon: FiBriefcase, label: "Experience" },
  { id: "skills", icon: FiCode, label: "Skills" },
  { id: "music", icon: FiDisc, label: "Rotation" },
  { id: "contact", icon: FiMail, label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const dockIconClass = "flex size-10 shrink-0 items-center justify-center sm:size-11";

const itemClass =
  "relative flex size-full items-center justify-center rounded-2xl text-foreground/85 transition-colors duration-200 hover:bg-card-foreground/10 hover:text-foreground";

export function Navigation() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <nav
      aria-label="Primary"
      className="fixed top-3 left-1/2 z-50 flex -translate-x-1/2 justify-center lg:top-1/2 lg:right-4 lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
    >
      <TooltipProvider>
        <div className="flex h-14 w-max items-center justify-center rounded-2xl border border-border/60 bg-card/85 px-2 py-1.5 shadow-sm backdrop-blur-xl sm:gap-x-1 lg:h-max lg:w-14 lg:flex-col lg:gap-x-0 lg:gap-y-1.5 lg:px-1.5 lg:py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <div key={item.id} className={dockIconClass}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={`#${item.id}`}
                      aria-label={item.label}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(itemClass, isActive && "text-foreground")}
                    >
                      <item.icon aria-hidden="true" className="h-5 w-5" />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition-[opacity,scale] duration-300",
                          isActive
                            ? "scale-100 opacity-100"
                            : "scale-0 opacity-0",
                        )}
                      />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="lg:hidden">
                    {item.label}
                  </TooltipContent>
                  <TooltipContent side="left" className="hidden lg:block">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              </div>
            );
          })}

          <Separator orientation="vertical" className="mx-1 h-8 lg:hidden" />
          <Separator
            orientation="horizontal"
            className="my-1 hidden w-8 lg:block"
          />

          <div className={dockIconClass}>
            <Tooltip>
              <TooltipTrigger asChild>
                <AnimatedThemeToggler className={itemClass} />
              </TooltipTrigger>
              <TooltipContent side="bottom" className="lg:hidden">
                Toggle theme
              </TooltipContent>
              <TooltipContent side="left" className="hidden lg:block">
                Toggle theme
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>
    </nav>
  );
}
