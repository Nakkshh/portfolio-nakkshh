"use client";

import { usePortfolioUI } from "@/context/PortfolioUIContext";
import styles from "./WorkInspectorModal.module.css";

export function WorkInspectorModal() {
  const { inspectedWork, closeInspector } = usePortfolioUI();

  if (!inspectedWork) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInspector();
      }}
    >
      <div className={styles.modal}>
        <div className={styles.topBar}>
          <div>
            <div className={styles.eyebrow}>
              <span className="dotAccent" aria-hidden="true" />
              <span className="label">
                {inspectedWork.section} &middot; {inspectedWork.subtitle}
              </span>
            </div>
            <h2 id="inspector-title" className={styles.title}>
              {inspectedWork.title}
            </h2>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeInspector}
            aria-label="Close preview"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.sandboxWrap}>
          <img
            src={inspectedWork.image}
            alt={`${inspectedWork.title} showcase preview`}
            className={styles.previewImg}
          />
        </div>

        <p className={styles.desc}>{inspectedWork.description}</p>

        {inspectedWork.bullets.length ? (
          <ul className={styles.bullets}>
            {inspectedWork.bullets.map((b) => (
              <li key={b} className={styles.bullet}>
                {b}
              </li>
            ))}
          </ul>
        ) : null}

        <div className={styles.metaFooter}>
          <div className={styles.tags}>
            {inspectedWork.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className={styles.actionLinks}>
            {inspectedWork.liveUrl ? (
              <a
                href={inspectedWork.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.extLink}
              >
                Live Demo &#8599;
              </a>
            ) : null}
            {inspectedWork.repoUrl ? (
              <a
                href={inspectedWork.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.extLink}
              >
                GitHub Repo &#8599;
              </a>
            ) : null}
            <span className={styles.stats}>
              {inspectedWork.year} &middot; {inspectedWork.metrics}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
