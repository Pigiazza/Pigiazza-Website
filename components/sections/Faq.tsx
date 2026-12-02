'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import styles from './Faq.module.css';

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.side}>
        <h2 className={`${styles.heading} display`} data-reveal="words">
          <SplitWords text={t.faq.heading} />
        </h2>
        <p className={styles.sub} data-reveal>
          {t.faq.sub}
        </p>

      </div>

      <ol className={styles.list}>
        {t.faq.items.map((item, i) => {
          const isOpen = open === i;
          const panel = `${uid}-a${i}`;
          return (
            <li
              key={i}
              className={styles.item}
              data-open={isOpen || undefined}
              data-reveal
              style={{ '--rd': `${i * 60}ms` } as React.CSSProperties}
            >
              <h3 className={styles.q}>
                <button type="button" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.qText}>{item.q}</span>
                  <span className={styles.toggle} aria-hidden="true">
                    <Plus />
                  </span>
                </button>
              </h3>
              <div id={panel} role="region" className={styles.panel} inert={!isOpen}>
                <p>{item.a}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
