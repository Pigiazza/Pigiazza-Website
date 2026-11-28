'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock, Plus, RotateCcw } from 'lucide-react';
import { SERVICE_ICONS } from '../serviceIcons';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE, services } from '@/lib/services';
import styles from './Services.module.css';

const TIER_LABEL = { basic: 'Basic', standard: 'Standard', premium: 'Premium' } as const;

export function Services() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services" className={styles.services}>
      <header className={styles.head} data-reveal>
        <h2 className={styles.heading}>{t.services.heading}</h2>
        <p className={styles.sub}>{t.services.sub}</p>
      </header>

      <ul className={styles.list}>
        {services.map((s, i) => {
          const copy = t.services.items[s.id];
          const Icon = SERVICE_ICONS[s.id];
          const isOpen = open === i;
          return (
            <li
              key={s.id}
              className={styles.row}
              data-open={isOpen}
              data-reveal
              style={{ '--rd': `${i * 80}ms` } as React.CSSProperties}
            >
              <button
                type="button"
                className={styles.rowHead}
                aria-expanded={isOpen}
                aria-controls={`pkg-${s.id}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className={styles.icon}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.titles}>
                  <span className={styles.title}>{copy.title}</span>
                  <span className={styles.lead}>{copy.lead}</span>
                </span>
                <span className={styles.from}>{t.services.from.replace('{n}', String(s.packages[0].priceUsd))}</span>
                <span className={styles.toggle} aria-hidden="true">
                  <Plus />
                </span>
              </button>

              <div id={`pkg-${s.id}`} className={styles.panel} inert={!isOpen}>
                <div className={styles.panelInner}>
                  <ul className={styles.pkgs}>
                    {s.packages.map((p, j) => (
                      <li
                        key={p.tier}
                        className={styles.pkg}
                        data-featured={p.tier === 'standard'}
                        style={{ '--j': j } as React.CSSProperties}
                      >
                        <span className={styles.tier}>{TIER_LABEL[p.tier]}</span>
                        <span className={styles.price}>
                          <small>$</small>
                          {p.priceUsd}
                        </span>
                        <span className={styles.fact}>
                          <Clock aria-hidden="true" />
                          {t.services.delivery}
                          <strong>{t.services.days.replace('{n}', String(p.days))}</strong>
                        </span>
                        <span className={styles.fact}>
                          <RotateCcw aria-hidden="true" />
                          {t.services.revisions}
                          <strong>{p.revisions}</strong>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a href={s.gigUrl} target="_blank" rel="noopener noreferrer" className={styles.order}>
                    {t.services.order}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={styles.more} data-reveal>
        <span>
          <strong>{t.services.more.title}</strong> {t.services.more.body}
        </span>
        <ArrowRight aria-hidden="true" />
      </a>
    </section>
  );
}
