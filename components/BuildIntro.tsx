'use client';

import { useEffect, useRef } from 'react';
import styles from './BuildIntro.module.css';

/**
 * Opening sequence: the page builds itself, like a multiplayer design file.
 * A crew of named cursors flies in from the edges. Each one grabs the next
 * free piece of the page (a link, a button, a chip, the title), drags out a
 * selection box with handles, a tag and its size, and clicks: the real element
 * pops in and the box fades. Then the cursor moves on to its next piece.
 *
 * Targets are any element with `data-build="<tag>"`, built top to bottom.
 * Elements with `data-build-self` run their own entrance (CSS) once built;
 * every other target gets a small pop from here.
 */

const CREW = [
  { name: 'Steve', color: '#60a5fa' },
  { name: 'Alex', color: '#fb923c' },
  { name: 'Creeper', color: '#4ade80' },
  { name: 'Enderman', color: '#c084fc' },
  { name: 'Allay', color: '#22d3ee' },
  { name: 'Villager', color: '#facc15' },
  { name: 'Herobrine', color: '#f472b6' },
  { name: 'Pigiazza', color: '#f59e0b' },
];

const ARRIVE = 650; // crew flies in from the edges
const STAGGER = 110; // earliest gap between two jobs starting
const FLY = 460; // to the top-left corner of the next piece
const DRAW = 440; // dragging the box out
const REST = 70; // tiny pause after the click before moving on
const FADE = 420;
const MORPH = 300; // wireframe turns into the element's real shape and colour
const SWARM = 64; // cursors that form each stat icon
const SWARM_FLY = 700;
const SWARM_HOLD = 450;
const SWARM_LAST_HOLD = 1000;
const LEAVE = 650;

const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

/** Figma-style pointer: rounded arrow, coloured fill, white outline. */
const CURSOR_SVG =
  '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M3.2 2.6c0-.7.8-1.1 1.4-.7l13 9.3c.6.4.4 1.4-.4 1.5l-5.5.9 3 6.1c.3.6 0 1.2-.5 1.5l-1.6.8c-.6.3-1.2 0-1.5-.5l-3-6.1-3.9 3.9c-.5.5-1.4.2-1.4-.6z" fill="currentColor" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

type Pt = { x: number; y: number };
const tr = (p: Pt) => `translate(${p.x}px, ${p.y}px)`;

/** Box around what's actually visible inside a text block, not its full width. */
function contentRect(el: HTMLElement) {
  let l = Infinity;
  let t = Infinity;
  let r = -Infinity;
  let b = -Infinity;
  for (const child of el.children) {
    const c = child.getBoundingClientRect();
    if (c.width < 2 || c.height < 2) continue;
    l = Math.min(l, c.left);
    t = Math.min(t, c.top);
    r = Math.max(r, c.right);
    b = Math.max(b, c.bottom);
  }
  if (r === -Infinity) return el.getBoundingClientRect();
  return { left: l, top: t, width: r - l, height: b - t };
}

/** How long the "typing" reveal of an element takes, from how much text it has. */
const typeTime = (el: HTMLElement) => Math.min(700, Math.max(260, (el.textContent?.trim().length ?? 0) * 30));

function build(el: HTMLElement, typed: boolean) {
  if (el.hasAttribute('data-built')) return;
  el.setAttribute('data-built', '');
  el.dispatchEvent(new Event('built'));
  // The element is uncovered left to right in little jumps, like text being typed onto it.
  if (typed && !el.hasAttribute('data-build-self')) {
    const chars = Math.max(4, Math.min(18, el.textContent?.trim().length ?? 8));
    el.animate([{ clipPath: 'inset(-2px 100% -2px -2px)' }, { clipPath: 'inset(-2px -2px -2px -2px)' }], {
      duration: typeTime(el),
      easing: `steps(${chars}, end)`,
    });
  }
}

function markAll() {
  document.querySelectorAll<HTMLElement>('[data-build]').forEach((el) => build(el, false));
  document.querySelectorAll('[data-swarm]').forEach((el) => {
    if (el.hasAttribute('data-swarmed')) return;
    el.setAttribute('data-swarmed', '');
    el.dispatchEvent(new Event('swarmed'));
  });
}

