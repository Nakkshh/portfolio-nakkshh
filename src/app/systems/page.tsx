import type { Metadata } from "next";
import { CardGridSection } from "@/components/CardGridSection";
import { LABS, PROFILE } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";

export const metadata: Metadata = {
  title: "Systems & AI Builds — Nakshatra Jain",
  description:
    "Architecture deep-dives, DARZI AI Resume Tailor, Fetcch/Sozu APIs, NexGate Kafka DLQ, Revivio Workbench, and VaultAI RRF search by Nakshatra Jain.",
};

export default function SystemsPage() {
  return (
    <main className={`container ${ui.mainStack}`}>
      <CardGridSection
        id="labs"
        index="02"
        eyebrow="// Systems & GenAI Deep-Dives"
        title="All Systems & AI Builds"
        subtitle="Filter by Backend, GenAI, Cloud, or Full-Stack and click any card for an interactive sandbox preview."
        actionLabel="GitHub Repos"
        actionHref={PROFILE.githubUrl}
        footerLabel="Browse all 33 repos on GitHub"
        footerHref={PROFILE.githubUrl}
        items={LABS}
        enableFilter
      />
    </main>
  );
}
