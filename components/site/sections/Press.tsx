import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { press } from "@/content/press";
import type { Dictionary } from "@/lib/i18n/dictionary";
import styles from "./Press.module.css";
import shared from "./sections.module.css";

/** Press mentions: the quote big, the source small, a link to the piece. */
export function Press({ t }: { t: Dictionary }) {
  if (press.length === 0) return null;
  return (
    <section id="press" className={shared.section}>
      <div className="wrap">
        <p className={`caps ${shared.label}`} data-reveal="rise">
          {t.press.label}
        </p>
        <h2 className={`${shared.headline} sr-only`}>{t.press.headline}</h2>
        <ul className={styles.list} data-reveal="group">
          {press.map((p, i) => (
            <li key={p.url} className={styles.item} style={{ "--i": i } as CSSProperties}>
              <blockquote className={styles.quote} cite={p.url}>
                “{p.quote}”
              </blockquote>
              <p className={`mono ${styles.source}`}>
                — {p.source}{" "}
                <a href={p.url} rel="noopener" className={styles.link}>
                  {t.press.read} <Icon name="arrow-up-right" />
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
