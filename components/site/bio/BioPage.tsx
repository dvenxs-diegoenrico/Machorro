import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { bio } from "@/content/bio";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary";
import shared from "../sections/sections.module.css";
import styles from "./BioPage.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** The long bio as an editorial feature: split opening, chapter index, numbered chapters with photos, pull quotes. */
export function BioPage({ locale, t }: { locale: Locale; t: Dictionary }) {
  const b = bio[locale];
  // one photo per chapter, in story order
  const photos = [
    { src: "/assets/studio/studio-02.jpg", alt: t.alt.session01, w: 768, h: 1024 },
    { src: "/assets/stage-strat.jpg", alt: t.alt.stageStrat, w: 527, h: 653 },
    { src: "/assets/bw-live.jpg", alt: t.alt.bwLive, w: 527, h: 593 },
    { src: "/assets/gear-room.jpg", alt: t.alt.gearRoom, w: 528, h: 654 },
    { src: "/assets/lolla-stage.jpg", alt: t.alt.lollaStage, w: 527, h: 526 },
    { src: "/assets/hands-acoustic.jpg", alt: t.alt.handsAcoustic, w: 528, h: 378 },
  ];
  const lastWords = b.closing;

  return (
    <article className={styles.page}>
      {/* opening: title on the left, a tall photo on the right */}
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <p className={`caps ${shared.label}`}>{t.bio.label}</p>
          <h1 className={styles.title}>{b.title}</h1>
          <p className={`mono ${styles.school}`}>{t.guitar.school}</p>
          <p className={`mono ${styles.school}`}>{t.guitar.mentions}</p>
        </div>
        <div className={styles.heroPhoto}>
          <Image src="/assets/destacadas/cielo-strat.jpg" alt={t.alt.skyStrat} fill sizes="(max-width: 900px) 100vw, 45vw" priority />
        </div>
      </header>

      <div className={`wrap ${styles.lead}`}>
        {b.lead.map((p, i) => (
          <p key={i} className={i === 0 ? styles.first : undefined}>
            {p}
          </p>
        ))}
      </div>

      <nav className={`wrap ${styles.index}`} aria-label={b.chapters}>
        <p className={`caps ${shared.label}`}>{b.chapters}</p>
        <ol>
          {b.sections.map((s, i) => (
            <li key={s.heading}>
              <a href={`#c${i + 1}`}>
                <span className="mono">{pad(i + 1)}</span> {s.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {b.sections.map((s, i) => (
        <div key={s.heading}>
          <section id={`c${i + 1}`} className={`wrap ${styles.chapter} ${i % 2 ? styles.flip : ""}`}>
            <div className={styles.side}>
              <p className={styles.num}>{pad(i + 1)}</p>
              <h2 className={styles.h2}>{s.heading}</h2>
              <Image src={photos[i].src} alt={photos[i].alt} width={photos[i].w} height={photos[i].h} className={styles.photo} sizes="(max-width: 900px) 90vw, 30vw" />
            </div>
            <div className={styles.body}>
              {s.paragraphs.map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </div>
          </section>
          {s.quote && (
            <blockquote className={`wrap ${styles.quote}`}>
              <p>“{s.quote}”</p>
            </blockquote>
          )}
        </div>
      ))}

      <footer className={`wrap ${styles.end}`}>
        <p className={styles.closing}>{lastWords}</p>
        <p className={`mono ${styles.sign}`}>— Daniel “Chorro” Machorro</p>
        <div className={styles.actions}>
          <Link href={`/${locale}#book`} className="btn btn-red">
            {t.bio.book} <Icon name="arrow-right" />
          </Link>
          <Link href={`/${locale}`} className="btn">
            {t.bio.back}
          </Link>
        </div>
      </footer>
    </article>
  );
}
