"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { ALL_INSPECTABLE_WORKS, NAV_ITEMS, PROFILE } from "@/data/portfolio";
import styles from "./CommandPalette.module.css";

interface PaletteEntry {
  key: string;
  title: string;
  subtitle: string;
  kind: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    isPaletteOpen,
    closePalette,
    toggleTheme,
    theme,
    openResume,
    openInspector,
    navigateToHref,
  } = usePortfolioUI();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isPaletteOpen) {
      setQuery("");
      setCursor(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isPaletteOpen]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const actions: PaletteEntry[] = [
      {
        key: "action-theme",
        title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Toggle glassmorphism color palette",
        kind: "Action",
        keywords: "theme dark light mode appearance",
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        key: "action-resume",
        title: "Open Resume PDF",
        subtitle: "Nakshatra Jain — In-page PDF viewer",
        kind: "Resume",
        keywords: "resume pdf cv download",
        run: () => openResume(),
      },
      {
        key: "action-email",
        title: `Copy Email (${PROFILE.email})`,
        subtitle: "Copy direct contact address to clipboard",
        kind: "Contact",
        keywords: "email copy contact mail",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          closePalette();
        },
      },
    ];

    const sections: PaletteEntry[] = NAV_ITEMS.map((nav) => ({
      key: `nav-${nav.id}`,
      title: `Go to ${nav.label}`,
      subtitle: `Navigate to ${nav.href}`,
      kind: "Page",
      keywords: `section page ${nav.label} ${nav.id}`,
      run: () => {
        closePalette();
        if (nav.href.startsWith("/#") || nav.href === "/") {
          navigateToHref(nav.href);
        } else {
          router.push(nav.href);
        }
      },
    }));

    const works: PaletteEntry[] = ALL_INSPECTABLE_WORKS.map((work) => ({
      key: `work-${work.id}`,
      title: work.title,
      subtitle: work.subtitle,
      kind: work.section,
      keywords: `${work.title} ${work.section} ${work.tags.join(" ")} ${work.description}`,
      run: () => openInspector(work.id),
    }));

    return [...works, ...sections, ...actions];
  }, [closePalette, navigateToHref, openInspector, openResume, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries.filter((entry) =>
      `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase().includes(q)
    );
  }, [entries, query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  if (!isPaletteOpen) return null;

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[cursor]?.run();
    }
  }

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div className={styles.dialog}>
        <div className={styles.searchRow}>
          <svg
            className={styles.searchIcon}
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Search projects, primers, posts, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
          />
          <button type="button" className={styles.escBadge} onClick={closePalette}>
            ESC
          </button>
        </div>

        <div className={styles.list} role="listbox">
          {filtered.length ? (
            filtered.map((entry, idx) => (
              <button
                key={entry.key}
                type="button"
                role="option"
                aria-selected={idx === cursor}
                className={`${styles.item} ${idx === cursor ? styles.itemActive : ""}`}
                onMouseEnter={() => setCursor(idx)}
                onClick={entry.run}
              >
                <div className={styles.itemLeft}>
                  <span className={styles.itemTitle}>{entry.title}</span>
                  <span className={styles.itemSub}>{entry.subtitle}</span>
                </div>
                <span className={styles.kindPill}>{entry.kind}</span>
              </button>
            ))
          ) : (
            <div className={styles.empty}>No matching projects or commands.</div>
          )}
        </div>

        <div className={styles.footerHint}>
          <span>&uarr;&darr; Navigate &middot; &crarr; Open</span>
          <span>&#8984;K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
