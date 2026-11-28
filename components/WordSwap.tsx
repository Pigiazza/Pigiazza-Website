'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import styles from './WordSwap.module.css';

const INTERVAL = 2600;

/**
 * Cycles through words: the old one slides up and out, the new one rises in,
 * and the slot eases to the new word's width so the line never jumps.
 */
export function WordSwap({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const measure = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    setIndex(0);
    setPrev(null);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => {
        setPrev(i);
        return (i + 1) % words.length;
      });
    }, INTERVAL);
    return () => clearInterval(id);
  }, [words]);

  useLayoutEffect(() => {
    const el = measure.current[index];
    if (el) setWidth(el.getBoundingClientRect().width);
  }, [index, words]);

  return (
    <span className={styles.slot} style={width ? { width } : undefined}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          ref={(el) => {
            measure.current[i] = el;
          }}
          className={styles.word}
          data-state={i === index ? 'in' : i === prev ? 'out' : 'idle'}
          aria-hidden="true"
        >
          {w}
        </span>
      ))}
    </span>
  );
}
