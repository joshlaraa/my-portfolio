import type { FormEvent } from "react";
import { Link } from "react-router";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

import { EMAIL } from "@/data/portfolio";

const TOPICS = [
  "Job opportunity",
  "Freelance project",
  "Collaboration",
  "Other",
];

export function Contact() {
  const year = new Date().getFullYear();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const topic = String(formData.get("topic") || "Not specified");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="border-t border-border pt-8">
          <h2 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
            Let&apos;s work together.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell me a little about what you have in mind.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                <span>Name</span>
                <input
                  autoComplete="name"
                  className="h-12 rounded-lg border-0 bg-muted px-3 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                <span>Email</span>
                <input
                  autoComplete="email"
                  className="h-12 rounded-lg border-0 bg-muted px-3 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </label>
            </div>

            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="topic">Topic</label>
              <Select.Root name="topic">
                <Select.Trigger
                  className="flex h-12 w-full items-center justify-between rounded-lg bg-muted pr-6 pl-3 text-base font-normal text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none data-placeholder:text-muted-foreground"
                  id="topic"
                >
                  <Select.Value placeholder="Choose a topic" />
                  <Select.Icon>
                    <ChevronDown className="size-4 text-muted-foreground dark:text-white" />
                  </Select.Icon>
                </Select.Trigger>
                <Select.Portal>
                  <Select.Content
                    className="z-50 w-(--radix-select-trigger-width) rounded-lg bg-muted p-1 text-foreground shadow-lg"
                    position="popper"
                    sideOffset={8}
                  >
                    <Select.Viewport>
                      {TOPICS.map((topic) => (
                        <Select.Item
                          className="flex h-10 cursor-default items-center justify-between rounded-md px-3 outline-none select-none data-highlighted:bg-foreground/8"
                          key={topic}
                          value={topic}
                        >
                          <Select.ItemText>{topic}</Select.ItemText>
                          <Select.ItemIndicator>
                            <Check aria-hidden="true" className="size-4" />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
            </div>

            <label className="grid gap-2 text-sm font-medium">
              <span>Message</span>
              <textarea
                className="min-h-32 resize-y rounded-lg border-0 bg-muted px-3 py-3 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
                name="message"
                placeholder="What are you working on?"
                required
              />
            </label>

            <button
              className="h-12 w-full rounded-lg bg-primary px-4 font-medium text-primary-foreground transition-opacity hover:opacity-90"
              type="submit"
            >
              Send message
            </button>
          </form>

          <p className="mt-4 text-sm text-muted-foreground">
            Prefer email?{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </p>
        </div>

        <footer className="mt-16 border-t border-border pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
            <p>
              &copy; <time dateTime={String(year)}>{year}</time> Designed and
              built by Josh Lara
            </p>
            <nav aria-label="Legal" className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="rounded-md transition-colors duration-200 hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="rounded-md transition-colors duration-200 hover:text-foreground"
              >
                Terms
              </Link>
            </nav>
          </div>
        </footer>
      </div>
    </section>
  );
}
