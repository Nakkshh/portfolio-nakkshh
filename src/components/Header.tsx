"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ProfileMonogram } from "./Icons";
import styles from "./Header.module.css";

export function Header() {
  const [activeId] = useActiveSection("home");
  const { theme, toggleTheme, navigateToHref } = usePortfolioUI();
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.bar}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="Home"
            onClick={(e) => navigateToHref("/", e)}
          >
            <span className={styles.brandMark} aria-hidden="true">
              <ProfileMonogram size={24} />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{PROFILE.name}</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={styles.navLink}
                aria-current={activeId === item.id ? "page" : undefined}
                onClick={(e) => navigateToHref(item.href, e)}
              >
                <span className={styles.navDot} aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.themeBtn}
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              )}
            </button>
          </div>

          <div
            className={styles.scrollProgress}
            style={{ width: `${scrollPct.toFixed(1)}%` }}
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  );
}
