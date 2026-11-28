'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { WordSwap } from '../WordSwap';
import { useI18n } from '@/lib/i18n';
import { FIVERR_PROFILE } from '@/lib/services';
import styles from './Hero.module.css';

const NAME = 'PIGIAZZA';
const VB = { x: 85, y: 22, w: 830, h: 140 };

/**
 * Moves the spotlight that reveals the gradient outline. Follows the cursor
 * when there is one; otherwise it sweeps slowly across the name on its own.
 */
function useSpotlight(svgRef: React.RefObject<SVGSVGElement | null>, gradRef: React.RefObject<SVGRadialGradientElement | null>) {
  useEffect(() => {
    const svg = svgRef.current;
    const grad = gradRef.current;
    if (!svg || !grad) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      grad.setAttribute('r', '2000');
      return;
    }

    const target = { x: 50, y: 50 };
    const pos = { x: -30, y: 50 };
    let hovering = false;
    let frame = 0;
    let t0 = performance.now();

    const tick = (now: number) => {
      if (!hovering) {
        // Auto sweep, left to right, every 5s.
        const p = ((now - t0) % 5000) / 5000;
        target.x = -30 + p * 160;
        target.y = 50;
      }
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      // Percent of the visible frame -> SVG user units (viewBox 85 22 830 140).
      grad.setAttribute('cx', String(VB.x + (pos.x / 100) * VB.w));
      grad.setAttribute('cy', String(VB.y + (pos.y / 100) * VB.h));
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      hovering = true;
      target.x = ((e.clientX - r.left) / r.width) * 100;
      target.y = ((e.clientY - r.top) / r.height) * 100;
    };
    const leave = () => {
      hovering = false;
      t0 = performance.now() - 5000 * ((pos.x + 30) / 160);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(svg);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      svg.removeEventListener('pointermove', move);
      svg.removeEventListener('pointerleave', leave);
    };
  }, [svgRef, gradRef]);
}

export function Hero() {
  const { t } = useI18n();
  const svg = useRef<SVGSVGElement>(null);
  const spot = useRef<SVGRadialGradientElement>(null);
  useSpotlight(svg, spot);

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <h1 className={styles.title}>
        <span className="sr-only">Pigiazza</span>
        <svg ref={svg} className={styles.name} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} aria-hidden="true">
          <defs>
            <linearGradient id="nameGradient" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="920" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="30%" stopColor="#f97316" />
              <stop offset="65%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <radialGradient ref={spot} id="nameSpot" gradientUnits="userSpaceOnUse" r="190" cx="-160" cy="92">
              <stop offset="0%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </radialGradient>
            <mask id="nameMask">
              <rect x="0" y="0" width="1000" height="200" fill="url(#nameSpot)" />
            </mask>
          </defs>
          <text x="500" y="97" textAnchor="middle" dominantBaseline="middle" className={styles.base}>
            {NAME}
          </text>
          <text x="500" y="97" textAnchor="middle" dominantBaseline="middle" className={styles.draw}>
            {NAME}
          </text>
          <text
            x="500"
            y="97"
            textAnchor="middle"
            dominantBaseline="middle"
            className={styles.lit}
            mask="url(#nameMask)"
          >
            {NAME}
          </text>
          {/* Solid fill on top hides the inner half of every stroke, so the
              overlapping contours inside the letters never show. */}
          <text x="500" y="97" textAnchor="middle" dominantBaseline="middle" className={styles.cover}>
            {NAME}
          </text>
        </svg>
      </h1>

      <p className={styles.role}>
        {t.hero.pre} <WordSwap words={t.hero.words} />
        <br />
        {t.hero.post}
      </p>

      <a href={FIVERR_PROFILE} target="_blank" rel="noopener noreferrer" className={styles.cta}>
        <span>{t.hero.cta}</span>
        <ArrowUpRight aria-hidden="true" />
      </a>

      <a href="#about" className={styles.scroll} aria-label={t.hero.scroll}>
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
