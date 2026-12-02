'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { CONSENT_OPEN, HERO_DONE, readConsent, saveConsent, type Consent } from '@/lib/consent';
import styles from './CookieBanner.module.css';

/**
 * Asks once about cookies, after the intro and the name animation are over.
 * The footer link brings it back; closing it asks again on the next visit.
 */
export function CookieBanner() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let id = 0;
    const show = (delay: number) => {
      clearTimeout(id);
      id = window.setTimeout(() => setOpen(true), delay);
    };
    const onHeroDone = () => show(900);
    if (!readConsent()) {
      if (document.documentElement.hasAttribute('data-hero-done')) show(900);
      else {
        addEventListener(HERO_DONE, onHeroDone, { once: true });
        // Never stay hidden forever if the animation is skipped or stalls.
        show(matchMedia('(prefers-reduced-motion: reduce)').matches ? 1500 : 40000);
      }
    }
    const reopen = () => show(0);
    addEventListener(CONSENT_OPEN, reopen);
    return () => {
      clearTimeout(id);
      removeEventListener(HERO_DONE, onHeroDone);
      removeEventListener(CONSENT_OPEN, reopen);
    };
  }, []);

  const choose = (value: Consent) => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <section
      className={styles.banner}
      data-open={open || undefined}
      data-spot
      aria-labelledby="cookie-title"
      aria-hidden={!open}
      inert={!open}
    >
      <span className={styles.edge} aria-hidden="true" />
      <header className={styles.head}>
        <h2 id="cookie-title" className={`${styles.title} display`}>
          {t.cookies.label}
        </h2>
        <button type="button" className={styles.close} aria-label={t.cookies.close} onClick={() => setOpen(false)}>
          <X aria-hidden="true" />
        </button>
      </header>
      <p className={styles.text}>{t.cookies.text}</p>
      <p className={styles.note}>{t.cookies.note}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.ghost} onClick={() => choose('denied')}>
          {t.cookies.reject}
        </button>
        <button type="button" className={styles.primary} onClick={() => choose('granted')} data-magnetic>
          {t.cookies.accept}
        </button>
      </div>
    </section>
  );
}
