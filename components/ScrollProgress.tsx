'use client';

import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

/** A thin gradient bar along the top of the screen that fills as you scroll the page. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let id = 0;
    const update = () => {
      id = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!id) id = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(id);
    };
  }, []);
  return <div ref={ref} className={styles.bar} aria-hidden="true" />;
}
