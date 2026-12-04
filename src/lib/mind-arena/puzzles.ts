import type { GameDifficulty } from './types';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getMatrixConfig(difficulty: GameDifficulty): {
  gridSize: number;
  baseTargets: number;
  previewMs: number;
} {
  switch (difficulty) {
    case 'easy':
      return { gridSize: 3, baseTargets: 3, previewMs: 1450 };
    case 'medium':
      return { gridSize: 4, baseTargets: 4, previewMs: 1250 };
    case 'hard':
      return { gridSize: 5, baseTargets: 6, previewMs: 1100 };
    case 'expert':
      return { gridSize: 6, baseTargets: 8, previewMs: 950 };
  }
}

export function generateMemoryMatrixTargets(totalCells: number, count: number): number[] {
  const indices = Array.from({ length: totalCells }, (_, i) => i);
  return shuffleArray(indices).slice(0, Math.min(count, totalCells));
}

export function getNumberSprintMax(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':
      return 12;
    case 'medium':
      return 16;
    case 'hard':
      return 25;
    case 'expert':
      return 30;
  }
}

export function generateNumberSprintBoard(maxNumber: number): number[] {
  return shuffleArray(Array.from({ length: maxNumber }, (_, idx) => idx + 1));
}

export interface PatternPuzzle {
  sequence: (number | '?')[];
  answer: number;
  options: number[];
  ruleHint: string;
}

export function generatePatternPuzzle(difficulty: GameDifficulty, roundIndex: number): PatternPuzzle {
  const variant = (roundIndex + Math.floor(Math.random() * 4)) % 4;
  let seq: number[] = [];
  let ruleHint = '';

  if (difficulty === 'easy') {
    const start = 2 + Math.floor(Math.random() * 9);
    const step = 2 + Math.floor(Math.random() * 7);
    seq = Array.from({ length: 5 }, (_, i) => start + i * step);
    ruleHint = `Constant step +${step}`;
  } else if (variant === 0) {
    // Increasing step progression: +d, +(d+inc), ...
    const start = 3 + Math.floor(Math.random() * 8);
    const baseDelta = 2 + Math.floor(Math.random() * 4);
    const inc = difficulty === 'expert' ? 3 : 2;
    seq = [start];
    for (let i = 1; i < 5; i++) {
      seq.push(seq[i - 1] + baseDelta + (i - 1) * inc);
    }
    ruleHint = `Step increases by +${inc} each term`;
  } else if (variant === 1) {
    // Geometric scale + offset
    const start = 2 + Math.floor(Math.random() * 4);
    const mult = 2;
    const offset = difficulty === 'hard' || difficulty === 'expert' ? 3 : 1;
    seq = [start];
    for (let i = 1; i < 5; i++) {
      seq.push(seq[i - 1] * mult + offset);
    }
    ruleHint = `Previous term ×${mult} + ${offset}`;
  } else if (variant === 2) {
    // Alternating dual-step
    const start = 5 + Math.floor(Math.random() * 10);
    const a = 4 + Math.floor(Math.random() * 5);
    const b = -(1 + Math.floor(Math.random() * 3));
    seq = [start];
    for (let i = 1; i < 5; i++) {
      seq.push(seq[i - 1] + (i % 2 === 1 ? a : b));
    }
    ruleHint = `Alternating +${a}, ${b}`;
  } else {
    // Squared progression + offset
    const base = 2 + Math.floor(Math.random() * 3);
    const offset = difficulty === 'expert' ? 5 : 2;
    seq = Array.from({ length: 5 }, (_, i) => (base + i) * (base + i) + offset);
    ruleHint = `Consecutive squares + ${offset}`;
  }

  const answer = seq[4];
  const distractors = new Set<number>();
  const offsets = [-6, -4, -2, -1, 1, 2, 3, 5, 7, 9];
  for (const off of shuffleArray(offsets)) {
    const candidate = answer + off;
    if (candidate !== answer && candidate > 0) {
      distractors.add(candidate);
    }
    if (distractors.size === 3) break;
  }

  const options = shuffleArray([answer, ...Array.from(distractors)]);
  return {
    sequence: [seq[0], seq[1], seq[2], seq[3], '?'],
    answer,
    options,
    ruleHint,
  };
}

export type OddGlyphShape = 'circle' | 'triangle' | 'diamond' | 'square' | 'hexagon';

export interface OddOneOutTile {
  id: number;
  shape: OddGlyphShape;
  rotationDeg: number;
  isTarget: boolean;
  accentTone: 'cyan' | 'purple';
}

export function getOddOneOutGridSize(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':
      return 3; // 9 tiles
    case 'medium':
      return 4; // 16 tiles
    case 'hard':
      return 5; // 25 tiles
    case 'expert':
      return 6; // 36 tiles
  }
}

export function generateOddOneOutBoard(difficulty: GameDifficulty): {
  gridSize: number;
  tiles: OddOneOutTile[];
  clueText: string;
} {
  const gridSize = getOddOneOutGridSize(difficulty);
  const total = gridSize * gridSize;
  const shapes: OddGlyphShape[] = ['circle', 'triangle', 'diamond', 'square', 'hexagon'];
  const baseShape = shapes[Math.floor(Math.random() * shapes.length)];
  const alternateShapes = shapes.filter((s) => s !== baseShape);
  const oddShape = alternateShapes[Math.floor(Math.random() * alternateShapes.length)];
  const targetIndex = Math.floor(Math.random() * total);

  // Use shape AND rotation/accent contrast so anomaly stays colorblind-accessible
  const useRotationAnomaly = difficulty === 'hard' || difficulty === 'expert';
  const clueText = useRotationAnomaly
    ? 'Spot the tile with a distinct glyph geometry or tilted ring.'
    : 'Locate the single mismatched geometric emblem.';

  const tiles: OddOneOutTile[] = Array.from({ length: total }, (_, id) => {
    const isTarget = id === targetIndex;
    return {
      id,
      shape: isTarget ? oddShape : baseShape,
      rotationDeg: isTarget && useRotationAnomaly ? 45 : 0,
      isTarget,
      accentTone: isTarget ? 'purple' : 'cyan',
    };
  });

  return { gridSize, tiles, clueText };
}

export function getMemoryMatchPairCount(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':
      return 6; // 12 cards
    case 'medium':
      return 8; // 16 cards
    case 'hard':
      return 10; // 20 cards
    case 'expert':
      return 12; // 24 cards
  }
}

export interface MemoryMatchCard {
  id: number;
  pairKey: number;
  symbolName: string;
}

const MATCH_SYMBOLS = [
  'Cpu',
  'Zap',
  'Compass',
  'Shield',
  'Sparkles',
  'Orbit',
  'Atom',
  'Binary',
  'Hexagon',
  'Flame',
  'Eye',
  'Rocket',
];

export function generateMemoryMatchDeck(pairCount: number): MemoryMatchCard[] {
  const chosen = MATCH_SYMBOLS.slice(0, pairCount);
  const raw = chosen.flatMap((symbolName, pairKey) => [
    { pairKey, symbolName },
    { pairKey, symbolName },
  ]);
  return shuffleArray(raw).map((card, id) => ({
    id,
    pairKey: card.pairKey,
    symbolName: card.symbolName,
  }));
}