/**
 * `n` points that draw an SVG icon as a solid shape, in viewport coordinates.
 * The first shape is the filled silhouette (star, coin, clock face): part of the
 * points trace its edge, the rest fill it on an even grid. Any further shapes are
 * the white details ($, clock hands): they get their own points, flagged `mark`,
 * and the fill leaves a gap around them so they stand out.
 */
function shapePoints(svg: SVGSVGElement, n: number): (Pt & { mark?: boolean })[] {
  const parts = [...svg.querySelectorAll<SVGGeometryElement>('path, circle, line, polyline, polygon, rect, ellipse')];
  const [body, ...marks] = parts;
  const toScreen = (el: SVGGeometryElement, x: number, y: number) => {
    const p = new DOMPoint(x, y).matrixTransform(el.getScreenCTM()!);
    return { x: p.x, y: p.y };
  };
  const along = (els: SVGGeometryElement[], count: number, mark?: boolean) => {
    const lens = els.map((e) => e.getTotalLength());
    const total = lens.reduce((a, b) => a + b, 0);
    const out: (Pt & { mark?: boolean })[] = [];
    for (let i = 0; i < count; i++) {
      let d = ((i + 0.5) / count) * total;
      let k = 0;
      while (k < els.length - 1 && d > lens[k]) d -= lens[k++];
      const q = els[k].getPointAtLength(Math.min(d, lens[k]));
      out.push({ ...toScreen(els[k], q.x, q.y), mark });
    }
    return out;
  };

  const markCount = marks.length ? Math.round(n * 0.3) : 0;
  const edgeCount = Math.round((n - markCount) * 0.5);
  const want = n - markCount - edgeCount;
  const pts = [...along([body], edgeCount), ...(markCount ? along(marks, markCount, true) : [])];

  // Inside: shrink a grid until enough cells fall in the fill (and away from the
  // details), then take an even subset.
  const bb = body.getBBox();
  const gap = 2.2; // svg units of empty space kept around each detail line
  const nearMark = (x: number, y: number) =>
    marks.some((mk) => {
      const l = mk.getTotalLength();
      for (let d = 0; d <= l; d += 0.5) {
        const q = mk.getPointAtLength(d);
        if (Math.hypot(q.x - x, q.y - y) < gap) return true;
      }
      return false;
    });
  let inside: Pt[] = [];
  for (let step = Math.max(bb.width, bb.height) / 4; step > 0.3; step *= 0.85) {
    inside = [];
    for (let y = bb.y + step / 2; y < bb.y + bb.height; y += step) {
      for (let x = bb.x + step / 2; x < bb.x + bb.width; x += step) {
        if (!body.isPointInFill(new DOMPoint(x, y))) continue;
        if (Math.hypot(...edgeDist(body, x, y)) < step * 0.6) continue; // the edge points cover the rim
        if (nearMark(x, y)) continue;
        inside.push({ x, y });
      }
    }
    if (inside.length >= want) break;
  }
  for (let i = 0; i < want && inside.length; i++) {
    const q = inside[Math.floor((i * inside.length) / want)];
    pts.push(toScreen(body, q.x, q.y));
  }
  return pts;
}

/** Offset from (x, y) to the nearest point on the shape's edge (coarse). */
function edgeDist(el: SVGGeometryElement, x: number, y: number): [number, number] {
  const l = el.getTotalLength();
  let best: [number, number] = [Infinity, 0];
  for (let d = 0; d <= l; d += l / 80) {
    const q = el.getPointAtLength(d);
    const v: [number, number] = [q.x - x, q.y - y];
    if (Math.hypot(...v) < Math.hypot(...best)) best = v;
  }
  return best;
}

