'use client';

import { useState, useEffect, useCallback, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Info,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Timer,
  Trophy,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  GAME_CATEGORY_LABELS,
  type MindArenaGameDescriptor,
} from '@/lib/mind-arena/catalog';
import type { GameDifficulty } from '@/lib/mind-arena/types';
import { SdhBadge } from '@/components/sdh/PlatformUI';

export type ArenaRunStatus = 'idle' | 'countdown' | 'playing' | 'paused' | 'finished';

export interface ArenaRunResult {
  score: number;
  accuracyPercent: number;
  metrics: Array<{ label: string; value: string }>;
}

export interface GameBoardRenderProps {
  difficulty: GameDifficulty;
  status: ArenaRunStatus;
  runKey: number;
  elapsedMs: number;
  onStatusLabel: (label: string) => void;
  onLiveScore: (score: number) => void;
  onComplete: (result: ArenaRunResult) => void;
}

interface GameArenaShellProps {
  game: MindArenaGameDescriptor;
  initialDifficulty?: GameDifficulty;
  renderBoard: (props: GameBoardRenderProps) => ReactNode;
}

function formatElapsed(ms: number): string {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

export function GameArenaShell({
  game,
  initialDifficulty = 'medium',
  renderBoard,
}: GameArenaShellProps) {
  const safeInitialDifficulty = game.supportedDifficulties.includes(initialDifficulty)
    ? initialDifficulty
    : 'medium';

  const [difficulty, setDifficulty] = useState<GameDifficulty>(safeInitialDifficulty);
  const [status, setStatus] = useState<ArenaRunStatus>('idle');
  const [countdownValue, setCountdownValue] = useState<number>(3);
  const [runKey, setRunKey] = useState<number>(0);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [liveScore, setLiveScore] = useState<number>(0);
  const [statusLabel, setStatusLabel] = useState<string>('Ready');
  const [result, setResult] = useState<ArenaRunResult | null>(null);
  const [showInstructionsModal, setShowInstructionsModal] = useState<boolean>(false);

  const startRun = useCallback(() => {
    setResult(null);
    setLiveScore(0);
    setElapsedMs(0);
    setStatusLabel('Countdown');
    setRunKey((prev) => prev + 1);
    setCountdownValue(3);
    setStatus('countdown');
  }, []);

  const resetToIdle = useCallback(() => {
    setResult(null);
    setLiveScore(0);
    setElapsedMs(0);
    setStatusLabel('Ready');
    setStatus('idle');
    setRunKey((prev) => prev + 1);
  }, []);

  const togglePause = useCallback(() => {
    if (!game.supportsPause) return;
    setStatus((prev) => {
      if (prev === 'playing') return 'paused';
      if (prev === 'paused') return 'playing';
      return prev;
    });
  }, [game.supportsPause]);

  const handleComplete = useCallback((runResult: ArenaRunResult) => {
    setResult(runResult);
    setLiveScore(runResult.score);
    setStatus('finished');
    setStatusLabel('Completed');
  }, []);

  useEffect(() => {
    if (status !== 'countdown') return;
    const timer = window.setTimeout(() => {
      if (countdownValue <= 1) {
        setStatus('playing');
        setStatusLabel('Active');
      } else {
        setCountdownValue((prev) => prev - 1);
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [status, countdownValue]);

  useEffect(() => {
    if (status !== 'playing') return;
    let lastTick = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTick;
      lastTick = now;
      setElapsedMs((prev) => prev + delta);
    }, 50);
    return () => window.clearInterval(interval);
  }, [status]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && game.supportsPause && (status === 'playing' || status === 'paused')) {
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [game.supportsPause, status, togglePause]);

  const isRunningOrPaused =
    status === 'countdown' || status === 'playing' || status === 'paused';

  return (
    <div
      data-game-active={isRunningOrPaused ? 'true' : undefined}
      className={`min-h-[calc(100dvh-4rem)] bg-[#090810] text-white px-4 sm:px-6 lg:px-8 ${
        isRunningOrPaused ? 'py-4 sm:py-6' : 'py-8 sm:py-12'
      }`}
    >
      <div className={`mx-auto max-w-5xl ${isRunningOrPaused ? 'space-y-4' : 'space-y-6'}`}>
        {/* Top Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            isRunningOrPaused ? 'hidden' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <Link
              href="/mind-arena"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111019] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]"
            >
              <ArrowLeft size={14} className="text-[#A78BFA]" />
              <span>All Games</span>
            </Link>
            <SdhBadge tone="purple">{GAME_CATEGORY_LABELS[game.category]}</SdhBadge>
          </div>

          <button
            type="button"
            onClick={() => setShowInstructionsModal((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#111019] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#8B5CF6]"
          >
            <Info size={14} className="text-[#A78BFA]" />
            <span>{showInstructionsModal ? 'Hide Rules' : 'How to Play'}</span>
          </button>
        </div>

        {/* Title Header */}
        <div className={isRunningOrPaused ? 'sr-only' : 'space-y-2'}>
          <p className="sdh-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
            {game.tagline} · Practice Arena Module
          </p>
          <h1 className="sdh-display text-3xl font-extrabold text-white sm:text-4xl">
            {game.title}
          </h1>
          <p className="max-w-2xl text-sm text-[#C6BEDA]">{game.shortDescription}</p>
        </div>

        {!isRunningOrPaused && (
          <div className="sdh-game-detail-art relative">
            <Image
              src={`/games/${game.slug}.jpg`}
              alt={`${game.title} cover artwork`}
              fill
              priority
              sizes="(max-width: 1024px) 96vw, 960px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090810]/75 via-transparent to-[#090810]/15"
            />
          </div>
        )}

        {showInstructionsModal && (
          <div className="space-y-2 rounded-2xl border border-[#8B5CF6]/40 bg-[#141024] p-5">
            <div className="sdh-display text-sm font-bold text-white">Rules &amp; Controls</div>
            <ul className="list-disc space-y-1.5 pl-5 text-xs text-[#D4CEE2]">
              {game.instructions.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <p className="pt-1 sdh-mono text-[11px] text-[#A78BFA]">
              Controls: {game.controlsSummary}
            </p>
          </div>
        )}

        {/* Live Telemetry HUD */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#8B5CF6]/35 bg-[#111019] p-4 shadow-lg">
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <div>
              <div className="sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                Elapsed
              </div>
              <div
                className="mt-0.5 flex items-center gap-1.5 sdh-mono text-lg font-bold text-[#EDE7FF] sm:text-xl"
                aria-live="off"
              >
                <Timer size={16} className="text-[#A78BFA]" />
                <span>{formatElapsed(elapsedMs)}</span>
              </div>
            </div>

            <div>
              <div className="sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                Run Score
              </div>
              <div className="mt-0.5 sdh-mono text-lg font-bold text-white sm:text-xl">
                {liveScore}
              </div>
            </div>

            <div>
              <div className="sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                Phase
              </div>
              <div className="mt-1 sdh-mono text-xs font-semibold text-[#C4B5FD] sm:text-sm">
                {statusLabel}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {game.supportsPause && (status === 'playing' || status === 'paused') && (
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]/35"
              >
                {status === 'paused' ? <Play size={14} /> : <Pause size={14} />}
                <span>{status === 'paused' ? 'Resume' : 'Pause'}</span>
              </button>
            )}
            {isRunningOrPaused && (
              <button
                type="button"
                onClick={startRun}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/12"
              >
                <RotateCcw size={14} />
                <span>Restart</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Stage */}
        <div
          className={`relative flex flex-col justify-center rounded-3xl border border-[#8B5CF6]/30 bg-[#111019] shadow-[0_32px_70px_-30px_rgba(0,0,0,0.85)] ${
            isRunningOrPaused ? 'min-h-[calc(100dvh-14rem)] p-4 sm:p-6' : 'min-h-[400px] p-6 sm:p-9'
          }`}
        >
          {status === 'idle' && (
            <div className="mx-auto w-full max-w-xl space-y-6 text-center">
              <div className="space-y-2.5">
                <h2 className="sdh-display text-2xl font-bold text-white sm:text-3xl">
                  Select Difficulty &amp; Begin
                </h2>
                <p className="text-sm leading-relaxed text-[#C6BEDA]">
                  {game.instructions[0]}
                </p>
              </div>

              <div
                className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                role="radiogroup"
                aria-label="Game difficulty"
              >
                {game.supportedDifficulties.map((level) => {
                  const selected = difficulty === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setDifficulty(level)}
                      className={`min-h-[48px] cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#8B5CF6] bg-[#7C3AED]/25 text-white shadow-[0_0_24px_-8px_rgba(139,92,246,0.7)]'
                          : 'border-white/10 bg-[#090810] text-[#D4CEE2] hover:border-[#8B5CF6]/55'
                      }`}
                    >
                      <div className="sdh-display text-sm font-bold">
                        {DIFFICULTY_META[level].label}
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-[10px] text-[#9B93AC]">
                        {DIFFICULTY_META[level].description}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#090810] p-4 text-left">
                <div className="sdh-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  Before You Start
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs text-[#C6BEDA]">
                  {game.instructions.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={startRun}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] px-8 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-12px_rgba(139,92,246,0.8)] transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Play size={16} />
                <span>Start Practice Run</span>
              </button>
            </div>
          )}

          {status === 'countdown' && (
            <div className="space-y-3 py-14 text-center" aria-live="polite">
              <div className="sdh-mono text-xs uppercase tracking-[0.16em] text-[#A78BFA]">
                Initializing {DIFFICULTY_META[difficulty].label} Mode
              </div>
              <div className="sdh-display text-7xl font-extrabold text-white">
                {countdownValue > 0 ? countdownValue : 'GO'}
              </div>
            </div>
          )}

          {(status === 'playing' || status === 'paused') && (
            <div key={runKey} className="relative">
              <div className={status === 'paused' ? 'pointer-events-none select-none opacity-25 blur-md' : ''}>
                {renderBoard({
                  difficulty,
                  status,
                  runKey,
                  elapsedMs,
                  onStatusLabel: setStatusLabel,
                  onLiveScore: setLiveScore,
                  onComplete: handleComplete,
                })}
              </div>

              {status === 'paused' && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl bg-[#090810]/88 p-6 text-center backdrop-blur-md"
                  role="dialog"
                  aria-label="Game Paused"
                >
                  <SdhBadge tone="purple">Run Paused</SdhBadge>
                  <h2 className="sdh-display text-2xl font-bold text-white">Take a Breath</h2>
                  <p className="max-w-xs text-xs text-[#C6BEDA]">
                    The active board is shielded while paused so timing stays fair.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={togglePause}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8B5CF6]"
                    >
                      <Play size={15} /> Resume Game
                    </button>
                    <button
                      type="button"
                      onClick={resetToIdle}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/12"
                    >
                      Quit Run
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {status === 'finished' && result && (
            <div className="mx-auto w-full max-w-xl space-y-6 text-center" aria-live="polite">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-[#EDE7FF]">
                <Trophy size={26} />
              </div>

              <div className="space-y-1">
                <SdhBadge tone="purple">
                  {DIFFICULTY_META[difficulty].label} Run Complete
                </SdhBadge>
                <div className="pt-2 sdh-mono text-4xl font-extrabold text-white sm:text-5xl">
                  {result.score}
                  <span className="ml-2 text-sm font-medium text-[#A78BFA]">pts (local)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#090810] p-3.5">
                  <div className="sdh-mono text-[10px] uppercase text-[#9B93AC]">Accuracy</div>
                  <div className="mt-0.5 sdh-mono text-lg font-bold text-white">
                    {result.accuracyPercent}%
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#090810] p-3.5">
                  <div className="sdh-mono text-[10px] uppercase text-[#9B93AC]">Duration</div>
                  <div className="mt-0.5 sdh-mono text-lg font-bold text-[#C4B5FD]">
                    {formatElapsed(elapsedMs)}
                  </div>
                </div>
                {result.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-[#090810] p-3.5">
                    <div className="sdh-mono text-[10px] uppercase text-[#9B93AC]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 sdh-mono text-lg font-bold text-white">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#171226] p-4 text-left text-xs text-[#C6BEDA]">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#A78BFA]" />
                <span>
                  <strong className="text-white">Local Practice Summary:</strong> Calculated in your browser with the existing Mind Arena scoring logic. Verified competitive rankings are planned for a future release.
                </span>
              </div>

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={startRun}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8B5CF6] sm:w-auto"
                >
                  <RotateCcw size={15} /> Replay ({DIFFICULTY_META[difficulty].label})
                </button>
                <button
                  type="button"
                  onClick={resetToIdle}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/12 sm:w-auto"
                >
                  Change Difficulty
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
