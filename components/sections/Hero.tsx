'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { OutlineName } from '../OutlineName';
import { HERO_DONE } from '@/lib/consent';
import { Stats } from './Stats';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE } from '@/lib/services';
import styles from './Hero.module.css';

const NAME = 'PIGIAZZA';

/** Splits a phrase into words that rise in one after another. */
function Words({ text, from }: { text: string; from: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className={styles.word} style={{ '--i': from + i } as React.CSSProperties}>
            {w}
          </span>{' '}
        </Fragment>
      ))}
    </>
  );
}

export function Hero() {
  const { t } = useI18n();
  const [ready, setReady] = useState(false);
  const [play, setPlay] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const lit = useRef<HTMLDivElement>(null);
  // The grid lights up in the brand colours around the cursor.
  useEffect(() => {
    const hero = lit.current?.parentElement;
    const el = lit.current;
    if (!hero || !el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
        el.style.opacity = '1';
      });
    };
    const leave = () => (el.style.opacity = '0');
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);
  // The outline starts drawing once the intro has boxed the name.
  useEffect(() => {
    const el = title.current;
    if (!el) return;
    if (el.hasAttribute('data-built')) setPlay(true);
    const go = () => setPlay(true);
    el.addEventListener('built', go);
    const id = setTimeout(() => setReady(true), 8000); // safety net
    return () => {
      el.removeEventListener('built', go);
      clearTimeout(id);
    };
  }, []);

  return (
    <section id="top" className={styles.hero} data-ready={ready || undefined}>
      <div className={styles.grid} aria-hidden="true" />
      <div ref={lit} className={styles.gridLit} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <p className={styles.hello} data-build-self data-build="span" data-build-fit="content">
        <span className={styles.word}>{t.hero.hello}</span>
      </p>

      <h1 ref={title} className={styles.title} data-build-self data-build="h1">
        <span className="sr-only">Pigiazza</span>
        <OutlineName text={NAME} play={play} onDone={() => {
            setReady(true);
            document.documentElement.setAttribute('data-hero-done', '');
            dispatchEvent(new Event(HERO_DONE));
          }} />
      </h1>

      <ul className={styles.roles}>
        {t.hero.roles.map((r) => (
          <li key={r} data-build="li">
            {r}
          </li>
        ))}
      </ul>

      <p className={styles.role} data-build-self data-build="p" data-build-fit="content">
        <Words text={t.hero.lead} from={0} />
      </p>

      <div className={styles.actions}>
        <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={`${styles.cta} ${styles.ctaMain}`} data-build="button" data-magnetic>
          <span>{t.hero.cta}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href="https://porchpirates.site" target="_blank" rel="noopener noreferrer" className={styles.cta} data-build="button" data-magnetic>
          <span>{t.hero.game}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <Stats />

      <a href="#about" className={styles.scroll} aria-label={t.hero.scroll}>
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
