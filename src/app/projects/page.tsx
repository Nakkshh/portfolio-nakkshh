import type { Metadata } from "next";
import { PrimersSection } from "@/components/PrimersSection";
import ui from "@/styles/ui.module.css";

export const metadata: Metadata = {
  title: "Projects — Nakshatra Jain",
  description:
    "Full-stack, AI, and backend systems built by Nakshatra Jain: Revivio, VaultAI, Nexora, and NexGate.",
};

export default function ProjectsPage() {
  return (
    <main className={`container ${ui.mainStack}`}>
      <PrimersSection isStandalonePage />
    </main>
  );
}
