import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMindArenaGameBySlug } from '@/lib/mind-arena/catalog';
import type { GameDifficulty } from '@/lib/mind-arena/types';
import { GameRunnerClient } from '@/components/mind-arena/GameRunnerClient';

interface GamePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ difficulty?: string }>;
}

const VALID_DIFFICULTIES: GameDifficulty[] = ['easy', 'medium', 'hard', 'expert'];

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getMindArenaGameBySlug(slug);
  if (!game) {
    return { title: 'Game Not Found | MIND ARENA' };
  }
  return {
    title: `${game.title} | MIND ARENA — SANDY DIGITAL HUB`,
    description: game.shortDescription,
  };
}

export default async function MindArenaGamePage({ params, searchParams }: GamePageProps) {
  const { slug } = await params;
  const { difficulty } = await searchParams;
  const game = getMindArenaGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const parsedDifficulty = VALID_DIFFICULTIES.includes(difficulty as GameDifficulty)
    ? (difficulty as GameDifficulty)
    : undefined;

  return <GameRunnerClient game={game} initialDifficulty={parsedDifficulty} />;
}
