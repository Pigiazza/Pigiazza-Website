'use client';

import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <main
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeContent: 'center',
        justifyItems: 'center',
        gap: 'var(--s-5)',
        padding: 'var(--gutter)',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: 'clamp(5rem, 3rem + 10vw, 10rem)', color: 'var(--ink-mute)' }}>404</h1>
      <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--step-1)' }}>{t.notFound.title}</p>
      <a
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 20px',
          borderRadius: 'var(--r-pill)',
          background: 'var(--tile)',
          boxShadow: '0 0 0 1px var(--line-strong)',
          fontWeight: 600,
        }}
      >
        <ArrowLeft aria-hidden="true" style={{ width: 16, height: 16 }} />
        {t.notFound.back}
      </a>
    </main>
  );
}
