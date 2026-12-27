"use client";

import Link from "next/link";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import ui from "@/styles/ui.module.css";
import { DockNavIcon, SocialIcon } from "./Icons";
import styles from "./Footer.module.css";

export function Footer() {
  const [activeId] = useActiveSection("home");
  const { navigateToHref } = usePortfolioUI();

  return (
    <footer className={`${styles.footer} container`}>
      <div className={styles.grid}>
        <div className={styles.card}>
          <div>&copy; 2026 {PROFILE.name}</div>
        </div>

        <div className={styles.dockWrap}>
          <nav className={styles.dockNav} aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={styles.dockLink}
                aria-current={activeId === item.id ? "page" : undefined}
                onClick={(e) => navigateToHref(item.href, e)}
              >
                <DockNavIcon id={item.id} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div
          className={`${styles.card} ${styles.socialCard}`}
          aria-label="Footer social links"
        >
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
              <SocialIcon platform={item.platform} size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
