'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { INTRO_DONE } from '@/lib/consent';
import styles from './Stats.module.css';

const STAR = 'M12 2.5l2.95 5.98 6.6.96-4.78 4.65 1.13 6.57L12 17.56l-5.9 3.1 1.13-6.57-4.78-4.65 6.6-.96z';

/** Counts from 0 to the number inside `value` ("5.0", "$15", "3h"), keeping prefix and suffix. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const m = value.match(/^(\D*)([\d.]+)(.*)$/);
  const [shown, setShown] = useState(m ? `${m[1]}0${m[3]}` : value);
  useEffect(() => {
    if (!run || !m) return;
    const target = parseFloat(m[2]);
    const decimals = m[2].includes('.') ? m[2].split('.')[1].length : 0;
    const t0 = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1300);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(`${m[1]}${(target * eased).toFixed(decimals)}${m[3]}`);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, value]);
  return <>{shown}</>;
}

/**
 * Rating, price, speed as three floating icons with the number underneath.
 * The intro's cursor swarm traces each big icon; once it lets go (`swarmed`),
 * the icon acts out its number: the star multiplies into five, the coin spins
 * while the price counts up, the clock's hand runs three hours.
 */
export function Stats() {
  const { t } = useI18n();
  const root = useRef<HTMLDListElement>(null);
  const [run, setRun] = useState([false, false, false]);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const icons = [...(root.current?.querySelectorAll<SVGElement>('[data-swarm]') ?? [])];
    const timers: number[] = [];
    const offs = icons.map((icon, i) => {
      const go = () =>
        timers.push(
          window.setTimeout(() => setRun((r) => r.map((v, j) => v || j === i)), 200), // right as the pop-in lands, no pause
        );
      if (icon.hasAttribute('data-swarmed')) go();
      icon.addEventListener('swarmed', go);
      return () => icon.removeEventListener('swarmed', go);
    });
    return () => {
      offs.forEach((off) => off());
      timers.forEach(clearTimeout);
    };
  }, []);

  // Once all three have played (the clock is the longest, 2s), the intro is really over.
  const allRun = run.every(Boolean);
  useEffect(() => {
    if (!allRun) return;
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute('data-intro-done', '');
      dispatchEvent(new Event(INTRO_DONE));
    }, 2200);
    return () => clearTimeout(id);
  }, [allRun]);

  // Idle life once the numbers are in: now and then one star (never the same twice
  // in a row) turns on itself, and the coin flips like it did in the intro.
  const starsRef = useRef<HTMLSpanElement>(null);
  const coinRef = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const loop = (fn: () => void, min: number, max: number, first: number) => {
      const next = (wait: number) =>
        timers.push(
          window.setTimeout(() => {
            fn();
            next(min + Math.random() * (max - min));
          }, wait),
        );
      next(first);
    };
    if (run[0]) {
      let last = -1;
      loop(
        () => {
          const stars = starsRef.current?.querySelectorAll('svg');
          if (!stars?.length) return;
          let i = Math.floor(Math.random() * stars.length);
          if (i === last) i = (i + 1 + Math.floor(Math.random() * (stars.length - 1))) % stars.length;
          last = i;
          stars[i].animate(
            [{ transform: 'perspective(300px) rotateY(0deg)' }, { transform: 'perspective(300px) rotateY(360deg)' }],
            { duration: 1100, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          );
        },
        5000,
        9000,
        4000,
      );
    }
    if (run[1]) {
      loop(
        () =>
          coinRef.current?.animate(
            [
              { transform: 'perspective(400px) rotateY(0deg) scale(1)' },
              { transform: 'perspective(400px) rotateY(360deg) scale(1.1)', offset: 0.5 },
              { transform: 'perspective(400px) rotateY(720deg) scale(1)' },
            ],
            { duration: 1400, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          ),
        11000,
        17000,
        7000,
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [run]);

  const [rating, price, speed] = t.hero.stats;

  return (
    <dl ref={root} className={styles.stats}>
      {/* 5.0: one big star shrinks into the first slot, four more spring out to the right. */}
      <div className={styles.stat} data-run={run[0] || undefined}
        data-open={open === 0 || undefined}
        tabIndex={0}
        onClick={() => setOpen(open === 0 ? null : 0)}
        onBlur={() => setOpen(null)}
        style={{ '--f': 0 } as React.CSSProperties}
      >
        <dt className="sr-only">{rating.label}</dt>
        <dd className={styles.figure}>
          <span className={styles.float}>
            <span ref={starsRef} className={styles.stars} aria-hidden="true">
              {/* Slots handle position (the spring), the svgs inside handle the idle spins. */}
              <span className={styles.bigStar}>
                <svg viewBox="0 0 24 24" data-swarm>
                  <path d={STAR} />
                </svg>
              </span>
              {[1, 2, 3, 4].map((k) => (
                <span key={k} className={styles.smallStar} style={{ '--n': k } as React.CSSProperties}>
                  <svg viewBox="0 0 24 24">
                    <path d={STAR} />
                  </svg>
                </span>
              ))}
            </span>
          </span>
          <span className={styles.swap}>
            <span className={`${styles.value} display`} aria-label={rating.value}>
              <span aria-hidden="true">
                <CountUp value={rating.value} run={run[0]} />
              </span>
            </span>
            <span className={styles.desc} aria-hidden="true">
              {rating.label}
            </span>
          </span>
        </dd>
      </div>

      {/* $15: the coin flips twice and lands while the price counts up. */}
      <div className={styles.stat} data-run={run[1] || undefined}
        data-open={open === 1 || undefined}
        tabIndex={0}
        onClick={() => setOpen(open === 1 ? null : 1)}
        onBlur={() => setOpen(null)}
        style={{ '--f': 1 } as React.CSSProperties}
      >
        <dt className="sr-only">{price.label}</dt>
        <dd className={styles.figure}>
          <span className={styles.float}>
            <svg ref={coinRef} viewBox="0 0 24 24" className={styles.coin} data-swarm aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" className={styles.mark} />
              <path d="M12 18V6" className={styles.mark} />
            </svg>
          </span>
          <span className={styles.swap}>
            <span className={`${styles.value} display`} aria-label={price.value}>
              <span aria-hidden="true">
                <CountUp value={price.value} run={run[1]} />
              </span>
            </span>
            <span className={styles.desc} aria-hidden="true">
              {price.label}
            </span>
          </span>
        </dd>
      </div>

      {/* 3h: the clock reads 3:00; it rewinds to 12, then the minute hand runs three turns back to 3:00. */}
      <div className={styles.stat} data-run={run[2] || undefined}
        data-open={open === 2 || undefined}
        tabIndex={0}
        onClick={() => setOpen(open === 2 ? null : 2)}
        onBlur={() => setOpen(null)}
        style={{ '--f': 2 } as React.CSSProperties}
      >
        <dt className="sr-only">{speed.label}</dt>
        <dd className={styles.figure}>
          <span className={styles.float}>
            <svg viewBox="0 0 24 24" className={styles.clock} data-swarm aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="12" x2="16" y2="12" className={`${styles.mark} ${styles.hour}`} />
              <line x1="12" y1="12" x2="12" y2="5" className={`${styles.mark} ${styles.minute}`} />
            </svg>
          </span>
          <span className={styles.swap}>
            <span className={`${styles.value} display`} aria-label={speed.value}>
              <span aria-hidden="true">
                <CountUp value={speed.value} run={run[2]} />
              </span>
            </span>
            <span className={styles.desc} aria-hidden="true">
              {speed.label}
            </span>
          </span>
        </dd>
      </div>
    </dl>
  );
}
