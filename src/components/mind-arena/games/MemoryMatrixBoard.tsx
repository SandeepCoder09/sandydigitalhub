'use client';

import { useState, useEffect, useCallback } from 'react';
import { Eye, Grid3X3 } from 'lucide-react';
import {
  generateMemoryMatrixTargets,
  getMatrixConfig,
} from '@/lib/mind-arena/puzzles';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

const TOTAL_LEVELS = 4;

export function MemoryMatrixBoard({
  difficulty,
  status,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const { gridSize, baseTargets, previewMs } = getMatrixConfig(difficulty);
  const totalCells = gridSize * gridSize;

  const [level, setLevel] = useState<number>(1);
  const [targets, setTargets] = useState<number[]>(() =>
    generateMemoryMatrixTargets(totalCells, baseTargets),
  );
  const [selected, setSelected] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState<number>(0);
  const [totalClicks, setTotalClicks] = useState<number>(0);
  const [phase, setPhase] = useState<'memorize' | 'recall' | 'transition'>('memorize');
  const [score, setScore] = useState<number>(0);

  const setupLevel = useCallback(
    (nextLevel: number) => {
      const targetCount = Math.min(totalCells - 1, baseTargets + nextLevel - 1);
      const chosen = generateMemoryMatrixTargets(totalCells, targetCount);
      setTargets(chosen);
      setSelected([]);
      setPhase('memorize');
      onStatusLabel(`Level ${nextLevel}/${TOTAL_LEVELS} · Memorize`);
    },
    [baseTargets, onStatusLabel, totalCells],
  );

  // Show pattern briefly then enter recall phase (pause stops timer cleanly)
  useEffect(() => {
    if (status !== 'playing' || phase !== 'memorize') return;
    const timer = window.setTimeout(() => {
      setPhase('recall');
      onStatusLabel(`Level ${level}/${TOTAL_LEVELS} · Recall`);
    }, previewMs);
    return () => window.clearTimeout(timer);
  }, [level, onStatusLabel, phase, previewMs, status]);

  const handleCellClick = (index: number) => {
    if (status !== 'playing' || phase !== 'recall') return;
    if (selected.includes(index)) return;

    const nextSelected = [...selected, index];
    const nextClicks = totalClicks + 1;
    setSelected(nextSelected);
    setTotalClicks(nextClicks);

    const isHit = targets.includes(index);
    const updatedMistakes = isHit ? mistakes : mistakes + 1;
    if (!isHit) setMistakes(updatedMistakes);

    const delta = isHit ? 100 : -25;
    const nextScore = Math.max(0, score + delta);
    setScore(nextScore);
    onLiveScore(nextScore);

    const hitTargets = nextSelected.filter((idx) => targets.includes(idx));
    if (hitTargets.length === targets.length) {
      if (level >= TOTAL_LEVELS) {
        const correctHits = nextClicks - updatedMistakes;
        const accuracy = nextClicks > 0 ? Math.max(10, Math.round((correctHits / nextClicks) * 100)) : 100;
        const levelBonus = 250;
        const finalScore = nextScore + levelBonus;
        onComplete({
          score: finalScore,
          accuracyPercent: accuracy,
          metrics: [
            { label: 'Matrix Size', value: `${gridSize}×${gridSize}` },
            { label: 'Levels Cleared', value: `${TOTAL_LEVELS}/${TOTAL_LEVELS}` },
            { label: 'Mistakes', value: String(updatedMistakes) },
          ],
        });
        return;
      }

      setPhase('transition');
      const nextLvl = level + 1;
      window.setTimeout(() => {
        setLevel(nextLvl);
        setupLevel(nextLvl);
      }, 650);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
        <div className="flex items-center gap-2 text-slate-300">
          {phase === 'memorize' ? (
            <>
              <Eye size={14} className="text-[#22D3EE]" />
              <span>Memorize glowing coordinates ({targets.length} tiles)...</span>
            </>
          ) : phase === 'recall' ? (
            <>
              <Grid3X3 size={14} className="text-[#8B5CF6]" />
              <span>
                Select {targets.length} matching tiles ({selected.filter((i) => targets.includes(i)).length}/
                {targets.length})
              </span>
            </>
          ) : (
            <span className="text-emerald-300">Level cleared! Advancing matrix...</span>
          )}
        </div>
        <span className="text-slate-400">Mistakes: {mistakes}</span>
      </div>

      <div
        className="mx-auto grid gap-2 sm:gap-2.5 max-w-md"
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
        role="grid"
        aria-label={`Memory matrix ${gridSize} by ${gridSize}`}
      >
        {Array.from({ length: totalCells }, (_, idx) => {
          const isTarget = targets.includes(idx);
          const isPicked = selected.includes(idx);
          const showTargetGlow = phase === 'memorize' && isTarget;
          const isCorrectPick = isPicked && isTarget;
          const isWrongPick = isPicked && !isTarget;

          return (
            <button
              key={idx}
              type="button"
              disabled={phase !== 'recall' || isPicked}
              onClick={() => handleCellClick(idx)}
              aria-label={`Matrix cell ${idx + 1}${showTargetGlow ? ', highlighted' : isCorrectPick ? ', matched' : isWrongPick ? ', missed' : ''}`}
              className={`aspect-square min-h-[44px] rounded-xl border transition-all duration-150 cursor-pointer disabled:cursor-default ${
                showTargetGlow
                  ? 'bg-[#22D3EE] border-white shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                  : isCorrectPick
                    ? 'bg-[#8B5CF6] border-[#22D3EE] shadow-[0_0_14px_rgba(139,92,246,0.45)]'
                    : isWrongPick
                      ? 'bg-rose-500/35 border-rose-400'
                      : 'bg-[#090D18] border-white/15 hover:border-[#8B5CF6]/60'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
