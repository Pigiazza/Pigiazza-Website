'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Clock, RotateCcw, Sparkles } from 'lucide-react';
import { SERVICE_ICONS } from '../serviceIcons';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE, services, type ServiceId } from '@/lib/services';
import styles from './Services.module.css';

const TIER_LABEL = { basic: 'Basic', standard: 'Standard', premium: 'Premium' } as const;
type Pick = ServiceId | 'custom';

/** One service at a time: the list on the left, its three packages on the right. */
export function Services() {
  const { t } = useI18n();
  const [picked, setPicked] = useState<Pick>('mod');
  const service = services.find((s) => s.id === picked);
  const c = t.services.custom;

  const options: { id: Pick; title: string; from: string; Icon: typeof Sparkles }[] = [
    ...services.map((s) => ({
      id: s.id,
      title: t.services.items[s.id].title,
      from: t.services.from.replace('{n}', String(s.packages[0].priceUsd)),
      Icon: SERVICE_ICONS[s.id],
    })),
    { id: 'custom', title: c.title, from: c.quote, Icon: Sparkles },
  ];

  return (
    <section id="services" className={styles.services}>
      <header className={styles.head} data-reveal>
        <h2 className={`${styles.heading} display`}>
          <SplitWords text={t.services.heading} />
        </h2>
        <p className={styles.sub}>{t.services.sub}</p>
      </header>

      <div className={styles.layout} data-reveal>
        <div className={styles.menu} role="tablist" aria-label={t.services.pick}>
          {options.map(({ id, title, from, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`svc-tab-${id}`}
              aria-selected={picked === id}
              aria-controls="svc-panel"
              className={styles.option}
              onClick={() => setPicked(id)}
            >
              <span className={styles.optIcon}>
                <Icon aria-hidden="true" />
              </span>
              <span className={styles.optTitle}>{title}</span>
              <span className={styles.optFrom}>{from}</span>
            </button>
          ))}
        </div>

        <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${picked}`} className={styles.panel}>
          <div className={styles.panelInner} key={picked}>
            {service ? (
              <>
                <div className={styles.panelHead}>
                  <h3 className={`${styles.title} display`}>{t.services.items[service.id].title}</h3>
                  <p className={styles.lead}>{t.services.items[service.id].lead}</p>
                </div>
                <ul className={styles.pkgs}>
                  {service.packages.map((p, j) => {
                    const copy = t.services.items[service.id].packages[p.tier];
                    return (
                      <li
                        key={p.tier}
                        className={styles.pkg}
                        data-featured={p.tier === 'standard' || undefined}
                        data-spot
                        style={{ '--j': j } as React.CSSProperties}
                      >
                        <span className={styles.tier}>{TIER_LABEL[p.tier]}</span>
                        <span className={styles.price}>
                          <small>$</small>
                          {p.priceUsd}
                        </span>
                        <strong className={styles.pkgName}>{copy.name}</strong>
                        <span className={styles.pkgDesc}>{copy.desc}</span>
                        <span className={styles.facts}>
                          <span>
                            <Clock aria-hidden="true" />
                            {t.services.days.replace('{n}', String(p.days))}
                          </span>
                          <span>
                            <RotateCcw aria-hidden="true" />
                            {t.services.revisions}: {p.revisions}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <a href={service.gigUrl} target="_blank" rel="noopener noreferrer" className={styles.order} data-magnetic>
                  {t.services.order}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </>
            ) : (
              <>
                <div className={styles.panelHead}>
                  <h3 className={`${styles.title} display`}>{c.title}</h3>
                  <p className={styles.lead}>{c.body}</p>
                </div>
                <ul className={styles.examples}>
                  {c.examples.map((ex, j) => (
                    <li key={j} style={{ '--j': j } as React.CSSProperties}>
                      <Check aria-hidden="true" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={styles.order} data-magnetic>
                  {c.cta}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
