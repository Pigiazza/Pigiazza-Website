'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Site-wide motion: smooth inertial scrolling (mouse wheel only, touch stays
 * native) and soft reveals for every [data-reveal] element as it enters the view.
 */
export function Motion() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = reduced ? null : new Lenis({ lerp: 0.09, autoRaf: true, anchors: true });

    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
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
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
