'use client';

import { Heart } from 'lucide-react';
import { BrandIcon } from '../BrandIcon';
import { useI18n } from '@/lib/i18n';
import { EMAIL, socials } from '@/lib/socials';
import { CONSENT_OPEN } from '@/lib/consent';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className={styles.footer}>
      <ul className={styles.socials}>
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={styles.social}>
              <BrandIcon name={s.name} className={styles.icon} size={32} />
            </a>
          </li>
        ))}
      </ul>
      <a href={`mailto:${EMAIL}`} className={styles.mail}>
        {EMAIL}
      </a>
      <button type="button" className={styles.mail} onClick={() => dispatchEvent(new Event(CONSENT_OPEN))}>
        {t.cookies.manage}
      </button>
      <p className={styles.made} suppressHydrationWarning>
        © {new Date().getFullYear()} · {t.footer.made}{' '}
        <Heart className={styles.heart} aria-label="love" /> {t.footer.by}
      </p>
    </footer>
  );
}
