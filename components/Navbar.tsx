'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CircleHelp, Gamepad2, Mail, Pickaxe, UserRound, Wrench } from 'lucide-react';
import { LangMenu } from './LangMenu';
import { useActiveSection } from './hooks';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE } from '@/lib/services';
import styles from './Navbar.module.css';

const links = [
  { key: 'about', id: 'about', Icon: UserRound },
  { key: 'work', id: 'work', Icon: Gamepad2 },
  { key: 'services', id: 'services', Icon: Pickaxe },
  { key: 'faq', id: 'faq', Icon: CircleHelp },
  { key: 'tools', id: 'tools', Icon: Wrench },
  { key: 'contact', id: 'contact', Icon: Mail },
] as const;

const ids = ['top', ...links.map((l) => l.id)];

export function Navbar() {
  const { t } = useI18n();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.bar} data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} onClick={() => setOpen(false)} data-build="logo">
          <Image src="/profile-icon.png" alt="" width={32} height={32} className={styles.avatar} />
          <span>Pigiazza</span>
        </a>

        <nav className={styles.links} aria-label={t.nav.label}>
          {links.map(({ key, id, Icon }) => (
            <a
              key={key}
              href={`#${id}`}
              className={styles.link}
              data-build="a"
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon aria-hidden="true" />
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className={styles.side}>
          <LangMenu />
          <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={styles.cta} data-build="button" data-magnetic>
            {t.nav.fiverr}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className={styles.burger}
            data-build="menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.sheet} inert={!open}>
        {links.map(({ key, id, Icon }, i) => (
          <a
            key={key}
            href={`#${id}`}
            className={styles.sheetLink}
            style={{ '--i': i } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <Icon aria-hidden="true" />
            {t.nav[key]}
          </a>
        ))}
      </div>
    </header>
  );
}
