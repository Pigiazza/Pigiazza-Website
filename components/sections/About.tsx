'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Hammer, MessageSquareText, MousePointerClick, PackageCheck } from 'lucide-react';
import { useScrollProgress, useTilt } from '../hooks';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import styles from './About.module.css';

const STEP_ICONS = [MousePointerClick, MessageSquareText, Hammer, PackageCheck];

export function About() {
  const { t } = useI18n();
  const card = useRef<HTMLDivElement>(null);
  useTilt(card, 10);

  // Horizontal timeline: the line fills as you scroll and each step lights up when it's reached.
  const flow = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useScrollProgress(
    flow,
    (p, el) => {
      const wide = window.matchMedia('(min-width: 900px)').matches;
      if (fill.current) fill.current.style.transform = wide ? `scaleX(${p})` : `scaleY(${p})`;
      const steps = el.querySelectorAll<HTMLElement>('[data-step]');
      steps.forEach((s, i) => s.toggleAttribute('data-lit', p > 0 && p >= i / (steps.length - 1) - 0.02));
    },
    0.85,
    0.75,
  );

  return (
    <section id="about" className={styles.about}>
      <div className={styles.intro}>
        <div className={styles.photoWrap} data-reveal="left">
          <div ref={card} className={styles.photo}>
            <Image src="/profile-icon.png" alt="" width={400} height={400} sizes="(min-width: 900px) 320px, 70vw" />
            <span className={styles.shine} aria-hidden="true" />
          </div>
        </div>
        <div className={styles.text}>
          <h2 className={`${styles.heading} display`} data-reveal>
            <SplitWords text={t.about.heading} />
          </h2>
          {t.about.body.map((p, i) => (
            <p key={i} data-reveal style={{ '--rd': `${(i + 1) * 80}ms` } as React.CSSProperties}>
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.process}>
        <h3 className={`${styles.subheading} display`} data-reveal="words">
          <SplitWords text={t.about.stepsHeading} />
        </h3>
        <div ref={flow} className={styles.flow}>
          <span className={styles.track} aria-hidden="true">
            <span ref={fill} className={styles.fill} />
          </span>
          <ol className={styles.steps}>
            {t.about.steps.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <li key={i} className={styles.step} data-step data-reveal style={{ '--rd': `${i * 90}ms` } as React.CSSProperties}>
                  <span className={styles.node} aria-hidden="true">
                    <span className={styles.ping} />
                    <Icon />
                  </span>
                  <div className={styles.stepCard} data-spot data-tilt="8">
                    <span className={styles.stepNum} aria-hidden="true">
                      0{i + 1}
                    </span>
                    <strong className={styles.stepTitle}>{s.title}</strong>
                    <p className={styles.stepBody}>{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
