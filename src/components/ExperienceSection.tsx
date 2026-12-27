"use client";

import Link from "next/link";
import { updateCardSpotlight, usePortfolioUI } from "@/context/PortfolioUIContext";
import { CERTIFICATIONS, EXPERIENCE_PRIMARY } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { ArrowRightIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import styles from "./ExperienceSection.module.css";

interface ExperienceSectionProps {
  isStandalonePage?: boolean;
}

export function ExperienceSection({ isStandalonePage = false }: ExperienceSectionProps) {
  const { openResume } = usePortfolioUI();

  return (
    <section
      id="experience"
      className={`${ui.panel} ${ui.sectionAnchor}`}
      aria-labelledby="experience-title"
    >
      <SectionHeader
        index="03"
        eyebrow="// Internship, Education & Certs"
        titleId="experience-title"
        title="Experience & Credentials"
        subtitle={
          isStandalonePage
            ? "Internship at Fetcch, VIT Bhopal (8.73 CGPA), AWS & OCI certifications, DARZI open source, and Google Summer of CodeFest ’25."
            : "Software Engineering Intern at Fetcch and B.Tech CSE at VIT Bhopal."
        }
        actionLabel={isStandalonePage ? "Resume PDF" : "All Credentials"}
        actionHref={isStandalonePage ? undefined : "/experience"}
        onActionClick={isStandalonePage ? openResume : undefined}
      />

      <div className={styles.primaryGrid}>
        {EXPERIENCE_PRIMARY.map((item) => (
          <article
            key={item.id}
            className={`${styles.primaryCard} ${ui.spotlightCard}`}
            onMouseMove={updateCardSpotlight}
          >
            <div className={styles.cardTop}>
              <div className={styles.kindBadge}>
                <span className="dotAccent" aria-hidden="true" />
                <span className="label">
                  {item.kind} &middot; {item.period}
                </span>
              </div>
              <span className={styles.metricPill}>{item.badge}</span>
            </div>

            <div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.org}>{item.org}</p>
            </div>

            <p className={styles.summary}>{item.summary}</p>

            {isStandalonePage && item.highlights.length ? (
              <ul className={styles.bullets}>
                {item.highlights.map((point) => (
                  <li key={point} className={styles.bullet}>
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>

      {isStandalonePage ? (
        <div className={styles.highlightGrid}>
          {CERTIFICATIONS.map((cert) => (
            <a
              key={cert.id}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.highlightCard} ${ui.spotlightCard}`}
              onMouseMove={updateCardSpotlight}
            >
              <div className={styles.cardTop}>
                <span className="label">{cert.period}</span>
                <span className={styles.metricPill}>{cert.badge} &#8599;</span>
              </div>
              <h3 className={styles.highlightTitle}>{cert.title}</h3>
              <p className={styles.org}>{cert.org}</p>
              <p className={styles.highlightSummary}>{cert.summary}</p>
            </a>
          ))}
        </div>
      ) : (
        <div className={ui.sectionFooter}>
          <Link href="/experience" className={`${ui.btnPill} ${ui.btnPillPrimary}`}>
            <span className={ui.btnPillOrb} aria-hidden="true">
              <ArrowRightIcon size={16} />
            </span>
            <span>View certifications &amp; full details</span>
          </Link>
        </div>
      )}
    </section>
  );
}
