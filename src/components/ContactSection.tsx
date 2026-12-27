"use client";

import { useState } from "react";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { PROFILE } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { SocialIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const { openResume } = usePortfolioUI();
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="contact"
      className={`${ui.panel} ${ui.sectionAnchor}`}
      aria-labelledby="contact-title"
    >
      <SectionHeader
        index="05"
        eyebrow="// Contact"
        titleId="contact-title"
        title="Let’s connect"
        subtitle="Open to Backend, Cloud, and AI Engineering internships & ’27 roles."
      />

      <div className={styles.actions}>
        <button
          type="button"
          className={`${ui.btnPill} ${ui.btnPillPrimary}`}
          onClick={copyEmail}
        >
          <span className={ui.btnPillOrb} aria-hidden="true">
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="m5 13 4 4L19 7" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </span>
          <span>{copied ? "Copied!" : `Copy ${PROFILE.email}`}</span>
        </button>

        <button
          type="button"
          className={`${ui.btnPill} ${ui.btnPillPrimary}`}
          onClick={openResume}
        >
          <span className={ui.btnPillOrb} aria-hidden="true">
            <SocialIcon platform="resume" size={15} />
          </span>
          <span>Resume PDF</span>
        </button>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ui.btnPill} ${ui.btnPillPrimary}`}
        >
          <span className={ui.btnPillOrb} aria-hidden="true">
            <SocialIcon platform="linkedin" size={15} />
          </span>
          <span>LinkedIn &#8599;</span>
        </a>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ui.btnPill} ${ui.btnPillPrimary}`}
        >
          <span className={ui.btnPillOrb} aria-hidden="true">
            <SocialIcon platform="github" size={15} />
          </span>
          <span>GitHub &middot; {PROFILE.handle} &#8599;</span>
        </a>
      </div>
    </section>
  );
}
