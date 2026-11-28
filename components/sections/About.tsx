'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useTilt } from '../hooks';
import { useI18n } from '@/lib/i18n';
import styles from './About.module.css';

export function About() {
  const { t } = useI18n();
  const card = useRef<HTMLDivElement>(null);
  useTilt(card, 10);
  const [a, name, b, role, c] = t.about.body;

  return (
    <section id="about" className={styles.about}>
      <div className={styles.photoWrap} data-reveal="left">
        <div ref={card} className={styles.photo}>
          <Image src="/profile-icon.png" alt={t.about.avatarAlt} width={400} height={400} sizes="(min-width: 900px) 380px, 80vw" />
          <span className={styles.shine} aria-hidden="true" />
        </div>
      </div>
      <div className={styles.text}>
        <div data-reveal>
          <h2 className={styles.heading}>{t.about.heading}</h2>
          <p>
            {a}
            <strong className={styles.hl}>{name}</strong>
            {b}
            <strong>{role}</strong>
            {c}
          </p>
        </div>
        <div data-reveal style={{ '--rd': '120ms' } as React.CSSProperties}>
          <h2 className={styles.heading}>{t.about.workHeading}</h2>
          <p>{t.about.work}</p>
        </div>
      </div>
    </section>
  );
}
