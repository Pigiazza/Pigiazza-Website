'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { CONSENT_OPEN, INTRO_DONE, readConsent, saveConsent, type Consent } from '@/lib/consent';
import styles from './CookieBanner.module.css';

/** A round cookie with a bite out of it, in the site's gradient, with chocolate chips. */
function CookieIcon() {
  return (
    <svg viewBox="0 0 48 48" className={styles.cookie} aria-hidden="true">
      <defs>
        <linearGradient id="cookie-dough" x1="6" y1="6" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="0.55" stopColor="#f97316" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
        <mask id="cookie-bite">
          <rect width="48" height="48" fill="#fff" />
          <circle cx="41" cy="9" r="7" fill="#000" />
          <circle cx="44" cy="19" r="4.5" fill="#000" />
          <circle cx="33" cy="3.5" r="4" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#cookie-bite)">
        <circle cx="24" cy="25" r="20" fill="url(#cookie-dough)" />
        <circle cx="24" cy="25" r="20" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
      </g>
      <g fill="#3b1d10">
        <path d="M15 17.5c1.6-1 3.6-.3 4 1.3.4 1.7-1 3.1-2.7 3-1.9-.1-2.9-2.7-1.3-4.3z" />
        <path d="M27.5 24c1.4-.6 3 .3 3.1 1.8.1 1.6-1.5 2.6-2.9 2.1-1.6-.5-1.8-3.1-.2-3.9z" />
        <path d="M14 31c1.2-.7 2.8 0 3 1.4.2 1.4-1 2.5-2.3 2.2-1.5-.3-2-2.6-.7-3.6z" />
        <path d="M23.5 36.5c1-.5 2.3.1 2.4 1.2.1 1.2-1 2-2 1.7-1.2-.3-1.4-2.3-.4-2.9z" />
        <path d="M33.5 32.5c.9-.4 2 .2 2 1.2 0 1-1 1.6-1.8 1.3-1-.4-1.1-2-.2-2.5z" />
        <circle cx="22.5" cy="13.5" r="1.3" />
      </g>
      <g fill="#fff" opacity="0.35">
        <circle cx="12" cy="24" r="0.9" />
        <circle cx="20" cy="29" r="0.8" />
        <circle cx="31" cy="17" r="0.9" />
        <circle cx="35" cy="26" r="0.7" />
      </g>
    </svg>
  );
}

/**
 * Asks once about cookies, after the whole intro: the name, then the stars, coin and clock.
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
    const onIntroDone = () => show(700);
    if (!readConsent()) {
      if (document.documentElement.hasAttribute('data-intro-done')) show(700);
      else {
        addEventListener(INTRO_DONE, onIntroDone, { once: true });
        // Never stay hidden forever if the animation is skipped or stalls.
        show(matchMedia('(prefers-reduced-motion: reduce)').matches ? 1500 : 40000);
      }
    }
    const reopen = () => show(0);
    addEventListener(CONSENT_OPEN, reopen);
    return () => {
      clearTimeout(id);
      removeEventListener(INTRO_DONE, onIntroDone);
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
      <span className={styles.glow} aria-hidden="true" />
      <header className={styles.head}>
        <CookieIcon />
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
