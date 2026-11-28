'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { socials } from '@/lib/socials';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className={styles.footer}>
      <ul className={styles.socials}>
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={styles.social}>
              <Image src={s.icon} alt="" width={22} height={22} />
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.made} suppressHydrationWarning>
        © {new Date().getFullYear()} · {t.footer.made}{' '}
        <Heart className={styles.heart} aria-label="love" /> {t.footer.by}
      </p>
    </footer>
  );
}
