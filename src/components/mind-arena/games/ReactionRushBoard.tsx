'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AlertTriangle, Zap } from 'lucide-react';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

const TOTAL_ROUNDS = 5;

const DELAY_RANGE_MS = {
  easy: { min: 1000, max: 2400 },
  medium: { min: 900, max: 2800 },
  hard: { min: 750, max: 3200 },
  expert: { min: 650, max: 3500 },
};

export function ReactionRushBoard({
  difficulty,
  status,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const [round, setRound] = useState<number>(1);
  const [phase, setPhase] = useState<'waiting' | 'ready' | 'early' | 'round-result'>('waiting');
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [falseStarts, setFalseStarts] = useState<number>(0);
  const [lastTimeMs, setLastTimeMs] = useState<number | null>(null);

  const signalStartRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const timesRef = useRef<number[]>([]);

  const scheduleNextSignal = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('waiting');
    const range = DELAY_RANGE_MS[difficulty];
    const delay = range.min + Math.random() * (range.max - range.min);
    timerRef.current = window.setTimeout(() => {
      signalStartRef.current = performance.now();
      setPhase('ready');
    }, delay);
  }, [difficulty]);

  useEffect(() => {
    const range = DELAY_RANGE_MS[difficulty];
    const delay = range.min + Math.random() * (range.max - range.min);
    timerRef.current = window.setTimeout(() => {
      signalStartRef.current = performance.now();
      setPhase('ready');
    }, delay);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [difficulty]);

  const handleTrigger = useCallback(() => {
    if (status !== 'playing') return;

    if (phase === 'waiting') {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setFalseStarts((prev) => prev + 1);
      setPhase('early');
      timerRef.current = window.setTimeout(() => {
        scheduleNextSignal();
      }, 950);
      return;
    }

    if (phase === 'ready') {
      const rt = Math.max(1, Math.round(performance.now() - signalStartRef.current));
      setLastTimeMs(rt);
      const nextTimes = [...timesRef.current, rt];
      timesRef.current = nextTimes;
      setReactionTimes(nextTimes);

      const currentAvg = nextTimes.reduce((sum, t) => sum + t, 0) / nextTimes.length;
      const estimatedScore = Math.max(100, Math.round((1000 - currentAvg) * 1.4 - falseStarts * 40));
      onLiveScore(estimatedScore);

      if (nextTimes.length >= TOTAL_ROUNDS) {
        const finalAvg = Math.round(nextTimes.reduce((s, t) => s + t, 0) / nextTimes.length);
        const best = Math.min(...nextTimes);
        const accuracy = Math.max(40, Math.round((TOTAL_ROUNDS / (TOTAL_ROUNDS + falseStarts)) * 100));
        const finalScore = Math.max(
          120,
          Math.round((850 - Math.min(finalAvg, 750)) * 2 + (accuracy / 100) * 300),
        );
        onComplete({
          score: finalScore,
          accuracyPercent: accuracy,
          metrics: [
            { label: 'Avg Reflex', value: `${finalAvg} ms` },
            { label: 'Fastest Tap', value: `${best} ms` },
            { label: 'False Starts', value: String(falseStarts) },
          ],
        });
        return;
      }

      setPhase('round-result');
      const nextRound = nextTimes.length + 1;
      onStatusLabel(`Round ${nextRound}/${TOTAL_ROUNDS}`);
      timerRef.current = window.setTimeout(() => {
        setRound(nextRound);
        scheduleNextSignal();
      }, 800);
    }
  }, [falseStarts, onComplete, onLiveScore, onStatusLabel, phase, scheduleNextSignal, status]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== 'playing') return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleTrigger();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTrigger, status]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono-tech text-slate-400">
        <span>
          Round <strong className="text-white">{round}</strong> of {TOTAL_ROUNDS}
        </span>
        <span>False starts: {falseStarts}</span>
      </div>

      <button
        type="button"
        onClick={handleTrigger}
        aria-live="assertive"
        className={`w-full min-h-[260px] rounded-2xl border-2 p-8 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer select-none ${phase === 'ready'
          ? 'bg-[#22D3EE] border-white text-[#090D18] shadow-[0_0_40px_rgba(34,211,238,0.45)]'
          : phase === 'early'
            ? 'bg-rose-500/20 border-rose-400 text-rose-100'
            : phase === 'round-result'
              ? 'bg-[#8B5CF6]/25 border-[#8B5CF6] text-white'
              : 'bg-[#090D18] border-[#8B5CF6]/35 text-slate-200 hover:border-[#8B5CF6]/60'
          }`}
      >
        {phase === 'waiting' && (
          <>
            <Zap size={32} className="text-amber-300" />
            <div className="font-display text-2xl sm:text-3xl font-bold">Wait for Cyber Cyan...</div>
            <p className="text-xs text-slate-400">Do not tap until the beacon flashes. Space / Enter works too.</p>
          </>
        )}

        {phase === 'ready' && (
          <>
            <Zap size={40} className="text-[#090D18]" />
            <div className="font-display text-3xl sm:text-4xl font-bold">TAP NOW!</div>
            <p className="text-xs font-mono-tech font-semibold uppercase">Press Space / Enter or Click</p>
          </>
        )}

        {phase === 'early' && (
          <>
            <AlertTriangle size={32} className="text-rose-300" />
            <div className="font-display text-2xl font-bold">Too Early!</div>
            <p className="text-xs text-rose-200">Resetting this round signal...</p>
          </>
        )}

        {phase === 'round-result' && lastTimeMs !== null && (
          <>
            <div className="font-mono-tech text-4xl font-bold text-[#22D3EE]">{lastTimeMs} ms</div>
            <p className="text-xs text-slate-300">Next signal calibrating...</p>
          </>
        )}
      </button>

      {reactionTimes.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {reactionTimes.map((t, idx) => (
            <span
              key={idx}
              className="rounded-lg bg-[#090D18] border border-white/10 px-2.5 py-1 text-xs font-mono-tech text-slate-300"
            >
              R{idx + 1}: <strong className="text-[#22D3EE]">{t} ms</strong>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
