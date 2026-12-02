'use client';

import { ArrowUpRight, Mail } from 'lucide-react';
import { BrandIcon } from '../BrandIcon';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE } from '@/lib/services';
import { EMAIL, socials } from '@/lib/socials';
import styles from './Contact.module.css';

/** The closing block: one big question, two ways to answer it, and where else to find me. */
export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.card} data-spot data-reveal="scale">
        <span className={styles.aurora} aria-hidden="true" />
        <span className={styles.blocks} aria-hidden="true" />

        <h2 className={`${styles.heading} display`}>
          <SplitWords text={t.contact.heading} />
        </h2>
        <p className={styles.sub}>{t.contact.sub}</p>

        <div className={styles.actions}>
          <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={styles.cta} data-magnetic>
            {t.contact.cta}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={`mailto:${EMAIL}`} className={styles.mail} aria-label={`${t.contact.mail}: ${EMAIL}`}>
            <span className={styles.mailIcon}>
              <Mail aria-hidden="true" />
            </span>
            <span className={styles.mailText}>
              <small>{t.contact.mail}</small>
              {EMAIL}
            </span>
          </a>
        </div>

        <div className={styles.also}>
          <span className={styles.alsoLabel}>{t.contact.also}</span>
          <ul className={styles.socials}>
            {socials.map((s, i) => (
              <li key={s.name} style={{ '--i': i } as React.CSSProperties}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  <BrandIcon name={s.name} className={styles.icon} size={40} />
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
