import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation";
import { Work } from "@/components/work";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { ProfileCard } from "@/components/profile-card";
import { Skills } from "@/components/skills";
import { RecordCrate } from "@/components/record-crate";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function Home() {
  useDocumentTitle();

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation />
      <div className="mx-auto max-w-205 px-4 pt-24 pb-10 sm:px-6 lg:grid lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)] lg:gap-9 lg:px-8 lg:pt-44 xl:max-w-270 2xl:max-w-300">
        <ProfileCard />
        <div className="min-w-0">
          <Hero />
          <Work />
          <About />
          <Skills />
          <RecordCrate />
          <Contact />
        </div>
      </div>
    </main>
  );
}
