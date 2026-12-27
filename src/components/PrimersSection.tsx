"use client";

import Link from "next/link";
import { updateCardSpotlight, usePortfolioUI } from "@/context/PortfolioUIContext";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { ArrowRightIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import styles from "./PrimersSection.module.css";

interface PrimersSectionProps {
  isStandalonePage?: boolean;
}

export function PrimersSection({ isStandalonePage = false }: PrimersSectionProps) {
  const { openInspector } = usePortfolioUI();
  const visibleProjects = isStandalonePage ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section
      id="projects"
      className={`${ui.panel} ${ui.sectionAnchor}`}
      aria-labelledby="projects-title"
    >
      <SectionHeader
        index="01"
        eyebrow="// Featured Systems"
        titleId="projects-title"
        title={isStandalonePage ? "All Projects" : "Projects"}
        subtitle={
          isStandalonePage
            ? "Full-stack platforms, semantic search engines, and API gateways — click any build to inspect live sandboxes and links."
            : "Selected flagship builds — click any card for architecture details, metrics, and live links."
        }
        actionLabel={isStandalonePage ? "GitHub Repos" : "All Projects"}
        actionHref={isStandalonePage ? PROFILE.githubUrl : "/projects"}
      />

      <div className={ui.panelBody}>
        <ul className={styles.list}>
          {visibleProjects.map((item) => {
            const displayedTags = isStandalonePage ? item.tags : item.tags.slice(0, 3);

            return (
              <li
                key={item.id}
                className={`${styles.card} ${ui.spotlightCard}`}
                onMouseMove={updateCardSpotlight}
              >
                <button
                  type="button"
                  className={`${styles.link} ${ui.cardButtonReset}`}
                  onClick={() => openInspector(item.id)}
                >
                  <div className={styles.media}>
                    <img
                      src={item.image}
                      alt={`${item.title} preview`}
                      className={styles.thumbImg}
                    />
                  </div>

                  <div className={styles.content}>
                    <div>
                      <div className={styles.meta}>
                        <span className="dotAccent" aria-hidden="true" />
                        <span className="label">
                          {isStandalonePage
                            ? `${item.category} · ${item.status} · ${item.period}`
                            : item.category}
                        </span>
                      </div>
                      <h3 className={styles.title}>{item.title}</h3>
                      <p className={styles.desc}>
                        {isStandalonePage ? item.description : item.shortSummary}
                      </p>

                      {isStandalonePage ? (
                        <ul className={styles.bullets}>
                          {item.bullets.map((b) => (
                            <li key={b} className={styles.bullet}>
                              {b}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className={styles.tags}>
                        {displayedTags.map((tag) => (
                          <span key={tag} className={styles.tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={ui.cardActionRow}>
                      <span className={ui.cardCtaText}>
                        {isStandalonePage
                          ? `Inspect architecture · ${item.metrics} ↗`
                          : "Inspect details ↗"}
                      </span>
                      <span
                        className={`${ui.arrowCircle} ${styles.arrowTarget}`}
                        aria-hidden="true"
                      >
                        <ArrowRightIcon size={14} />
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={ui.sectionFooter}>
          {isStandalonePage ? (
            <Link href="/systems" className={`${ui.btnPill} ${ui.btnPillPrimary}`}>
              <span className={ui.btnPillOrb} aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
              <span>Explore Systems &amp; AI Builds</span>
            </Link>
          ) : (
            <Link href="/projects" className={`${ui.btnPill} ${ui.btnPillPrimary}`}>
              <span className={ui.btnPillOrb} aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
              <span>View all projects</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
