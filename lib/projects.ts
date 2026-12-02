export type ProjectId = 'blockbuster' | 'hugMarry' | 'createRaw';
export type ProjectGroup = 'port' | 'addon';
export type Project = {
  id: ProjectId;
  group: ProjectGroup;
  /** Screenshot, or the two ends of the port when there is none. */
  image?: string;
  port?: [string, string];
  stars: number;
};

// Fiverr commissions, newest first inside each group.
export const projects: Project[] = [
  { id: 'blockbuster', group: 'port', port: ['Fabric', 'Forge'], stars: 5 },
  { id: 'hugMarry', group: 'port', port: ['1.21.1', '1.20'], stars: 5 },
  { id: 'createRaw', group: 'addon', image: '/projects/create-raw.webp', stars: 5 },
];
