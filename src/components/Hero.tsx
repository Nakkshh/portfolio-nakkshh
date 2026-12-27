"use client";

import Link from "next/link";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import ui from "@/styles/ui.module.css";
import { Hero3DVisual } from "./Hero3DVisual";
import { ArrowRightIcon, SocialIcon } from "./Icons";
import styles from "./Hero.module.css";

export function Hero() {
  const { openResume } = usePortfolioUI();

  return (
    <section
      id="home"
      className={`${styles.hero} ${ui.sectionAnchor}`}
      aria-labelledby="hero-title"
    >
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className="dotAccent" aria-hidden="true" />
          <span className="label">{PROFILE.eyebrow}</span>
        </div>

        <h1 id="hero-title" className={styles.title}>
          Hi! I’m {PROFILE.name}
        </h1>

        <p className={styles.tagline}>{PROFILE.tagline}</p>

        <div className={styles.ctas}>
          <Link href="/projects" className={`${ui.btnPill} ${ui.btnPillPrimary}`}>
            <span className={ui.btnPillOrb} aria-hidden="true">
              <ArrowRightIcon size={16} />
            </span>
            <span>Explore Projects</span>
          </Link>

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
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.socialRow} aria-label="Social links">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.platform}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={ui.iconCircle}
                aria-label={item.label}
                title={item.label}
              >
                <SocialIcon platform={item.platform} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <Hero3DVisual />
    </section>
  );
}
