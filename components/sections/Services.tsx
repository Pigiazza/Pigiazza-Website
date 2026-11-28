'use client';

import { useRef } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useTilt } from '../hooks';
import { SERVICE_ICONS } from '../serviceIcons';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE, services, type Service } from '@/lib/services';
import styles from './Services.module.css';

const TIER_LABEL = { basic: 'Basic', standard: 'Standard', premium: 'Premium' } as const;

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 2.5);
  const copy = t.services.items[service.id];
  const Icon = SERVICE_ICONS[service.id];

  return (
    <article ref={ref} className={styles.card} data-reveal style={{ '--i': index } as React.CSSProperties}>
      <span className={styles.spot} aria-hidden="true" />
      <header className={styles.top}>
        <span className={styles.label}>
          <span className={styles.live} aria-hidden="true" />
          {t.services.from.replace('{n}', String(service.packages[0].priceUsd))}
        </span>
        <a
          href={service.gigUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.open}
          aria-label={`${copy.title}: ${t.services.open}`}
        >
          <ArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <h3 className={styles.title}>
        <Icon aria-hidden="true" />
        {copy.title}
      </h3>
      <p className={styles.lead}>{copy.lead}</p>

      <ul className={styles.chips}>
        {t.services.chips.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <div>
        <p className={styles.pkgHead}>{t.services.packages}</p>
        <ul className={styles.packages}>
          {service.packages.map((p) => (
            <li key={p.tier}>
              <span className={styles.tier}>{TIER_LABEL[p.tier]}</span>
              <span className={styles.meta}>
                {t.services.days.replace('{n}', String(p.days))} · {t.services.revisions.replace('{n}', String(p.revisions))}
              </span>
              <strong className={styles.price}>${p.priceUsd}</strong>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Services() {
  const { t } = useI18n();
  return (
    <section id="services" className={styles.services}>
      <header className={styles.head} data-reveal>
        <h2 className={styles.heading}>{t.services.heading}</h2>
        <p className={styles.sub}>{t.services.sub}</p>
      </header>

      <div className={styles.grid}>
        {services.map((s, i) => (
          <ServiceCard key={s.id} service={s} index={i} />
        ))}
        <a
          href={FIVERR_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.more}
          data-reveal
        >
          <span className={styles.plus} aria-hidden="true">
            <Plus />
          </span>
          <span className={styles.moreTitle}>{t.services.more.title}</span>
          <span className={styles.moreBody}>{t.services.more.body}</span>
        </a>
      </div>
    </section>
  );
}