export function BuildIntro() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = layer.current;
    if (!root) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Arriving mid-page (anchor link, restored scroll): don't make people wait.
    if (reduce || window.scrollY > 40) {
      markAll();
      root.remove();
      return;
    }

    let cancelled = false;
    // Dev only: `?intro=pause` freezes the sequence and exposes `__intro.seek(ms)`.
    const debug = process.env.NODE_ENV !== 'production' && location.search.includes('intro=pause');
    // Whatever happens, never leave the page unbuilt.
    const safety = debug ? 0 : window.setTimeout(markAll, 15000);
    // Steps run on the animation timeline (not setTimeout) so they stay in sync with the motion.
    const at = (ms: number, fn: () => void) => {
      root.animate([], { duration: ms }).onfinish = fn;
    };

    document.fonts.ready.then(() => {
      if (cancelled) return;
      const sx = window.scrollX;
      const sy = window.scrollY;

      // Everything visible in the first screen, top to bottom, left to right.
      const targets = [...document.querySelectorAll<HTMLElement>('[data-build]')]
        .map((el) => {
          const r = el.dataset.buildFit === 'content' ? contentRect(el) : el.getBoundingClientRect();
          return { el, r };
        })
        .filter(({ r }) => r.width > 0 && r.height > 0 && r.top < innerHeight && r.top + r.height > 0)
        .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);

      const W = innerWidth;
      const H = innerHeight;
      const center = { x: sx + W / 2, y: sy + H / 2 };

      // Crew: arrive from all around the screen into a loose ring in the middle.
      const crewCount = Math.min(CREW.length, Math.max(4, Math.ceil(targets.length / 2)));
      const crew = CREW.slice(0, crewCount).map((c, i) => {
        const el = document.createElement('div');
        el.className = styles.cursor;
        el.style.color = c.color;
        el.innerHTML = `${CURSOR_SVG}<span class="${styles.tag}" style="background:${c.color}">${c.name}</span>`;
        root.appendChild(el);
        const ang = (i / crewCount) * Math.PI * 2 - Math.PI / 2;
        const from = { x: center.x + Math.cos(ang) * W * 0.75, y: center.y + Math.sin(ang) * H * 0.75 };
        const home = { x: center.x + Math.cos(ang) * Math.min(90, W * 0.18), y: center.y + Math.sin(ang) * 50 };
        el.animate(
          [
            { transform: tr(from), opacity: 0 },
            { transform: tr(home), opacity: 1 },
          ],
          { duration: ARRIVE, delay: i * 35, easing: OUT, fill: 'forwards' },
        );
        return { el, svg: el.querySelector('svg')!, color: c.color, pos: home, free: ARRIVE * 0.8 + i * 35 };
      });

      let end = 0;

      targets.forEach(({ el: target, r }, k) => {
        const pad = 5;
        const box = { x: sx + r.left - pad, y: sy + r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
        const tl = { x: box.x, y: box.y };
        const br = { x: box.x + box.w, y: box.y + box.h };

        // The cursor that's free first; ties go to whoever is closest.
        const earliest = Math.min(...crew.map((c) => c.free));
        const c = crew
          .filter((m) => m.free <= earliest + 120)
          .sort((a, b) => Math.hypot(a.pos.x - tl.x, a.pos.y - tl.y) - Math.hypot(b.pos.x - tl.x, b.pos.y - tl.y))[0];
        const t0 = Math.max(ARRIVE * 0.6 + k * STAGGER, c.free);
        const click = t0 + FLY + DRAW;

        // Fly to the corner, then drag to the opposite one. Each segment is its own
        // animation; `fill: forwards` keeps the cursor where the last one left it.
        c.el.animate([{ transform: tr(c.pos) }, { transform: tr(tl) }], {
          duration: FLY,
          delay: t0,
          easing: IN_OUT,
          fill: 'forwards',
        });
        c.el.animate([{ transform: tr(tl) }, { transform: tr(br) }], {
          duration: DRAW,
          delay: t0 + FLY,
          easing: OUT,
          fill: 'forwards',
        });
        // Mouse held down for the whole drag, released on the click.
        c.svg.animate(
          [
            { transform: 'scale(1)' },
            { transform: 'scale(0.84)', offset: 0.15 },
            { transform: 'scale(0.84)', offset: 0.85 },
            { transform: 'scale(1)' },
          ],
          { duration: DRAW + 140, delay: t0 + FLY - 60 },
        );
        c.pos = br;
        c.free = click + REST;

        // Selection box: grows from the grabbed corner, with handles, tag and size.
        const frame = document.createElement('div');
        // Too close to the top of the page for a tag above: tuck it inside the box.
        frame.className = box.y - sy < 26 ? `${styles.frame} ${styles.tight}` : styles.frame;
        frame.style.cssText = `left:${box.x}px;top:${box.y}px;--c:${c.color}`;
        frame.innerHTML =
          `<span class="${styles.label}">${target.dataset.build}</span>` +
          `<span class="${styles.size}">${Math.round(r.width)} × ${Math.round(r.height)}</span>` +
          '<i></i><i></i><i></i><i></i>';
        root.appendChild(frame);

        // Hidden (CSS) until the cursor grabs the corner, then visible until the fade.
        frame.animate([{ opacity: 1 }, { opacity: 1 }], { duration: DRAW, delay: t0 + FLY, fill: 'forwards' });
        frame.animate(
          [
            { width: '0px', height: '0px' },
            { width: `${box.w}px`, height: `${box.h}px` },
          ],
          { duration: DRAW, delay: t0 + FLY, easing: OUT, fill: 'forwards' },
        );
        frame.querySelector(`.${styles.size}`)!.animate(
          [
            { opacity: 0, transform: 'translate(-50%, 2px)' },
            { opacity: 1, transform: 'translate(-50%, 6px)' },
          ],
          { duration: 220, delay: t0 + FLY + DRAW * 0.5, easing: OUT, fill: 'forwards' },
        );

        // Click: the wireframe snaps onto the element's exact box, takes its corner
        // radius and colour, then the real element is typed in over it.
        const cs = getComputedStyle(target);
        const alpha = Number(cs.backgroundColor.match(/[\d.]+(?=\)$)/)?.[0] ?? (cs.backgroundColor.startsWith('rgb(') ? 1 : 0));
        const fill = cs.backgroundColor.startsWith('rgb(') || alpha > 0.02 ? cs.backgroundColor : `color-mix(in srgb, ${c.color} 16%, transparent)`;
        const radius = cs.borderTopLeftRadius || '0px';
        frame.animate(
          [
            {
              left: `${box.x}px`,
              top: `${box.y}px`,
              width: `${box.w}px`,
              height: `${box.h}px`,
              borderRadius: '0px',
              backgroundColor: `color-mix(in srgb, ${c.color} 6%, transparent)`,
            },
            {
              left: `${box.x + pad}px`,
              top: `${box.y + pad}px`,
              width: `${box.w - pad * 2}px`,
              height: `${box.h - pad * 2}px`,
              borderRadius: radius,
              backgroundColor: fill,
            },
          ],
          { duration: MORPH, delay: click, easing: OUT, fill: 'forwards' },
        );
        // Handles, tag and size let go of the box as it turns into the real thing.
        frame.querySelectorAll('span, i').forEach((part) =>
          part.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: click + 80, fill: 'forwards' }),
        );
        const ripple = document.createElement('span');
        ripple.className = styles.ripple;
        ripple.style.cssText = `left:${br.x}px;top:${br.y}px;--c:${c.color}`;
        root.appendChild(ripple);
        ripple.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.2)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
          ],
          { duration: 480, delay: click, easing: OUT },
        );
        const reveal = click + MORPH * 0.7;
        const typing = target.hasAttribute('data-build-self') ? FADE : typeTime(target);
        frame.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: typing + 120,
          delay: reveal,
          easing: 'ease-in',
          fill: 'forwards',
        });
        at(reveal, () => build(target, true));

        end = Math.max(end, reveal + typing + 200);
      });

      // Finale: the crew plus a swarm of extra cursors draw each stat icon with
      // their tips (star, then money, then clock), hold it, and fly away. Only then
      // do the real icons appear in the spots the cursors just traced.
      let leaveAt = Math.max(...crew.map((c) => c.free)) + 120;
      const icons = [...document.querySelectorAll<SVGSVGElement>('[data-swarm]')].filter((svg) => {
        const b = svg.getBoundingClientRect();
        return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight;
      });
      const all = [...crew];
      let revealAt = 0;
      if (icons.length) {
        const n = SWARM;
        // The named tags would clutter the shapes: they fold away.
        crew.forEach((c) =>
          c.el.querySelector('span')!.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 250,
            delay: leaveAt,
            fill: 'forwards',
          }),
        );
        // Extra, anonymous cursors join from the edges.
        for (let i = crew.length; i < n; i++) {
          const el = document.createElement('div');
          el.className = styles.cursor;
          const color = CREW[i % CREW.length].color;
          el.style.color = color;
          el.innerHTML = CURSOR_SVG;
          root.appendChild(el);
          const ang = Math.random() * Math.PI * 2;
          const from = { x: center.x + Math.cos(ang) * W * 0.8, y: center.y + Math.sin(ang) * H * 0.8 };
          el.animate([{ transform: tr(from), opacity: 0 }, { transform: tr(from), opacity: 1 }], {
            duration: 1,
            delay: leaveAt,
            fill: 'forwards',
          });
          all.push({ el, svg: el.querySelector('svg')!, color, pos: from, free: leaveAt });
        }

        // While they form shapes, the white outline turns a darker shade of their own
        // colour, so the icon reads as one solid colour.
        at(leaveAt, () => all.forEach((c) => c.el.classList.add(styles.swarming)));
        // Smaller arrows while they hold a shape, so the outline reads clearly.
        all.forEach((c) =>
          c.svg.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.5)' }], {
            duration: 400,
            delay: leaveAt,
            easing: OUT,
            fill: 'forwards',
          }),
        );

        let t = leaveAt;
        icons.forEach((icon, k) => {
          const pts = shapePoints(icon, n).map((p) => ({ x: p.x + sx, y: p.y + sy, mark: p.mark }));
          // Match cursors to points by angle around the shape, so paths don't cross much.
          const mid = pts.reduce((a, p) => ({ x: a.x + p.x / n, y: a.y + p.y / n }), { x: 0, y: 0 });
          const ang = (p: Pt) => Math.atan2(p.y - mid.y, p.x - mid.x);
          const sortedPts = [...pts].sort((a, b) => ang(a) - ang(b));
          const sortedCur = [...all].sort((a, b) => ang(a.pos) - ang(b.pos));
          // Every cursor turns the exact colour of the icon it's forming.
          const color = getComputedStyle(icon).fill;
          sortedCur.forEach((c, j) => {
            // The arrow hangs down-right of its tip: nudge so the arrows' bodies,
            // not their tips, land on the shape.
            const p = { x: sortedPts[j].x - 4, y: sortedPts[j].y - 5 };
            const tint = sortedPts[j].mark ? '#ffffff' : color;
            const delay = t + (j % 8) * 18;
            c.el.animate([{ transform: tr(c.pos) }, { transform: tr(p) }], {
              duration: SWARM_FLY,
              delay,
              easing: IN_OUT,
              fill: 'forwards',
            });
            // Set the colour when this cursor leaves for the shape (not with stacked
            // fill-forwards animations, which could leave the star in mixed colours).
            const el = c.el;
            at(delay, () => {
              el.style.transition = `color ${Math.round(SWARM_FLY * 0.6)}ms ease`;
              el.style.color = tint;
            });
            c.color = tint;
            c.pos = p;
          });
          t += SWARM_FLY + 150 + (k === icons.length - 1 ? SWARM_LAST_HOLD : SWARM_HOLD);
        });
        leaveAt = t;
        revealAt = leaveAt + LEAVE * 0.55;
        icons.forEach((icon, k) =>
          at(revealAt + k * 110, () => {
            icon.setAttribute('data-swarmed', '');
            icon.dispatchEvent(new Event('swarmed'));
            icon.animate(
              [
                { opacity: 0, transform: 'scale(0.7) rotate(-10deg)', filter: 'blur(6px)' },
                { opacity: 1, transform: 'none', filter: 'none' },
              ],
              { duration: 700, easing: OUT },
            );
          }),
        );
      }

      // Job done: everyone drifts off the screen the way they came.
      all.forEach((c, i) => {
        const out = {
          x: c.pos.x + (c.pos.x < center.x ? -1 : 1) * (W * 0.35 + 60),
          y: c.pos.y + (i % 2 ? 1 : -1) * 80,
        };
        c.el.animate(
          [
            { transform: tr(c.pos), opacity: 1 },
            { transform: tr(out), opacity: 0 },
          ],
          { duration: LEAVE, delay: leaveAt + (i % 8) * 30, easing: 'cubic-bezier(0.55, 0, 1, 0.45)', fill: 'forwards' },
        );
      });
      end = Math.max(end, leaveAt + LEAVE + 8 * 30, revealAt + icons.length * 110 + 700) + 100;

      at(end, () => {
        clearTimeout(safety);
        markAll();
        root.remove();
      });

      if (debug) {
        const all = root.getAnimations({ subtree: true });
        all.forEach((a) => a.pause());
        (window as unknown as { __intro: unknown }).__intro = {
          end,
          seek: (t: number) => all.forEach((a) => (a.currentTime = t)),
        };
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(safety);
      root.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      root.replaceChildren();
    };
  }, []);

  return <div ref={layer} className={styles.layer} aria-hidden="true" />;
}
