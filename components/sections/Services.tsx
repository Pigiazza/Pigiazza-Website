'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Clock, RotateCcw, Sparkles } from 'lucide-react';
import { SERVICE_ICONS } from '../serviceIcons';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE, services, type ServiceId } from '@/lib/services';
import styles from './Services.module.css';

const TIER_LABEL = { basic: 'Basic', standard: 'Standard', premium: 'Premium' } as const;
type Pick = ServiceId | 'custom';

/** One service at a time: pill tabs on top (like the project filters), its three packages below. */
export function Services() {
  const { t } = useI18n();
  const [picked, setPicked] = useState<Pick>('mod');
  const service = services.find((s) => s.id === picked);
  const c = t.services.custom;

  const options: { id: Pick; title: string; Icon: typeof Sparkles }[] = [
    ...services.map((s) => ({ id: s.id, title: t.services.items[s.id].title, Icon: SERVICE_ICONS[s.id] })),
    { id: 'custom', title: c.title, Icon: Sparkles },
  ];

  // The gradient pill slides under the selected tab.
  const tabsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const btn = tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!tabs || !btn) return;
    const place = () => {
      tabs.style.setProperty('--px', `${btn.offsetLeft}px`);
      tabs.style.setProperty('--pw', `${btn.offsetWidth}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(tabs);
    return () => ro.disconnect();
  }, [picked, t]);

  return (
    <section id="services" className={styles.services}>
      <div className={styles.top} data-reveal>
        <header className={styles.head}>
          <h2 className={`${styles.heading} display`}>
            <SplitWords text={t.services.heading} />
          </h2>
          <p className={styles.sub}>{t.services.sub}</p>
        </header>
        <div className={styles.tabsWrap}>
          <div ref={tabsRef} className={styles.tabs} role="tablist" aria-label={t.services.pick}>
            <span className={styles.pill} aria-hidden="true" />
            {options.map(({ id, title, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`svc-tab-${id}`}
                aria-selected={picked === id}
                aria-controls="svc-panel"
                className={styles.tab}
                onClick={() => setPicked(id)}
              >
                <Icon aria-hidden="true" />
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.layout} data-reveal>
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
