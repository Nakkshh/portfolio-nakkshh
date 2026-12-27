"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ALL_INSPECTABLE_WORKS, type InspectableWork } from "@/data/portfolio";

interface PortfolioUIContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  isPaletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  isResumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
  inspectedWork: InspectableWork | null;
  openInspector: (workId: string) => void;
  closeInspector: () => void;
  navigateToHref: (href: string, event?: React.MouseEvent) => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);
const THEME_STORAGE_KEY = "portfolio-theme";

function applyHueVars(hue: number, theme: "light" | "dark") {
  const root = document.documentElement.style;
  const h = ((hue % 360) + 360) % 360;
  const h2 = (h + 18) % 360;
  if (theme === "dark") {
    root.setProperty("--color-accent", `hsl(${h.toFixed(1)}, 90%, 60%)`);
    root.setProperty("--color-accent-secondary", `hsl(${h2.toFixed(1)}, 92%, 70%)`);
    root.setProperty("--color-accent-glow", `hsla(${h.toFixed(1)}, 90%, 58%, 0.38)`);
    root.setProperty("--color-accent-soft", `hsla(${h.toFixed(1)}, 90%, 58%, 0.15)`);
  } else {
    root.setProperty("--color-accent", `hsl(${h.toFixed(1)}, 86%, 48%)`);
    root.setProperty("--color-accent-secondary", `hsl(${h2.toFixed(1)}, 90%, 58%)`);
    root.setProperty("--color-accent-glow", `hsla(${h.toFixed(1)}, 88%, 52%, 0.36)`);
    root.setProperty("--color-accent-soft", `hsla(${h.toFixed(1)}, 88%, 50%, 0.12)`);
  }
}

export function PortfolioUIProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const pendingSectionRef = useRef<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const hueRef = useRef<number>(24);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [inspectedWork, setInspectedWork] = useState<InspectableWork | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const initialTheme: "light" | "dark" =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
    applyHueVars(hueRef.current, initialTheme);
  }, []);

  // Continuous, truly seamless hue drift (~5 deg/sec, zero React re-renders)
  useEffect(() => {
    applyHueVars(hueRef.current, theme);
    let lastTime = performance.now();

    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      hueRef.current = (hueRef.current - dt * 5 + 360) % 360;
      applyHueVars(hueRef.current, theme);
    }, 40);

    return () => window.clearInterval(timer);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const openPalette = useCallback(() => setIsPaletteOpen(true), []);
  const closePalette = useCallback(() => setIsPaletteOpen(false), []);

  const openResume = useCallback(() => {
    setIsResumeOpen(true);
    setIsPaletteOpen(false);
    setInspectedWork(null);
  }, []);
  const closeResume = useCallback(() => setIsResumeOpen(false), []);

  const openInspector = useCallback((workId: string) => {
    const match = ALL_INSPECTABLE_WORKS.find((item) => item.id === workId) ?? null;
    setInspectedWork(match);
    setIsPaletteOpen(false);
  }, []);

  const closeInspector = useCallback(() => setInspectedWork(null), []);

  const navigateToHref = useCallback(
    (href: string, event?: React.MouseEvent) => {
      if (href === "/") {
        if (pathname === "/") {
          event?.preventDefault();
          window.history.replaceState(null, "", "/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      if (!href.startsWith("/#")) return;
      const sectionId = href.slice(2);
      if (!sectionId) return;

      event?.preventDefault();
      if (pathname === "/") {
        window.history.replaceState(null, "", `/#${sectionId}`);
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        pendingSectionRef.current = sectionId;
        router.push(`/#${sectionId}`, { scroll: false });
      }
    },
    [pathname, router]
  );

  // Scroll to target Home section after navigating back from a sub-route
  useEffect(() => {
    if (pathname !== "/") return;
    const hashTarget = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    const targetId = pendingSectionRef.current || hashTarget;
    if (!targetId) return;

    pendingSectionRef.current = null;
    let cancelled = false;
    let timerId = 0;

    function tryScroll(attempt: number) {
      if (cancelled) return;
      const el = document.getElementById(targetId);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }
      if (attempt < 20) {
        timerId = window.setTimeout(() => tryScroll(attempt + 1), 50);
      }
    }

    tryScroll(0);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsPaletteOpen(false);
        setIsResumeOpen(false);
        setInspectedWork(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isAnyModalOpen = isPaletteOpen || isResumeOpen || inspectedWork !== null;
  useEffect(() => {
    if (!isAnyModalOpen) return;
    const scrollY = window.scrollY;
    const htmlStyle = document.documentElement.style;
    const bodyStyle = document.body.style;
    const prevHtmlOverflow = htmlStyle.overflow;
    const prevBodyOverflow = bodyStyle.overflow;
    const prevBodyPosition = bodyStyle.position;
    const prevBodyTop = bodyStyle.top;
    const prevBodyLeft = bodyStyle.left;
    const prevBodyRight = bodyStyle.right;
    const prevBodyWidth = bodyStyle.width;

    htmlStyle.overflow = "hidden";
    bodyStyle.overflow = "hidden";
    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = "0";
    bodyStyle.right = "0";
    bodyStyle.width = "100%";

    return () => {
      htmlStyle.overflow = prevHtmlOverflow;
      bodyStyle.overflow = prevBodyOverflow;
      bodyStyle.position = prevBodyPosition;
      bodyStyle.top = prevBodyTop;
      bodyStyle.left = prevBodyLeft;
      bodyStyle.right = prevBodyRight;
      bodyStyle.width = prevBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [isAnyModalOpen]);

  return (
    <PortfolioUIContext.Provider
      value={{
        theme,
        toggleTheme,
        isPaletteOpen,
        openPalette,
        closePalette,
        isResumeOpen,
        openResume,
        closeResume,
        inspectedWork,
        openInspector,
        closeInspector,
        navigateToHref,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI() {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error("usePortfolioUI must be used inside PortfolioUIProvider");
  }
  return ctx;
}

/** Updates --mx and --my CSS variables for subtle card spotlight hover glow. */
export function updateCardSpotlight(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
