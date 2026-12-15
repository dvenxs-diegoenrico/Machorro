import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Words } from "@/components/motion/Words";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary";
import styles from "./Guitar.module.css";
import shared from "./sections.module.css";

type Photo = { src: string; alt: string; w: number; h: number };

/** The bio: text in the middle, photos on both sides (stacked above and below the text on phones). */
export function Guitar({ t, locale }: { t: Dictionary; locale: Locale }) {
  const left: Photo[] = [
    { src: "/assets/destacadas/strat-humo.jpg", alt: t.alt.stratSmoke, w: 724, h: 1086 },
    { src: "/assets/studio/studio-02.jpg", alt: t.alt.session01, w: 768, h: 1024 },
    { src: "/assets/destacadas/bosque-acustica.jpg", alt: t.alt.forestAcoustic, w: 724, h: 1086 },
  ];
  const right: Photo[] = [
    { src: "/assets/destacadas/escenario-azul.jpg", alt: t.alt.blueStage, w: 724, h: 1086 },
    { src: "/assets/studio/studio-03.jpg", alt: t.alt.session02, w: 768, h: 1024 },
    { src: "/assets/destacadas/lespaul-rojo.jpg", alt: t.alt.lespaulRed, w: 724, h: 1086 },
  ];
  const side = (photos: Photo[], cls: string, start: number) => (
    <ul className={`${styles.side} ${cls} m-drift-in`} data-reveal="wipe">
      {photos.map((p, i) => (
        <li key={p.src} style={{ "--i": start + i * 2 } as CSSProperties}>
          <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 900px) 33vw, 18vw" />
        </li>
      ))}
    </ul>
  );

  return (
    <section id="guitar" className={shared.section}>
      <div className={`wrap ${styles.grid}`}>
        {side(left, styles.left, 0)}
        <div className={styles.text}>
          <p className={`caps ${shared.label} ${styles.label}`} data-reveal="rise">
            {t.guitar.label}
          </p>
          <h2 className={`${shared.headline} ${styles.headline}`} data-reveal="mask">
            <Words text={t.guitar.headlineLead} />{" "}
            <span className={styles.rest}>
              <Words text={t.guitar.headlineRest} from={t.guitar.headlineLead.split(" ").length} />
            </span>
          </h2>
          <div className={`${shared.body} ${styles.body}`} data-reveal="rise" style={{ "--i": 2 } as CSSProperties}>
            {t.guitar.body.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <p className={`mono ${styles.school}`} data-reveal="rise" style={{ "--i": 3 } as CSSProperties}>
            {t.guitar.school}
          </p>
          <p className={`mono ${styles.school} ${styles.mention}`} data-reveal="rise" style={{ "--i": 3 } as CSSProperties}>
            {t.guitar.mentions}
          </p>
          <Link href={`/${locale}/bio`} className={`btn ${styles.more}`} data-reveal="rise" style={{ "--i": 4 } as CSSProperties}>
            {t.guitar.more} <Icon name="arrow-right" />
          </Link>
        </div>
        {side(right, styles.right, 1)}
      </div>
    </section>
  );
}
