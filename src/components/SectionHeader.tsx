import Link from "next/link";
import ui from "@/styles/ui.module.css";
import { ArrowRightIcon } from "./Icons";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  titleId: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function SectionHeader({
  eyebrow,
  titleId,
  title,
  subtitle,
  actionLabel,
  actionHref,
  onActionClick,
}: SectionHeaderProps) {
  const isExternal = Boolean(actionHref?.startsWith("http"));

  return (
    <div className={styles.sectionHeader}>
      <div className={styles.left}>
        <div className={styles.headingGroup}>
          <div className={styles.eyebrowWrap}>
            <span className="dotAccent" aria-hidden="true" />
            <span className="label">{eyebrow}</span>
          </div>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      {actionLabel ? (
        onActionClick ? (
          <button type="button" onClick={onActionClick} className={ui.actionPill}>
            <span>{actionLabel}</span>
            <span className={ui.arrowCircle} aria-hidden="true">
              <ArrowRightIcon size={14} />
            </span>
          </button>
        ) : actionHref ? (
          isExternal ? (
            <a
              href={actionHref}
              target="_blank"
              rel="noopener noreferrer"
              className={ui.actionPill}
            >
              <span>{actionLabel}</span>
              <span className={ui.arrowCircle} aria-hidden="true">
                <ArrowRightIcon size={14} />
              </span>
            </a>
          ) : (
            <Link href={actionHref} className={ui.actionPill}>
              <span>{actionLabel}</span>
              <span className={ui.arrowCircle} aria-hidden="true">
                <ArrowRightIcon size={14} />
              </span>
            </Link>
          )
        ) : null
      ) : null}
    </div>
  );
}
