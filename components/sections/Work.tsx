'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Gamepad2, Quote, Star } from 'lucide-react';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import { projects, type ProjectGroup } from '@/lib/projects';
import styles from './Work.module.css';

const PP = 'https://porchpirates.site';
// Screenshots from porchpirates.site (same order as `work.game.shots`).
const SHOTS = ['hero-largo', 'shots/ladro-uscio', 'shots/postino', 'shots/roy-bancone', 'shots/bar-sport-notte', 'shots/passeggiata'];
const shot = (i: number, w: 720 | 1600) => `${PP}/assets/img/${SHOTS[i]}-${w === 720 && i === 0 ? 900 : w}.webp`;

type Filter = 'all' | ProjectGroup;
const FILTERS: Filter[] = ['all', 'port', 'addon'];

function Stars({ label }: { label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" style={{ '--s': i } as React.CSSProperties} />
      ))}
    </span>
  );
}

/** Porch Pirates: a big screenshot stage that plays itself, with the game's story beside it. */
function Game() {
  const { t } = useI18n();
  const g = t.work.game;
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: a new shot every 5s while the stage is on screen (the bar on the
  // active thumbnail is only the visual timer).
  const go = (d: number) => setActive((a) => (a + d + SHOTS.length) % SHOTS.length);
  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => go(1), 5000);
    return () => clearTimeout(id);
  }, [active, inView]);

  // Swipe left/right on the photo to change it.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.5) go(dx < 0 ? 1 : -1);
  };

  return (
    <article className={styles.game} data-spot data-reveal="scale">
      <span className={styles.gameGlow} aria-hidden="true" />
      <div ref={stageRef} className={styles.stage} data-playing={inView || undefined}>
        <div className={styles.shots} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {SHOTS.map((_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              className={styles.slide}
              data-active={i === active || undefined}
              src={shot(i, 1600)}
              alt={i === active ? g.shots[i] : ''}
              aria-hidden={i !== active || undefined}
              loading="lazy"
            />
          ))}
          <span className={styles.shade} aria-hidden="true" />
          <span className={styles.caption} aria-hidden="true" key={active}>
            {g.shots[active]}
          </span>
        </div>
        <ul className={styles.thumbs} aria-label={g.gallery}>
          {SHOTS.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                className={styles.thumb}
                aria-pressed={i === active}
                aria-label={g.shots[i]}
                onClick={() => setActive(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(i, 720)} alt="" loading="lazy" />
                {i === active && <span key={active} className={styles.progress} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.gameBody}>
        <span className={styles.eyebrow}>
          <Gamepad2 aria-hidden="true" />
          {t.work.mine}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.gameLogo} src={`${PP}/assets/img/logo-700.webp`} alt={g.logoAlt} loading="lazy" />
        <h3 className="sr-only">{g.title}</h3>
        <p className={styles.gameText}>{g.body}</p>
        <ul className={styles.facts}>
          {g.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a href={PP} target="_blank" rel="noopener noreferrer" className={styles.cta} data-magnetic>
          {g.cta}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function Work() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const list = projects.filter((p) => filter === 'all' || p.group === filter);

  // The pill behind the active filter slides to it.
  const tabsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const btn = tabs?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!tabs || !btn) return;
    const place = () => {
      tabs.style.setProperty('--px', `${btn.offsetLeft}px`);
      tabs.style.setProperty('--pw', `${btn.offsetWidth}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(tabs);
    return () => ro.disconnect();
  }, [filter, t]);

  return (
    <section id="work" className={styles.work}>
      <header className={styles.head} data-reveal>
        <h2 className={`${styles.heading} display`}>
          <SplitWords text={t.work.heading} />
        </h2>
        <p className={styles.sub}>{t.work.sub}</p>
      </header>

      <Game />

      <div className={styles.clientsHead} data-reveal>
        <h3 className={`${styles.clientsTitle} display`}>{t.work.clients}</h3>
        <div ref={tabsRef} className={styles.tabs}>
          <span className={styles.pill} aria-hidden="true" />
          {FILTERS.map((f) => {
            const n = f === 'all' ? projects.length : projects.filter((p) => p.group === f).length;
            return (
              <button
                key={f}
                type="button"
                className={styles.tab}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {t.work.filters[f]}
                <span className={styles.tabCount}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className={styles.cards} data-count={list.length}>
        {list.map((p, i) => {
          const copy = t.work.items[p.id];
          return (
            <li
              key={`${filter}-${p.id}`}
              className={styles.card}
              data-spot
              data-tilt="4"
              style={{ '--k': i } as React.CSSProperties}
            >
              <div className={styles.visual} data-art={p.image ? true : undefined}>
                {p.image ? (
                  <Image src={p.image} alt={t.work.imageAlt} width={800} height={500} sizes="(min-width: 960px) 380px, 100vw" />
                ) : p.port ? (
                  <div className={styles.port} aria-hidden="true">
                    <span className={styles.from}>{p.port[0]}</span>
                    <span className={styles.arrow}>
                      <ArrowRight />
                    </span>
                    <span className={styles.to}>{p.port[1]}</span>
                  </div>
                ) : null}
                <span className={styles.kind}>{copy.kind}</span>
              </div>
              <div className={styles.body}>
                <h4 className={`${styles.title} display`}>{copy.title}</h4>
                <p className={styles.text}>{copy.body}</p>
                <figure className={styles.review}>
                  <div className={styles.reviewHead}>
                    <Stars label={t.work.stars} />
                    <Quote className={styles.quoteIcon} aria-hidden="true" />
                  </div>
                  <blockquote>{copy.review}</blockquote>
                </figure>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
