/**
 * Core domain types for MIND ARENA & SANDY DIGITAL HUB platform modules.
 * Pure TypeScript definitions — strictly decoupled from React/UI rendering.
 */

export type MindArenaGameSlug =
  | 'reaction-rush'
  | 'memory-matrix'
  | 'number-sprint'
  | 'pattern-detective'
  | 'odd-one-out'
  | 'memory-match';

export type GameDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type PlatformModuleStatus = 'live' | 'coming-soon';

export interface PlatformModuleMeta {
  slug: string;
  title: string;
  tagline: string;
  status: PlatformModuleStatus;
  href: string;
}

export interface GameConfig {
  slug: MindArenaGameSlug;
  title: string;
  shortDescription: string;
  category: 'reflex' | 'memory' | 'speed' | 'logic' | 'perception';
  supportedDifficulties: GameDifficulty[];
  supportsPause: boolean;
  defaultDurationMs: number | null;
}

export interface GameSessionSeed {
  sessionId: string;
  gameSlug: MindArenaGameSlug;
  difficulty: GameDifficulty;
  seed: string;
  issuedAt: number;
  expiresAt: number;
  signature: string;
}

export interface GameResultPayload {
  sessionId: string;
  gameSlug: MindArenaGameSlug;
  difficulty: GameDifficulty;
  clientDurationMs: number;
  metrics: Record<string, number | boolean | string>;
}

export interface ValidatedScoreResult {
  valid: boolean;
  reason?: string;
  computedScore: number;
  accuracyPercent?: number;
}

export const FUTURE_EXPERIENCE_MODULES: PlatformModuleMeta[] = [
  {
    slug: 'explore-universe',
    title: 'Explore Universe',
    tagline: 'Interactive cosmic telemetry & space discovery simulations',
    status: 'coming-soon',
    href: '/explore#universe',
  },
  {
    slug: 'creative-studio',
    title: 'Creative Studio',
    tagline: 'Generative audio-visual synthesis & interactive design canvas',
    status: 'coming-soon',
    href: '/explore#creative-studio',
  },
  {
    slug: 'play-zone',
    title: 'Play Zone',
    tagline: 'Multiplayer arcade tournaments & seasonal community events',
    status: 'coming-soon',
    href: '/explore#play-zone',
  },
  {
    slug: 'digital-lab',
    title: 'Digital Lab',
    tagline: 'Interactive physics, algorithm & AI sandbox experiments',
    status: 'coming-soon',
    href: '/explore#digital-lab',
  },
  {
    slug: 'time-machine',
    title: 'Time Machine',
    tagline: 'Interactive historical timelines & cultural archives',
    status: 'coming-soon',
    href: '/explore#time-machine',
  },
  {
    slug: 'digital-playground',
    title: 'Digital Playground',
    tagline: 'Collaborative micro-worlds & creative toyboxes',
    status: 'coming-soon',
    href: '/explore#digital-playground',
  },
  {
    slug: 'storyverse',
    title: 'Storyverse',
    tagline: 'Branching interactive narratives powered by reader choices',
    status: 'coming-soon',
    href: '/explore#storyverse',
  },
];
