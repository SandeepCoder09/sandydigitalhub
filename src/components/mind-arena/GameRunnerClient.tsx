'use client';

import type { MindArenaGameDescriptor } from '@/lib/mind-arena/catalog';
import type { GameDifficulty } from '@/lib/mind-arena/types';
import {
  GameArenaShell,
  type GameBoardRenderProps,
} from '@/components/mind-arena/GameArenaShell';
import { ReactionRushBoard } from '@/components/mind-arena/games/ReactionRushBoard';
import { MemoryMatrixBoard } from '@/components/mind-arena/games/MemoryMatrixBoard';
import { NumberSprintBoard } from '@/components/mind-arena/games/NumberSprintBoard';
import { PatternDetectiveBoard } from '@/components/mind-arena/games/PatternDetectiveBoard';
import { OddOneOutBoard } from '@/components/mind-arena/games/OddOneOutBoard';
import { MemoryMatchBoard } from '@/components/mind-arena/games/MemoryMatchBoard';

interface GameRunnerClientProps {
  game: MindArenaGameDescriptor;
  initialDifficulty?: GameDifficulty;
}

export function GameRunnerClient({ game, initialDifficulty }: GameRunnerClientProps) {
  const renderBoard = (props: GameBoardRenderProps) => {
    switch (game.slug) {
      case 'reaction-rush':
        return <ReactionRushBoard {...props} />;
      case 'memory-matrix':
        return <MemoryMatrixBoard {...props} />;
      case 'number-sprint':
        return <NumberSprintBoard {...props} />;
      case 'pattern-detective':
        return <PatternDetectiveBoard {...props} />;
      case 'odd-one-out':
        return <OddOneOutBoard {...props} />;
      case 'memory-match':
        return <MemoryMatchBoard {...props} />;
    }
  };

  return (
    <GameArenaShell
      game={game}
      initialDifficulty={initialDifficulty}
      renderBoard={renderBoard}
    />
  );
}
