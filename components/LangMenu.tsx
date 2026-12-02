'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { LANGS, useI18n } from '@/lib/i18n';
import styles from './LangMenu.module.css';

/** Language picker: a pill button that opens a small list of the five languages. */
export function LangMenu() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    // Focus the current language so arrow keys start from there.
    listRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])];
        const i = items.indexOf(document.activeElement as HTMLButtonElement);
        const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next]?.focus();
      }
    };
    addEventListener('pointerdown', onDown);
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('pointerdown', onDown);
      removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.wrap} data-open={open || undefined}>
      <button
        type="button"
        className={styles.trigger}
        data-build="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t.toggles.lang}: ${LANGS.find((l) => l.code === lang)?.name}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Languages aria-hidden="true" />
        <span>{lang.toUpperCase()}</span>
        <ChevronDown className={styles.chevron} aria-hidden="true" />
      </button>

      <ul ref={listRef} className={styles.menu} role="menu" aria-label={t.toggles.lang} inert={!open}>
        {LANGS.map(({ code, name }, i) => (
          <li key={code} role="none" style={{ '--i': i } as React.CSSProperties}>
            <button
              type="button"
              role="menuitemradio"
              aria-checked={code === lang}
              lang={code}
              className={styles.item}
              onClick={() => {
                setLang(code);
                setOpen(false);
              }}
            >
              <span className={styles.code}>{code.toUpperCase()}</span>
              <span className={styles.name}>{name}</span>
              <Check className={styles.check} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
