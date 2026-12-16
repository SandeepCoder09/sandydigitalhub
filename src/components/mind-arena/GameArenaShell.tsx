'use client';

import { useState, useEffect, useCallback, type ReactNode } from 'react';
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
import { GlassPanel, PlatformBadge } from '@/components/platform/DesignPrimitives';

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

  // 3-2-1 Countdown sequence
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

  // High-resolution monotonic active timer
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

  // Escape key pauses if supported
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

  const isRunningOrPaused = status === 'countdown' || status === 'playing' || status === 'paused';

  return (
    <div data-game-active={isRunningOrPaused ? 'true' : undefined} className={`sdh-game-view ${isRunningOrPaused ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'} bg-[#090D18] text-slate-50 px-4 sm:px-6 lg:px-8 ${isRunningOrPaused ? 'py-2 sm:py-4' : 'py-6 sm:py-10'}`}>
      <div className={`container mx-auto max-w-5xl ${isRunningOrPaused ? 'space-y-3' : 'space-y-6'}`}>
        {/* Top Breadcrumb & Controls Row */}
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isRunningOrPaused ? 'hidden' : ''}`}>
          <div className="flex items-center gap-3">
            <Link
              href="/mind-arena"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/10 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
            >
              <ArrowLeft size={14} className="text-[#22D3EE]" />
              <span>All Games</span>
            </Link>
            <PlatformBadge tone="purple">{GAME_CATEGORY_LABELS[game.category]}</PlatformBadge>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowInstructionsModal((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 cursor-pointer"
            >
              <Info size={14} className="text-[#22D3EE]" />
              <span>{showInstructionsModal ? 'Hide Rules' : 'How to Play'}</span>
            </button>
          </div>
        </div>

        {/* Game Title & Practice Disclosure */}
        <div className={isRunningOrPaused ? 'sr-only' : 'space-y-2'}>
          <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#22D3EE]">
            {game.tagline} · Practice Arena Module
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-white">
            {game.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">{game.shortDescription}</p>
        </div>

        {/* Optional Toggleable Rules Drawer */}
        {showInstructionsModal && (
          <GlassPanel className="p-4 sm:p-5 border-[#22D3EE]/30 space-y-2">
            <div className="font-display text-sm font-semibold text-white">Rules &amp; Controls</div>
            <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-5">
              {game.instructions.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <p className="text-[11px] font-mono-tech text-[#22D3EE] pt-1">
              Controls: {game.controlsSummary}
            </p>
          </GlassPanel>
        )}

        {/* Live Telemetry HUD */}
        <GlassPanel className={`${isRunningOrPaused ? 'p-2 sm:p-3' : 'p-4'} flex flex-wrap items-center justify-between gap-3 border-[#8B5CF6]/30`}>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div>
              <div className="text-[10px] font-mono-tech uppercase text-slate-400">Elapsed</div>
              <div
                className="font-mono-tech text-lg sm:text-xl font-bold text-[#22D3EE] flex items-center gap-1.5"
                aria-live="off"
              >
                <Timer size={16} />
                <span>{formatElapsed(elapsedMs)}</span>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono-tech uppercase text-slate-400">Run Score</div>
              <div className="font-mono-tech text-lg sm:text-xl font-bold text-white">
                {liveScore}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono-tech uppercase text-slate-400">Phase</div>
              <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[#C4B5FD] mt-0.5">
                {statusLabel}
              </div>
            </div>
          </div>

          {/* Interactive HUD Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {game.supportsPause && (status === 'playing' || status === 'paused') && (
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#17152B] hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/45 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {status === 'paused' ? <Play size={14} /> : <Pause size={14} />}
                <span>{status === 'paused' ? 'Resume' : 'Pause'}</span>
              </button>
            )}

            {isRunningOrPaused && (
              <button
                type="button"
                onClick={startRun}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#090D18] hover:bg-white/10 border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Restart</span>
              </button>
            )}
          </div>
        </GlassPanel>

        {/* Main Interactive Stage */}
        <GlassPanel elevated className={`${isRunningOrPaused ? 'p-2 sm:p-5 min-h-[calc(100dvh-13rem)]' : 'p-5 sm:p-8 min-h-[380px]'} flex flex-col justify-center relative`}>
          {/* IDLE: Instructions & Difficulty Selector */}
          {status === 'idle' && (
            <div className="max-w-xl mx-auto w-full space-y-6 text-center">
              <div className="space-y-3">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Select Difficulty &amp; Begin
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {game.instructions[0]}
                </p>
              </div>

              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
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
                      className={`rounded-xl p-3 text-left border transition-all cursor-pointer min-h-[44px] ${
                        selected
                          ? 'bg-[#8B5CF6]/25 border-[#22D3EE] text-white shadow-sm'
                          : 'bg-[#090D18]/80 border-white/10 text-slate-300 hover:border-[#8B5CF6]/45'
                      }`}
                    >
                      <div className="font-display text-xs sm:text-sm font-bold">
                        {DIFFICULTY_META[level].label}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                        {DIFFICULTY_META[level].description}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#090D18]/80 border border-white/10 p-4 text-left space-y-1.5">
                <div className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-400">
                  Checklist Before Start
                </div>
                <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                  {game.instructions.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={startRun}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#9D74F8] hover:to-[#7C3AED] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 cursor-pointer"
              >
                <Play size={16} />
                <span>Start Practice Run</span>
              </button>
            </div>
          )}

          {/* COUNTDOWN */}
          {status === 'countdown' && (
            <div className="text-center space-y-3 py-12" aria-live="polite">
              <div className="text-xs font-mono-tech uppercase tracking-widest text-[#22D3EE]">
                Initializing {DIFFICULTY_META[difficulty].label} Matrix
              </div>
              <div className="font-display text-6xl sm:text-7xl font-bold text-white">
                {countdownValue > 0 ? countdownValue : 'GO'}
              </div>
            </div>
          )}

          {/* ACTIVE GAMEPLAY OR PAUSED SHIELD */}
          {(status === 'playing' || status === 'paused') && (
            <div key={runKey} className="relative">
              <div className={status === 'paused' ? 'blur-md pointer-events-none select-none opacity-30' : ''}>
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
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#090D18]/85 rounded-xl backdrop-blur-md p-6 text-center"
                  role="dialog"
                  aria-label="Game Paused"
                >
                  <PlatformBadge tone="purple">Run Paused</PlatformBadge>
                  <h2 className="font-display text-2xl font-bold text-white">Take a Breath</h2>
                  <p className="text-xs text-slate-300 max-w-xs">
                    The active board is hidden while paused so timing stays fair.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={togglePause}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white cursor-pointer"
                    >
                      <Play size={15} />
                      <span>Resume Game</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetToIdle}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#17152B] hover:bg-white/10 border border-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 cursor-pointer"
                    >
                      <span>Quit Run</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* FINISHED RESULT SCREEN */}
          {status === 'finished' && result && (
            <div className="max-w-xl mx-auto w-full space-y-6 text-center" aria-live="polite">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/45 text-[#22D3EE] flex items-center justify-center">
                <Trophy size={26} />
              </div>

              <div className="space-y-1">
                <PlatformBadge tone="cyan">
                  {DIFFICULTY_META[difficulty].label} Run Complete
                </PlatformBadge>
                <div className="font-mono-tech text-4xl sm:text-5xl font-bold text-white pt-2">
                  {result.score}
                  <span className="text-sm text-[#22D3EE] ml-2">pts (local)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                <div className="rounded-xl bg-[#090D18]/85 border border-white/10 p-3.5">
                  <div className="text-[10px] font-mono-tech uppercase text-slate-400">Accuracy</div>
                  <div className="font-mono-tech text-lg font-bold text-white mt-0.5">
                    {result.accuracyPercent}%
                  </div>
                </div>
                <div className="rounded-xl bg-[#090D18]/85 border border-white/10 p-3.5">
                  <div className="text-[10px] font-mono-tech uppercase text-slate-400">Duration</div>
                  <div className="font-mono-tech text-lg font-bold text-[#22D3EE] mt-0.5">
                    {formatElapsed(elapsedMs)}
                  </div>
                </div>
                {result.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-[#090D18]/85 border border-white/10 p-3.5"
                  >
                    <div className="text-[10px] font-mono-tech uppercase text-slate-400">
                      {metric.label}
                    </div>
                    <div className="font-mono-tech text-lg font-bold text-slate-100 mt-0.5">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#17152B]/90 border border-white/10 p-3.5 text-left flex items-start gap-2.5 text-xs text-slate-300">
                <ShieldCheck size={16} className="text-[#22D3EE] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Local Practice Summary:</strong> This score was calculated in your browser for practice. Practice scores stay on this device for now; verified competitive rankings are coming soon.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startRun}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Replay ({DIFFICULTY_META[difficulty].label})</span>
                </button>
                <button
                  type="button"
                  onClick={resetToIdle}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#17152B] hover:bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 cursor-pointer"
                >
                  <span>Change Difficulty</span>
                </button>
              </div>
            </div>
          )}
        </GlassPanel>
      </div>
    </div>
  );
}
