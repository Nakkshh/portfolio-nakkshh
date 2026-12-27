"use client";

import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { PROFILE } from "@/data/portfolio";
import styles from "./ResumeModal.module.css";

export function ResumeModal() {
  const { isResumeOpen, closeResume } = usePortfolioUI();

  if (!isResumeOpen) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeResume();
      }}
    >
      <div className={styles.modal}>
        <div className={styles.topBar}>
          <div className={styles.titleGroup}>
            <span className="dotAccent" aria-hidden="true" />
            <h2 id="resume-modal-title" className={styles.title}>
              {PROFILE.name} &mdash; Resume
            </h2>
          </div>

          <div className={styles.controls}>
            <a
              href={PROFILE.resumeUrl}
              download="Nakshatra_Jain_Resume.pdf"
              className={styles.downloadBtn}
            >
              Download PDF
            </a>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeResume}
              aria-label="Close resume viewer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.frameWrap}>
          <iframe
            src={`${PROFILE.resumeUrl}?v=20261212#view=FitH`}
            title={`${PROFILE.name} Resume PDF`}
            className={styles.frame}
          />
        </div>
      </div>
    </div>
  );
}
