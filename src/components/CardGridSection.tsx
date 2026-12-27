"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { updateCardSpotlight, usePortfolioUI } from "@/context/PortfolioUIContext";
import type { GridCardItem, SectionId } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { ArrowRightIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import styles from "./CardGridSection.module.css";

interface CardGridSectionProps {
  id: SectionId;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  actionHref?: string;
  footerLabel: string;
  footerHref?: string;
  items: GridCardItem[];
  showComingSoonSlot?: boolean;
  enableFilter?: boolean;
}

export function CardGridSection({
  id,
  index,
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
  footerLabel,
  footerHref,
  items,
  showComingSoonSlot = false,
  enableFilter = false,
}: CardGridSectionProps) {
  const { openInspector } = usePortfolioUI();
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const titleId = `${id}-title`;
  const href = `#${id}`;
  const resolvedActionHref = actionHref ?? href;
  const resolvedFooterHref = footerHref ?? href;

  const filterTags = useMemo(() => {
    if (!enableFilter) return [];
    const counts = new Map<string, number>();
    items.forEach((item) => {
      item.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      });
    });
    return [
      { label: "All", count: items.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [enableFilter, items]);

  const visibleItems = useMemo(() => {
    if (!enableFilter || selectedTag === "All") return items;
    return items.filter((item) => item.tags.includes(selectedTag));
  }, [enableFilter, items, selectedTag]);

  return (
    <section
      id={id}
      className={`${ui.panel} ${ui.sectionAnchor}`}
      aria-labelledby={titleId}
    >
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        titleId={titleId}
        title={title}
        subtitle={subtitle}
        actionLabel={actionLabel}
        actionHref={resolvedActionHref}
      />

      {enableFilter && filterTags.length > 0 ? (
        <div className={styles.filterBar} role="tablist" aria-label="Filter experiments">
          {filterTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              role="tab"
              aria-selected={selectedTag === tag.label}
              className={`${styles.filterPill} ${
                selectedTag === tag.label ? styles.filterPillActive : ""
              }`}
              onClick={() => setSelectedTag(tag.label)}
            >
              <span>{tag.label}</span>
              <span className={styles.filterCount}>
                {String(tag.count).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className={ui.panelBody}>
        <ul className={styles.grid}>
          {visibleItems.map((item) => (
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

                <div className={styles.body}>
                  <div className={styles.head}>
                    <h3 className={styles.title}>{item.title}</h3>
                    <span
                      className={`${ui.arrowCircle} ${styles.arrowTarget}`}
                      aria-hidden="true"
                    >
                      <ArrowRightIcon size={13} />
                    </span>
                  </div>

                  {item.tags.length ? (
                    <div className={styles.tagRow}>
                      {item.tags.map((tag) => (
                        <span key={tag} className={styles.tagPill}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </button>
            </li>
          ))}

          {showComingSoonSlot && selectedTag === "All" ? (
            <li className={styles.comingSoon}>
              <div>
                <span className="label">// Next slot</span>
                <p className={styles.comingSoonText}>More experiments in progress</p>
              </div>
            </li>
          ) : null}
        </ul>

        <div className={ui.sectionFooter}>
          {resolvedFooterHref.startsWith("http") ? (
            <a
              href={resolvedFooterHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ui.btnPill} ${ui.btnPillPrimary}`}
            >
              <span className={ui.btnPillOrb} aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
              <span>{footerLabel}</span>
            </a>
          ) : (
            <Link href={resolvedFooterHref} className={`${ui.btnPill} ${ui.btnPillPrimary}`}>
              <span className={ui.btnPillOrb} aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
              <span>{footerLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
