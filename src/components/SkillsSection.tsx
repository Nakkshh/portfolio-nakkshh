"use client";

import { updateCardSpotlight } from "@/context/PortfolioUIContext";
import { CAPABILITIES } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { SectionHeader } from "./SectionHeader";
import styles from "./SkillsSection.module.css";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className={`${ui.panel} ${ui.sectionAnchor}`}
      aria-labelledby="skills-title"
    >
      <SectionHeader
        eyebrow="// Technical Stack"
        titleId="skills-title"
        title="Technical Skills"
        subtitle="AI retrieval, Spring Boot microservices, streaming pipelines, and cloud infrastructure."
      />

      <div className={styles.grid}>
        {CAPABILITIES.map((cap) => (
          <article
            key={cap.id}
            className={`${styles.card} ${ui.spotlightCard}`}
            onMouseMove={updateCardSpotlight}
          >
            <div className={styles.cardTop}>
              <div className={styles.kindBadge}>
                <span className="dotAccent" aria-hidden="true" />
                <span className="label">// Stack</span>
              </div>
            </div>

            <h3 className={styles.title}>{cap.label}</h3>
            <p className={styles.detail}>{cap.detail}</p>

            <div className={styles.stack}>
              {cap.stack.map((tech) => (
                <span key={tech} className={styles.stackTag}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
