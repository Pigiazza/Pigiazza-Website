'use client';

import Image from 'next/image';
import { Database, Gamepad2, Pickaxe, Wrench } from 'lucide-react';
import {
  siBlender,
  siClaude,
  siGit,
  siGithub,
  siGradle,
  siIntellijidea,
  siKotlin,
  siModrinth,
  siMongodb,
  siMysql,
  siPostgresql,
  siRedis,
  siSpigotmc,
  siSqlite,
  siSteam,
  siUnity,
} from 'simple-icons';
import { SplitWords } from '../SplitWords';
import { useI18n } from '@/lib/i18n';
import styles from './Tools.module.css';

/** Fiverr's "fi" mark; simple-icons only has the full wordmark, unreadable at this size. */
const FIVERR_FI =
  'M7.52 18.86V8.08c0-2.09 1.66-3.55 3.99-3.55h2.42v2.75h-2.06c-.73 0-1.1.44-1.1 1.17v.42h6.47v9.99h-3.26v-7.27h-3.21v7.27zM5.63 8.87h1.89v2.72H5.63z';

type Tool = { name: string; brand: string; scale?: number } & (
  | { src: string; pixel?: boolean }
  | { path: string; color: string; box?: string }
  | { csharp: true }
);

// Official marks. Brands that are near-black get their lighter official tint so they read on the dark tiles.
const GROUPS: { id: 'minecraft' | 'game' | 'data' | 'workflow'; tools: Tool[] }[] = [
  {
    id: 'minecraft',
    tools: [
      { name: 'Java', src: '/tech/java.webp', scale: 1.35, brand: '#f89820' },
      { name: 'Kotlin', path: siKotlin.path, color: '#a97bff', brand: '#a97bff' },
      { name: 'Gradle', path: siGradle.path, color: '#ffffff', brand: '#02a5a5' },
      { name: 'Fabric', src: '/tech/fabric.webp', pixel: true, brand: '#dbd0b4' },
      { name: 'NeoForge', src: '/tech/neoforge.svg', brand: '#e3772f' },
      { name: 'Quilt', src: '/tech/quilt.webp', brand: '#9b6bff' },
      { name: 'Spigot', path: siSpigotmc.path, color: '#ed8106', brand: '#ed8106' },
      { name: 'Modrinth', path: siModrinth.path, color: '#1bd96a', brand: '#1bd96a' },
    ],
  },
  {
    id: 'game',
    tools: [
      { name: 'Unity', path: siUnity.path, color: '#ffffff', brand: '#ffffff' },
      { name: 'C#', csharp: true, brand: '#9b4f96' },
      { name: 'Blender', path: siBlender.path, color: '#e87d0d', brand: '#e87d0d' },
      { name: 'Steam', path: siSteam.path, color: '#ffffff', brand: '#66c0f4' },
    ],
  },
  {
    id: 'data',
    tools: [
      { name: 'MySQL', path: siMysql.path, color: '#5d9bd1', brand: '#4479a1' },
      { name: 'Postgres', path: siPostgresql.path, color: '#6c95e6', brand: '#4169e1' },
      { name: 'SQLite', path: siSqlite.path, color: '#4fb0e0', brand: '#0f80cc' },
      { name: 'MongoDB', path: siMongodb.path, color: '#00ed64', brand: '#00ed64' },
      { name: 'Redis', path: siRedis.path, color: '#ff4438', brand: '#ff4438' },
    ],
  },
  {
    id: 'workflow',
    tools: [
      { name: 'Git', path: siGit.path, color: '#f05032', brand: '#f05032' },
      { name: 'GitHub', path: siGithub.path, color: '#ffffff', brand: '#ffffff' },
      { name: 'IntelliJ', path: siIntellijidea.path, color: '#fe2857', brand: '#fe2857' },
      { name: 'Claude', path: siClaude.path, color: '#d97757', brand: '#d97757' },
      { name: 'Fiverr', path: FIVERR_FI, color: '#1dbf73', box: '4.6 4 15 15', brand: '#1dbf73' },
    ],
  },
];

const GROUP_ICON = { minecraft: Pickaxe, game: Gamepad2, data: Database, workflow: Wrench } as const;

/** The C# mark: Microsoft's purple hexagon with the white C#. */
function CSharp({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1.2 21.4 6.6v10.8L12 22.8l-9.4-5.4V6.6z" fill="#68217a" />
      <path d="M12 1.2 21.4 6.6 12 12 2.6 6.6z" fill="#9b4f96" />
      <path d="M21.4 6.6v10.8L12 22.8V12z" fill="#53195f" />
      <path
        d="M11.6 15.7a3.7 3.7 0 1 1 0-7.4c1.3 0 2.4.6 3.1 1.6l-1.5.9a1.9 1.9 0 1 0 0 2.4l1.5.9a3.7 3.7 0 0 1-3.1 1.6zM15.3 10h.7v.8h.7V10h.7v.8h.7v.7h-.7v.7h.7v.7h-.7v.8h-.7v-.8h-.7v.8h-.7v-.8h-.7v-.7h.7v-.7h-.7v-.7h.7zm.7 1.5v.7h.7v-.7z"
        fill="#fff"
      />
    </svg>
  );
}

export function Tools() {
  const { t } = useI18n();
  return (
    <section id="tools" className={styles.tools}>
      <header className={styles.head}>
        <h2 className={`${styles.heading} display`} data-reveal="words">
          <SplitWords text={t.tools.heading} />
        </h2>
        <p className={styles.sub} data-reveal>
          {t.tools.sub}
        </p>
      </header>
      <div className={styles.groups}>
        {GROUPS.map((g, gi) => {
          const Icon = GROUP_ICON[g.id];
          return (
          <section
            key={g.id}
            className={styles.group}
            data-group={g.id}
            data-reveal
            data-spot
            style={{ '--rd': `${gi * 90}ms` } as React.CSSProperties}
            aria-labelledby={`tools-${g.id}`}
          >
            <header className={styles.groupHead}>
              <span className={styles.node} aria-hidden="true">
                <Icon />
              </span>
              <h3 id={`tools-${g.id}`} className={styles.groupTitle}>
                {t.tools.groups[g.id]}
              </h3>
              <span className={styles.count}>{String(g.tools.length).padStart(2, '0')}</span>
            </header>
            <ul className={styles.grid}>
              {g.tools.map((tool, i) => (
                <li
                  key={tool.name}
                  className={styles.item}
                  style={{ '--brand': tool.brand, '--i': i } as React.CSSProperties}
                >
                  <div className={styles.tile} data-tilt="14">
                    {'src' in tool ? (
                      <Image
                        src={tool.src}
                        alt=""
                        width={56}
                        height={56}
                        className={styles.logo}
                        style={tool.scale ? { scale: String(tool.scale) } : undefined}
                        data-pixel={tool.pixel || undefined}
                      />
                    ) : 'csharp' in tool ? (
                      <CSharp className={styles.logo} />
                    ) : (
                      <svg viewBox={tool.box ?? '0 0 24 24'} className={styles.logo} aria-hidden="true">
                        <path d={tool.path} fill={tool.color} />
                      </svg>
                    )}
                  </div>
                  <span className={styles.name}>{tool.name}</span>
                </li>
              ))}
            </ul>
          </section>
          );
        })}
      </div>
    </section>
  );
}
