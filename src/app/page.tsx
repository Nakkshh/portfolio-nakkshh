import { CardGridSection } from "@/components/CardGridSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { PrimersSection } from "@/components/PrimersSection";
import { SkillsSection } from "@/components/SkillsSection";
import { LABS } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";

export default function HomePage() {
  return (
    <main className={`container ${ui.mainStack}`}>
      <Hero />

      <PrimersSection />

      <CardGridSection
        id="labs"
        index="02"
        eyebrow="// Systems & AI"
        title="Architecture & AI Builds"
        subtitle="GenAI pipelines, Kafka DLQ streaming, and hybrid vector retrieval."
        actionLabel="All Systems"
        actionHref="/systems"
        footerLabel="View all systems & filters"
        footerHref="/systems"
        items={LABS.slice(0, 3)}
      />

      <ExperienceSection />

      <SkillsSection />

      <ContactSection />
    </main>
  );
}
