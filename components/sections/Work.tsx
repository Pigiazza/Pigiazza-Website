'use client';

import Image from 'next/image';
import { CircleCheck, Quote, Star } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { projects, type Scores } from '@/lib/projects';
import styles from './Work.module.css';

const stack = [
  { name: 'Java', src: '/tech/java.webp' },
  { name: 'Gradle', src: '/tech/gradle.webp' },
  { name: 'Git', src: '/tech/git.webp' },
];

function Stars({ n, label }: { n: number; label?: string }) {
  return (
    <span className={styles.stars} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} data-on={i < n} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Work() {
  const { t } = useI18n();
  const scoreKeys = Object.keys(t.work.scores) as (keyof Scores)[];

  return (
    <section id="work" className={styles.work}>
      <header className={styles.head} data-reveal>
        <h2 className={styles.heading}>{t.work.heading}</h2>
        <p className={styles.sub}>{t.work.sub}</p>
      </header>

      <div className={styles.timeline}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.beam} />
        </span>

        {projects.map((p) => {
          const copy = t.work.items[p.id];
          return (
            <article key={p.id} className={styles.entry}>
              <div className={styles.side}>
                <span className={styles.dot} aria-hidden="true" />
                <p className={styles.kind}>{copy.kind}</p>
                <h3 className={styles.title}>{copy.title}</h3>
                <p className={styles.target}>{copy.target}</p>
              </div>

              <div className={styles.content}>
                <ul className={styles.stack} data-reveal>
                  {stack.map((s) => (
                    <li key={s.name} title={s.name}>
                      <Image src={s.src} alt={s.name} width={28} height={28} />
                    </li>
                  ))}
                </ul>

                <p className={styles.body} data-reveal>
                  {copy.body}
                </p>

                {p.image && (
                  <figure className={styles.media} data-reveal="scale">
                    <Image src={p.image} alt={t.work.imageAlt} width={640} height={640} sizes="(min-width: 900px) 400px, 90vw" />
                  </figure>
                )}

                <ul className={styles.points} data-reveal>
                  {copy.points.map((point) => (
                    <li key={point}>
                      <CircleCheck aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <figure className={styles.review} data-reveal>
                  <Quote className={styles.quoteMark} aria-hidden="true" />
                  <Stars n={p.stars} label={t.work.stars} />
                  <blockquote className={styles.quote}>
                    <p>“{copy.review}”</p>
                  </blockquote>
                  <figcaption className={styles.cite}>— {t.work.reviewFrom}</figcaption>
                  <dl className={styles.scores}>
                    {scoreKeys.map((k) => (
                      <div key={k}>
                        <dt>{t.work.scores[k]}</dt>
                        <dd>
                          <Stars n={p.scores[k]} />
                          <span>{p.scores[k]}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </figure>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
