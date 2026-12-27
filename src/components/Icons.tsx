import { useId } from "react";
import type {
  GridCardItem,
  ProjectItem,
  SectionId,
  SocialPlatform,
} from "@/data/portfolio";

export function ProfileMonogram({ size = 24 }: { size?: number }) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="14%" y1="12%" x2="86%" y2="88%">
          <stop offset="0%" style={{ stopColor: "var(--color-accent)" }} />
          <stop offset="52%" style={{ stopColor: "var(--color-accent-secondary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-accent)" }} />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradId})`}>
        {/* Main sweeping N diagonal stroke */}
        <path d="M15 23C23 16.5 31 15.5 37.5 18C41.5 19.5 44.5 23 47.5 27L72 60V84L36 37C30 29.5 23 24 15 23Z" />
        {/* Top-right concave flare */}
        <path d="M60 16.5H84C77.5 17.5 73.5 23 72 35C70.5 23 66.5 17.5 60 16.5Z" />
        {/* Bottom-left concave flare */}
        <path d="M17 84H43C36 82.8 31.8 75 30 61C28.2 75 24 82.8 17 84Z" />
      </g>
    </svg>
  );
}

export function ArrowRightIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function SocialIcon({
  platform,
  size = 15,
}: {
  platform: SocialPlatform;
  size?: number;
}) {
  switch (platform) {
    case "github":
      return (
        <svg width={size + 1} height={size + 1} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM5 10h3v9H5v-9Zm5.5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.7V19h-3v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V19h-3v-9Z" />
        </svg>
      );
    case "mail":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "resume":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M6 3h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          <path d="M14 3v5h5M9 13h6m-6 4h6" />
        </svg>
      );
  }
}

export type TechBrand =
  | "spring"
  | "kafka"
  | "redis"
  | "postgres"
  | "docker"
  | "aws"
  | "react";

export function TechBrandIcon({
  brand,
  size = 14,
}: {
  brand: TechBrand;
  size?: number;
}) {
  switch (brand) {
    case "spring":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z" />
        </svg>
      );
    case "kafka":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a2.5 2.5 0 0 0-2.45 2h-1.1a2.5 2.5 0 1 0 0 1h1.1c.15.72.64 1.32 1.3 1.64v3.08a3.48 3.48 0 0 0-1.7.72L6.9 8.7a2.5 2.5 0 1 0-.7.95l2.22 1.72a3.5 3.5 0 0 0 0 1.26L6.2 14.35a2.5 2.5 0 1 0 .7.95l2.25-1.74c.5.39 1.09.64 1.7.72v3.08A2.5 2.5 0 1 0 13.15 17v-2.72c.61-.08 1.2-.33 1.7-.72l2.25 1.74a2.5 2.5 0 1 0 .7-.95l-2.22-1.72a3.5 3.5 0 0 0 0-1.26l2.22-1.72a2.5 2.5 0 1 0-.7-.95l-2.25 1.74a3.48 3.48 0 0 0-1.7-.72V6.64A2.5 2.5 0 0 0 12 2Zm0 8.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z" />
        </svg>
      );
    case "redis":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M0 3.87v3.294l12 3.706 12-3.706V3.87L12 0zM0 9.471v3.294l12 3.706 12-3.706V9.471L12 13.176zm0 5.612v3.294L12 22l12-3.723v-3.294L12 18.794z" />
        </svg>
      );
    case "postgres":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.96 1.5c-4.436 0-8.214 2.898-9.526 6.942-.258.8-.403 1.65-.403 2.532 0 4.97 3.93 9.022 8.878 9.222 1.36.054 2.65-.218 3.82-.746l-.503 1.925c-.173.662.088 1.37.658 1.77l2.87 2.012c.57.4 1.328.41 1.91.024.583-.385.834-1.106.608-1.763l-1.37-4.004c2.14-1.55 3.52-4.08 3.52-6.952 0-4.694-3.805-8.5-8.484-8.5zm0 2.25c3.456 0 6.264 2.808 6.264 6.264 0 2.24-1.22 4.194-3.03 5.252l-.66-.458c-.37-.256-.856-.257-1.226 0l-3.328 2.306c-.46.318-.744.85-.738 1.422.006.57.302 1.092.774 1.386 1.107.688 2.44 1.08 3.86 1.08-3.456 0-6.264-2.808-6.264-6.264 0-1.84.814-3.49 2.102-4.606l.764.53c.37.256.856.257 1.226 0l3.328-2.306c.46-.318.744-.85.738-1.422-.006-.57-.302-1.092-.774-1.386-1.107-.688-2.44-1.08-3.86-1.08z" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.185h-2.119a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.186.186 0 0 0-.185.185v1.888c0 .102.083.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.185V6.29a.186.186 0 0 0-.186-.185h-2.118a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.185h-2.118a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m-2.95 0h2.119a.187.187 0 0 0 .185-.185V9.006a.186.186 0 0 0-.185-.185H8.08a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m-2.95 0h2.118a.187.187 0 0 0 .185-.185V9.006a.186.186 0 0 0-.185-.185H5.13a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m2.95-2.716h2.119a.187.187 0 0 0 .185-.185V6.29a.186.186 0 0 0-.185-.185H8.08a.186.186 0 0 0-.185.185v1.887c0 .102.083.185.185.185m0-2.716h2.119a.187.187 0 0 0 .185-.185V3.574a.186.186 0 0 0-.185-.185H8.08a.186.186 0 0 0-.185.185v1.888c0 .102.083.185.185.185m2.95 0h2.118a.187.187 0 0 0 .186-.185V3.574a.186.186 0 0 0-.186-.185h-2.118a.186.186 0 0 0-.185.185v1.888c0 .102.083.185.185.185m18.026 3.425c-.244-.766-1.121-1.39-2.204-1.39H21.5c-.71 0-1.36.26-1.85.696-.65-.56-1.57-.91-2.61-.91h-.1c-1.34 0-2.52.65-3.23 1.64-.78-.29-1.63-.45-2.52-.45-3.4 0-6.17 2.77-6.17 6.17 0 .5.06.99.18 1.46C2.26 16.59 0 19.33 0 22.42c0 .34.28.62.62.62h22.76c.34 0 .62-.28.62-.62 0-3.32-1.42-6.33-3.7-8.52z" />
        </svg>
      );
    case "aws":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.116 19.12c-1.306.942-3.13 1.432-5.116 1.432-2.186 0-4.238-.63-5.826-1.748-.225-.157-.282-.46-.126-.685.158-.225.46-.282.685-.125 1.405.987 3.23 1.56 5.14 1.56 1.748 0 3.393-.456 4.593-1.282.24-.165.564-.093.73.147.165.24.092.564-.18.73zM7.222 7.778c1.323-.9 3.015-1.44 4.779-1.44 3.078 0 5.679 1.323 7.02 3.51-.18-.09-.36-.18-.54-.27-1.17-.54-2.52-.81-3.87-.81-2.07 0-4.14.63-5.76 1.71-.27.18-.36.54-.18.81.18.27.54.36.81.18 1.35-.9 3.15-1.44 4.95-1.44 1.17 0 2.34.27 3.42.72.63.27 1.26.63 1.8 1.08.27.27.36.72.18 1.08-.18.27-.63.36-.9.18-.45-.36-.99-.63-1.53-.81-1.08-.36-2.25-.54-3.42-.54-1.53 0-3.06.45-4.32 1.26-.27.18-.63.09-.81-.18-.18-.27-.09-.63.18-.81z" />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
  }
}

export function DockNavIcon({ id }: { id: SectionId }) {
  switch (id) {
    case "home":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "projects":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m10 9-3 3 3 3m4-6 3 3-3 3" />
        </svg>
      );
    case "labs":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.2 10.8 15.8 7.2M8.2 13.2l7.6 3.6" />
        </svg>
      );
    case "experience":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c3 2 9 2 12 0v-5" />
        </svg>
      );
    case "skills":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 2 14.8 8.2 21 11l-6.2 2.8L12 20l-2.8-6.2L3 11l6.2-2.8L12 2Z" />
        </svg>
      );
    case "contact":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
        </svg>
      );
  }
}

export function ProjectThumb({ variant }: { variant: ProjectItem["thumbVariant"] }) {
  switch (variant) {
    case "algo":
      return (
        <svg viewBox="0 0 600 315" fill="none" aria-hidden="true">
          <rect width="600" height="315" fill="var(--color-bg)" />
          <path d="M0 63h600M0 126h600M0 189h600M0 252h600M120 0v315M240 0v315M360 0v315M480 0v315" stroke="var(--color-line)" />
          <rect x="64" y="70" width="170" height="175" rx="14" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <rect x="86" y="96" width="84" height="12" rx="6" fill="var(--color-heading)" />
          <rect x="86" y="120" width="120" height="8" rx="4" fill="var(--color-text-muted)" />
          <rect x="86" y="140" width="98" height="8" rx="4" fill="var(--color-text-muted)" />
          <circle cx="385" cy="115" r="24" fill="var(--color-accent-soft)" stroke="var(--color-accent)" strokeWidth="2" />
          <circle cx="325" cy="210" r="20" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" strokeWidth="2" />
          <circle cx="445" cy="210" r="20" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" strokeWidth="2" />
          <path d="M368 134 338 192M402 134l30 58" stroke="var(--color-accent)" strokeWidth="2" />
        </svg>
      );
    case "system":
      return (
        <svg viewBox="0 0 600 315" fill="none" aria-hidden="true">
          <rect width="600" height="315" fill="var(--color-bg)" />
          <rect x="70" y="105" width="110" height="105" rx="14" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <rect x="245" y="55" width="110" height="85" rx="14" fill="var(--color-surface-strong)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <rect x="245" y="175" width="110" height="85" rx="14" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <rect x="420" y="105" width="110" height="105" rx="14" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <path d="M180 145h65M180 175l65 40M355 98h65M355 215l65-45" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
    case "protocol":
      return (
        <svg viewBox="0 0 600 315" fill="none" aria-hidden="true">
          <rect width="600" height="315" fill="var(--color-bg)" />
          <rect x="90" y="65" width="420" height="185" rx="16" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <path d="M135 125h330M135 165h330M135 205h220" stroke="var(--color-line)" strokeWidth="10" strokeLinecap="round" />
          <path d="M135 125h140" stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round" />
          <circle cx="445" cy="205" r="14" fill="var(--color-accent)" />
        </svg>
      );
    case "electronics":
      return (
        <svg viewBox="0 0 600 315" fill="none" aria-hidden="true">
          <rect width="600" height="315" fill="var(--color-bg)" />
          <rect x="110" y="75" width="380" height="165" rx="18" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <path d="M150 158h60l20-35 25 70 25-70 25 70 20-35h125" stroke="var(--color-accent)" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="455" cy="158" r="18" fill="var(--color-accent-soft)" stroke="var(--color-accent)" strokeWidth="2" />
        </svg>
      );
  }
}

export function GridCardThumb({ variant }: { variant: GridCardItem["thumbVariant"] }) {
  switch (variant) {
    case "cell":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <circle cx="160" cy="90" r="46" fill="var(--color-accent-soft)" stroke="var(--color-accent)" strokeWidth="2" />
          <circle cx="160" cy="90" r="18" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
        </svg>
      );
    case "warehouse":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <rect x="44" y="42" width="100" height="96" rx="10" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <rect x="176" y="42" width="100" height="96" rx="10" fill="var(--color-surface-strong)" stroke="var(--color-accent)" />
        </svg>
      );
    case "iso":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <polygon points="160,34 252,90 160,146 68,90" fill="var(--color-surface-strong)" stroke="var(--color-accent)" strokeWidth="1.8" />
        </svg>
      );
    case "swarm":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <path d="M90 135c20-65 120-65 140 0" stroke="var(--color-accent)" strokeWidth="2.5" />
          <circle cx="160" cy="70" r="24" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
        </svg>
      );
    case "vehicle":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <circle cx="95" cy="110" r="32" stroke="var(--color-heading)" strokeWidth="4" />
          <circle cx="225" cy="110" r="32" stroke="var(--color-heading)" strokeWidth="4" />
          <path d="M95 110 155 68h55l15 42" stroke="var(--color-accent)" strokeWidth="3" />
        </svg>
      );
    case "orbital":
      return (
        <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
          <rect width="320" height="180" fill="var(--color-bg)" />
          <rect x="75" y="65" width="170" height="50" rx="25" fill="var(--color-surface-strong)" stroke="var(--color-border-strong)" />
          <circle cx="115" cy="90" r="14" fill="var(--color-accent)" />
        </svg>
      );
  }
}
