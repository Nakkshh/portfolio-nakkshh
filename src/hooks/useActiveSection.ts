"use client";

import { usePathname } from "next/navigation";
import type { SectionId } from "@/data/portfolio";

/** Tracks active page route only; scrolling on Home keeps "home" active. */
export function useActiveSection(initial: SectionId = "home") {
  const pathname = usePathname();

  let activeId: SectionId = initial;
  if (pathname === "/projects") {
    activeId = "projects";
  } else if (pathname === "/systems") {
    activeId = "labs";
  } else if (pathname === "/experience") {
    activeId = "experience";
  } else {
    activeId = "home";
  }

  return [activeId] as const;
}
