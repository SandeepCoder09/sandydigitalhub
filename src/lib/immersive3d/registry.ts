export type SceneVariant =
  | 'universe'
  | 'game'
  | 'project'
  | 'tools'
  | 'learning'
  | 'reading'
  | 'workshop';

export interface GameVisualAsset {
  slug: string;
  model:
    | 'signal-ring'
    | 'memory-grid'
    | 'number-cubes'
    | 'sequence-core'
    | 'anomaly-cluster'
    | 'pair-cards';
  iconShape: string;
  coverScene: string;
  backgroundScene: string;
  motion: string;
  accent: string;
  secondary: string;
}

/** Procedural 3D art direction calibrated to the Purple + White + Obsidian palette. */
export const GAME_VISUAL_ASSETS: Record<string, GameVisualAsset> = {
  'reaction-rush': {
    slug: 'reaction-rush',
    model: 'signal-ring',
    iconShape: 'pulse prism',
    coverScene: 'signal chamber',
    backgroundScene: 'obsidian timing ring',
    motion: 'A lavender signal core orbits a rotating precision ring.',
    accent: '#A78BFA',
    secondary: '#FFFFFF',
  },
  'memory-matrix': {
    slug: 'memory-matrix',
    model: 'memory-grid',
    iconShape: 'lit matrix tile',
    coverScene: 'memory lattice',
    backgroundScene: 'violet coordinate chamber',
    motion: 'Spatial tiles illuminate in a clean geometric pattern.',
    accent: '#8B5CF6',
    secondary: '#EDE7FF',
  },
  'number-sprint': {
    slug: 'number-sprint',
    model: 'number-cubes',
    iconShape: 'stacked number cubes',
    coverScene: 'velocity board',
    backgroundScene: 'deep violet sprint lane',
    motion: 'Numbered obsidian cubes form an ascending trajectory.',
    accent: '#A78BFA',
    secondary: '#5B21B6',
  },
  'pattern-detective': {
    slug: 'pattern-detective',
    model: 'sequence-core',
    iconShape: 'transforming polyhedron',
    coverScene: 'sequence chamber',
    backgroundScene: 'royal indigo rule space',
    motion: 'Geometric tokens orbit a faceted violet rule core.',
    accent: '#C4B5FD',
    secondary: '#8B5CF6',
  },
  'odd-one-out': {
    slug: 'odd-one-out',
    model: 'anomaly-cluster',
    iconShape: 'distinct crystal glyph',
    coverScene: 'perception array',
    backgroundScene: 'graphite scanning field',
    motion: 'One luminous ivory crystal breaks symmetry in the cluster.',
    accent: '#8B5CF6',
    secondary: '#FFFFFF',
  },
  'memory-match': {
    slug: 'memory-match',
    model: 'pair-cards',
    iconShape: 'paired glyph tiles',
    coverScene: 'pair gallery',
    backgroundScene: 'soft lavender deck',
    motion: 'Paired obsidian cards angle toward the viewer.',
    accent: '#A78BFA',
    secondary: '#EDE7FF',
  },
};

export const PROJECT_SCENE_ACCENTS: Record<
  string,
  { accent: string; secondary: string }
> = {
  arena: { accent: '#8B5CF6', secondary: '#EDE7FF' },
  community: { accent: '#A78BFA', secondary: '#5B21B6' },
  finance: { accent: '#C4B5FD', secondary: '#8B5CF6' },
  learning: { accent: '#A78BFA', secondary: '#FFFFFF' },
  portfolio: { accent: '#8B5CF6', secondary: '#DDD6FE' },
  universe: { accent: '#8B5CF6', secondary: '#A78BFA' },
};

export function getGameVisualAsset(slug: string): GameVisualAsset {
  return GAME_VISUAL_ASSETS[slug] ?? GAME_VISUAL_ASSETS['reaction-rush'];
}
