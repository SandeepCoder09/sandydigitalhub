import type { GameConfig, GameDifficulty, MindArenaGameSlug } from './types';

export interface MindArenaGameDescriptor extends GameConfig {
  tagline: string;
  instructions: string[];
  controlsSummary: string;
  estimatedTimeLabel: string;
  accentHex: string;
}

export const MIND_ARENA_GAMES: MindArenaGameDescriptor[] = [
  {
    slug: 'reaction-rush',
    title: 'Reaction Rush',
    shortDescription:
      'Test millisecond visual-motor reflex speed across five randomized signal cycles without false starts.',
    tagline: 'Pure Reflex Precision',
    category: 'reflex',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: false,
    defaultDurationMs: null,
    instructions: [
      'Click or press Space / Enter as soon as the central signal turns Cyber Cyan.',
      'Complete 5 clean rounds per run. Clicking before the signal flashes triggers a false-start reset for that round.',
      'Higher difficulty tightens the random pre-signal delay window and raises accuracy expectations.',
    ],
    controlsSummary: 'Tap / Click pad or press Space / Enter',
    estimatedTimeLabel: '20–35s per run',
    accentHex: '#22D3EE',
  },
  {
    slug: 'memory-matrix',
    title: 'Memory Matrix',
    shortDescription:
      'Memorize highlighted spatial coordinates on a dark matrix, then reconstruct the exact tile layout.',
    tagline: 'Spatial Recall Engine',
    category: 'memory',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: true,
    defaultDurationMs: null,
    instructions: [
      'Watch the glowing coordinates illuminate during the brief memorization phase.',
      'Once hidden, tap or select every matching tile with keyboard navigation or touch.',
      'Complete 4 progressive rounds with expanding grid size and target counts.',
    ],
    controlsSummary: 'Tap / Click tiles or Tab + Space / Enter',
    estimatedTimeLabel: '45–75s per run',
    accentHex: '#8B5CF6',
  },
  {
    slug: 'number-sprint',
    title: 'Number Sprint',
    shortDescription:
      'Locate and clear sequential numbers in ascending order as rapidly as possible while avoiding misclicks.',
    tagline: 'Scanning Velocity Sprint',
    category: 'speed',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: true,
    defaultDurationMs: 60000,
    instructions: [
      'Locate the target number shown in the top HUD starting from 1.',
      'Tap numbers strictly in ascending order until the entire board is cleared or time expires.',
      'Misclicks add a small time/accuracy penalty in your run summary.',
    ],
    controlsSummary: 'Tap / Click numbered tiles sequentially',
    estimatedTimeLabel: '25–60s per run',
    accentHex: '#38BDF8',
  },
  {
    slug: 'pattern-detective',
    title: 'Pattern Detective',
    shortDescription:
      'Crack numerical progressions, alternating progressions, and geometric transforms under countdown pressure.',
    tagline: 'Algorithmic Sequence Logic',
    category: 'logic',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: true,
    defaultDurationMs: 60000,
    instructions: [
      'Inspect the active sequence and infer the underlying step rule before choosing the missing token.',
      'Answer 6 multi-rule sequences per sprint within the round clock.',
      'Consecutive clean solves build your local streak multiplier.',
    ],
    controlsSummary: 'Select option card or press keys 1–4',
    estimatedTimeLabel: '40–60s per run',
    accentHex: '#A78BFA',
  },
  {
    slug: 'odd-one-out',
    title: 'Odd One Out',
    shortDescription:
      'Isolate the single anomalous glyph whose shape, angle, or visual contrast breaks the matrix rule.',
    tagline: 'Perceptual Anomaly Scan',
    category: 'perception',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: true,
    defaultDurationMs: 45000,
    instructions: [
      'Scan the grid carefully for the single tile with a distinct glyph, rotation, or border signature.',
      'Anomalies never rely on color alone so contrast stays readable across displays.',
      'Solve as many clean boards as possible before the 45-second timer completes.',
    ],
    controlsSummary: 'Tap / Click anomaly tile or Tab + Enter',
    estimatedTimeLabel: '45s timed run',
    accentHex: '#2DD4BF',
  },
  {
    slug: 'memory-match',
    title: 'Memory Match',
    shortDescription:
      'Flip paired symbolic tiles and clear the deck in the fewest moves and shortest elapsed duration.',
    tagline: 'Working Memory Pairs',
    category: 'memory',
    supportedDifficulties: ['easy', 'medium', 'hard', 'expert'],
    supportsPause: true,
    defaultDurationMs: null,
    instructions: [
      'Reveal two cards per turn to uncover matching geometric icon pairs.',
      'Remember mismatched positions to minimize total turns.',
      'Board dimensions expand cleanly from 12 cards (Easy) up to 24 cards (Expert).',
    ],
    controlsSummary: 'Tap / Click card tiles or Tab + Space',
    estimatedTimeLabel: '35–90s per run',
    accentHex: '#C084FC',
  },
];

export const GAME_CATEGORY_LABELS: Record<GameConfig['category'], string> = {
  reflex: 'Reflex',
  memory: 'Memory',
  speed: 'Speed',
  logic: 'Logic',
  perception: 'Perception',
};

export const DIFFICULTY_META: Record<
  GameDifficulty,
  { label: string; description: string; badgeClass: string }
> = {
  easy: {
    label: 'Easy',
    description: 'Approachable pacing & forgiving targets',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  medium: {
    label: 'Medium',
    description: 'Standard balanced challenge',
    badgeClass: 'bg-[#22D3EE]/15 text-[#67E8F9] border-[#22D3EE]/30',
  },
  hard: {
    label: 'Hard',
    description: 'Larger matrices & tighter timing windows',
    badgeClass: 'bg-[#8B5CF6]/20 text-[#C4B5FD] border-[#8B5CF6]/35',
  },
  expert: {
    label: 'Expert',
    description: 'Peak precision speed & complex rules',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  },
};

export function getMindArenaGameBySlug(slug: string): MindArenaGameDescriptor | undefined {
  return MIND_ARENA_GAMES.find((game) => game.slug === slug);
}

export function getGameRoute(slug: MindArenaGameSlug): string {
  return `/mind-arena/${slug}`;
}

/**
 * Deterministic UTC daily spotlight cycling across the 6 real Mind Arena modules.
 * Does not invent participant counts or leaderboard standings.
 */
export function getDailyFeaturedGame(date: Date = new Date()): {
  dateKey: string;
  game: MindArenaGameDescriptor;
  recommendedDifficulty: GameDifficulty;
} {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const dateKey = `${year}-${month}-${day}`;

  const dayNumber = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
  const game = MIND_ARENA_GAMES[Math.abs(dayNumber) % MIND_ARENA_GAMES.length];
  const difficulties: GameDifficulty[] = ['medium', 'hard', 'medium', 'expert'];
  const recommendedDifficulty = difficulties[Math.abs(dayNumber) % difficulties.length];

  return {
    dateKey,
    game,
    recommendedDifficulty,
  };
}

export function formatDailySpotlightDate(dateKey: string): string {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return dateKey;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
