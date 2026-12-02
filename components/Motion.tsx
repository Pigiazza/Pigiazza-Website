'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Site-wide motion: smooth inertial scrolling (mouse wheel only, touch stays
 * native) and soft reveals for every [data-reveal] element as it enters the view.
 * Elements added later (language switch, client re-renders) are picked up too,
 * so nothing can stay stuck invisible.
 */
/**
 * Pointer effects for the whole page, one listener for everything (fine pointers only):
 * - [data-spot]: a light follows the cursor (writes --mx/--my in px).
 * - [data-tilt]: the card leans towards the cursor in 3D (--tilt = max degrees, default 6).
 * - [data-magnetic]: the element is pulled a few px towards the cursor, then springs back.
 */
function pointerFx() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  let tilted: HTMLElement | null = null;
  let pulled: HTMLElement | null = null;
  let frame = 0;
  let last: PointerEvent | null = null;

  const release = (el: HTMLElement | null, kind: 'tilt' | 'pull') => {
    if (!el) return;
    el.style.transition = 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1)';
    el.style.transform = '';
    if (kind === 'tilt') el.removeAttribute('data-tilting');
  };

  const apply = () => {
    frame = 0;
    const e = last;
    if (!e) return;
    const target = e.target instanceof Element ? e.target : null;

    const spot = target?.closest<HTMLElement>('[data-spot]');
    if (spot) {
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    }

    const tilt = target?.closest<HTMLElement>('[data-tilt]') ?? null;
    if (tilt !== tilted) {
      release(tilted, 'tilt');
      tilted = tilt;
    }
    if (tilt) {
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const max = Number(tilt.dataset.tilt) || 6;
      tilt.setAttribute('data-tilting', '');
      tilt.style.transition = 'transform 0.25s cubic-bezier(0.23, 1, 0.32, 1)';
      tilt.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
    }

    const mag = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
    if (mag !== pulled) {
      release(pulled, 'pull');
      pulled = mag;
    }
    if (mag) {
      const r = mag.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      mag.style.transition = 'transform 0.2s cubic-bezier(0.23, 1, 0.32, 1)';
      mag.style.transform = `translate(${(dx * 0.25).toFixed(1)}px, ${(dy * 0.35).toFixed(1)}px)`;
    }
  };

  const move = (e: PointerEvent) => {
    last = e;
    if (!frame) frame = requestAnimationFrame(apply);
  };
  const leave = () => {
    release(tilted, 'tilt');
    release(pulled, 'pull');
    tilted = pulled = null;
  };
  document.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
  };
}

export function Motion() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = reduced ? null : new Lenis({ lerp: 0.09, autoRaf: true, anchors: { offset: -96 } });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-shown', '');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches('[data-reveal]:not([data-shown])')) io.observe(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const offPointer = reduced ? () => {} : pointerFx();

    return () => {
      offPointer();
      mo.disconnect();
      io.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
