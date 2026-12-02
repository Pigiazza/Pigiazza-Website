'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import styles from './OutlineName.module.css';

type Box = { x: number; y: number; w: number; h: number };

/**
 * The name as outlined capitals with a gradient stroke.
 * When `play` turns true, each letter's outline draws itself, one after another.
 * Once drawn, a spotlight makes the borders thick and bright where it passes:
 * it follows the cursor, and sweeps across the name by itself when there's none.
 * `onDone` fires when the last letter is drawn.
 */
export function OutlineName({ text, play, onDone }: { text: string; play: boolean; onDone?: () => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const spotRef = useRef<SVGRadialGradientElement>(null);
  const [drawn, setDrawn] = useState(false);
  // Tight viewBox around the real glyphs, so the word is centred by its ink.
  const [box, setBox] = useState<Box>({ x: 0, y: -150, w: 1000, h: 160 });

  useLayoutEffect(() => {
    const measure = () => {
      const b = textRef.current?.getBBox();
      if (b && b.width) setBox({ x: b.x - 8, y: b.y - 8, w: b.width + 16, h: b.height + 16 });
    };
    measure();
    document.fonts.ready.then(measure);
  }, [text]);

  // Spotlight: eases towards the cursor, or sweeps left to right every 5s on its own.
  useEffect(() => {
    const svg = svgRef.current;
    const spot = spotRef.current;
    if (!drawn || !svg || !spot) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spot.setAttribute('r', '4000');
      return;
    }
    const target = { x: -0.3, y: 0.5 };
    const pos = { x: -0.3, y: 0.5 };
    let hovering = false;
    let frame = 0;
    let t0 = performance.now();

    const tick = (now: number) => {
      if (!hovering) {
        const p = ((now - t0) % 5000) / 5000;
        target.x = -0.3 + p * 1.6;
        target.y = 0.5;
      }
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      spot.setAttribute('cx', String(box.x + pos.x * box.w));
      spot.setAttribute('cy', String(box.y + pos.y * box.h));
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      hovering = true;
      target.x = (e.clientX - r.left) / r.width;
      target.y = (e.clientY - r.top) / r.height;
    };
    const leave = () => {
      hovering = false;
      t0 = performance.now() - 5000 * ((pos.x + 0.3) / 1.6);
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
  }, [drawn, box]);

  const letters = [...text];
  return (
    <svg
      ref={svgRef}
      className={styles.svg}
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      data-play={play || undefined}
      data-drawn={drawn || undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="name-stroke" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f59e0b" />
          <stop offset="0.3" stopColor="#f97316" />
          <stop offset="0.65" stopColor="#ec4899" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <radialGradient ref={spotRef} id="name-spot" gradientUnits="userSpaceOnUse" r={box.h * 1.25} cx={box.x - box.w} cy="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="name-mask" maskUnits="userSpaceOnUse" x={box.x} y={box.y} width={box.w} height={box.h}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="url(#name-spot)" />
        </mask>
      </defs>

      {/* Thick, bright border, only visible inside the spotlight. Sits under the
          outline, whose dark fill hides its inner half. */}
      <text x="0" y="0" className={`${styles.text} ${styles.lit}`} mask="url(#name-mask)">
        {text}
      </text>

      <text ref={textRef} x="0" y="0" className={styles.text}>
        {letters.map((ch, i) => (
          <tspan
            key={i}
            style={{ '--i': i } as React.CSSProperties}
            onAnimationEnd={
              i === letters.length - 1
                ? (e) => {
                    if (!e.animationName.includes('draw')) return;
                    setDrawn(true);
                    onDone?.();
                  }
                : undefined
            }
          >
            {ch}
          </tspan>
        ))}
      </text>
    </svg>
  );
}
