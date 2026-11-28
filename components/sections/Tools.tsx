'use client';

import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import styles from './Tools.module.css';

const tools = [
  { name: 'Java', src: '/tech/java.webp' },
  { name: 'Kotlin', src: '/tech/kotlin.webp' },
  { name: 'Gradle', src: '/tech/gradle.webp' },
  { name: 'Fabric', src: '/tech/fabric.webp' },
  { name: 'NeoForge', src: '/tech/neoforge.webp' },
  { name: 'Quilt', src: '/tech/quilt.webp' },
  { name: 'Git', src: '/tech/git.webp' },
  { name: 'GitHub', src: '/github.png' },
  { name: 'Modrinth', src: '/modrinth.png' },
  { name: 'Fiverr', src: '/fiverr.jpg' },
];

export function Tools() {
  const { t } = useI18n();
  return (
    <section id="tools" className={styles.tools}>
      <h2 className={styles.heading} data-reveal>
        {t.tools.heading}
      </h2>
      <ul className={styles.grid}>
        {tools.map((tool, i) => (
          <li key={tool.name} data-reveal="scale" style={{ '--rd': `${(i % 5) * 70 + Math.floor(i / 5) * 90}ms` } as React.CSSProperties}>
            <div className={styles.tile}>
              <span className={styles.logo}>
                <Image src={tool.src} alt="" width={40} height={40} />
              </span>
              <span className={styles.name}>{tool.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
