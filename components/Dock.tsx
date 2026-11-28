'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { BriefcaseBusiness, History, House, Languages, ScanFace, Wrench } from 'lucide-react';
import { useActiveSection } from './hooks';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE } from '@/lib/services';
import styles from './Dock.module.css';

const sections = [
  { key: 'home', id: 'top', Icon: House },
  { key: 'about', id: 'about', Icon: ScanFace },
  { key: 'work', id: 'work', Icon: History },
  { key: 'services', id: 'services', Icon: BriefcaseBusiness },
  { key: 'tools', id: 'tools', Icon: Wrench },
] as const;

const ids = sections.map((s) => s.id);

const BASE = 40;
const GROW = 24;
const REACH = 130;

// macOS-style dock: items near the cursor grow, the rest stay at rest size.
function useMagnify(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const dock = ref.current;
    if (!dock) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...dock.querySelectorAll<HTMLElement>('[data-dock-item]')];
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const item of items) {
          const r = item.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const k = Math.max(0, 1 - d / REACH);
          item.style.setProperty('--size', `${BASE + GROW * k * k}px`);
        }
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      for (const item of items) item.style.removeProperty('--size');
    };
    dock.addEventListener('pointermove', move);
    dock.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      dock.removeEventListener('pointermove', move);
      dock.removeEventListener('pointerleave', leave);
    };
  }, [ref]);
}

export function Dock() {
  const { t, lang, setLang } = useI18n();
  const active = useActiveSection(ids) ?? 'top';
  const dock = useRef<HTMLElement>(null);
  useMagnify(dock);

  return (
    <nav ref={dock} className={styles.dock} aria-label={t.nav.label}>
      {sections.map(({ key, id, Icon }) => (
        <a
          key={key}
          href={`#${id}`}
          className={styles.item}
          data-dock-item
          aria-label={t.nav[key]}
          aria-current={active === id ? 'location' : undefined}
        >
          <Icon aria-hidden="true" />
          <span className={styles.tip} aria-hidden="true">
            {t.nav[key]}
          </span>
        </a>
      ))}
      <span className={styles.sep} aria-hidden="true" />
      <button
        type="button"
        className={styles.item}
        data-dock-item
        aria-label={`${t.toggles.lang}: ${t.toggles.switchTo}`}
        onClick={() => setLang(lang === 'it' ? 'en' : 'it')}
      >
        <Languages aria-hidden="true" />
        <span className={styles.code} aria-hidden="true">
          {lang}
        </span>
        <span className={styles.tip} aria-hidden="true">
          {t.toggles.switchTo}
        </span>
      </button>
      <a
        href={FIVERR_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.item} ${styles.brand}`}
        data-dock-item
        aria-label={t.nav.fiverr}
      >
        <Image src="/fiverr.jpg" alt="" width={40} height={40} />
        <span className={styles.tip} aria-hidden="true">
          {t.nav.fiverr}
        </span>
      </a>
    </nav>
  );
}
