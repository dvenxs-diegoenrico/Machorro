import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { bio } from "@/content/bio";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary";
import shared from "../sections/sections.module.css";
import styles from "./BioPage.module.css";

export function BioPage({ locale, t }: { locale: Locale; t: Dictionary }) {
  const b = bio[locale];
  return (
    <article className={`${shared.section} ${styles.page}`}>
      <div className={`wrap ${styles.head}`}>
        <div>
          <p className={`caps ${shared.label}`}>{t.bio.label}</p>
          <h1 className={shared.headline}>{b.title}</h1>
          <p className={`mono ${styles.school}`}>{t.guitar.school}</p>
          <p className={`mono ${styles.school}`}>{t.guitar.mentions}</p>
        </div>
        <Image src="/assets/destacadas/cielo-strat.jpg" alt={t.alt.skyStrat} width={724} height={1086} className={styles.photo} sizes="(max-width: 900px) 70vw, 30vw" priority />
      </div>

      <div className={`wrap ${styles.text}`}>
        {b.lead.map((p, i) => (
          <p key={i} className={i === 0 ? styles.first : undefined}>
            {p}
          </p>
        ))}
        {b.sections.map((s) => (
          <section key={s.heading}>
            <h2 className={styles.h2}>{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
        <div className={styles.actions}>
          <Link href={`/${locale}#book`} className="btn btn-red">
            {t.bio.book} <Icon name="arrow-right" />
          </Link>
          <Link href={`/${locale}`} className="btn">
            {t.bio.back}
          </Link>
        </div>
      </div>
    </article>
  );
}
