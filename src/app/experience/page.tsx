import type { Metadata } from "next";
import { ExperienceSection } from "@/components/ExperienceSection";
import ui from "@/styles/ui.module.css";

export const metadata: Metadata = {
  title: "Experience & Credentials — Nakshatra Jain",
  description:
    "Software Engineering Internship at Fetcch, B.Tech CSE at VIT Bhopal (8.73 CGPA), AWS & OCI certifications, DARZI open source, and Google Summer of CodeFest ’25.",
};

export default function ExperiencePage() {
  return (
    <main className={`container ${ui.mainStack}`}>
      <ExperienceSection isStandalonePage />
    </main>
  );
}
