'use client';

import { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { generatePatternPuzzle, type PatternPuzzle } from '@/lib/mind-arena/puzzles';
import type { GameBoardRenderProps } from '@/components/mind-arena/GameArenaShell';

const TOTAL_QUESTIONS = 6;

export function PatternDetectiveBoard({
  difficulty,
  status,
  onStatusLabel,
  onLiveScore,
  onComplete,
}: GameBoardRenderProps) {
  const [round, setRound] = useState<number>(1);
  const [puzzle, setPuzzle] = useState<PatternPuzzle>(() => generatePatternPuzzle(difficulty, 0));
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ chosen: number; correct: boolean } | null>(null);

  useEffect(() => {
    onStatusLabel(`Puzzle ${round}/${TOTAL_QUESTIONS}`);
  }, [onStatusLabel, round]);

  const submitChoice = useCallback(
    (option: number) => {
      if (status !== 'playing' || feedback !== null) return;
      const isCorrect = option === puzzle.answer;
      setFeedback({ chosen: option, correct: isCorrect });

      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
      const gained = isCorrect ? 150 + nextStreak * 25 : 0;
      const nextScore = score + gained;

      setStreak(nextStreak);
      setCorrectCount(nextCorrect);
      setScore(nextScore);
      onLiveScore(nextScore);

      window.setTimeout(() => {
        if (round >= TOTAL_QUESTIONS) {
          const accuracy = Math.round((nextCorrect / TOTAL_QUESTIONS) * 100);
          onComplete({
            score: nextScore,
            accuracyPercent: accuracy,
            metrics: [
              { label: 'Solved', value: `${nextCorrect}/${TOTAL_QUESTIONS}` },
              { label: 'Best Streak', value: String(Math.max(nextStreak, streak)) },
            ],
          });
          return;
        }
        const nextRound = round + 1;
        setRound(nextRound);
        setPuzzle(generatePatternPuzzle(difficulty, nextRound));
        setFeedback(null);
      }, 700);
    },
    [correctCount, difficulty, feedback, onComplete, onLiveScore, puzzle.answer, round, score, status, streak],
  );

  // Number keys 1-4 quick select
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== 'playing' || feedback !== null) return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && puzzle.options[idx] !== undefined) {
        e.preventDefault();
        submitChoice(puzzle.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [feedback, puzzle.options, status, submitChoice]);

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between text-xs font-mono-tech text-slate-400">
        <span>
          Sequence <strong className="text-white">{round}</strong> of {TOTAL_QUESTIONS}
        </span>
        <span className="text-[#22D3EE]">Streak: {streak}</span>
      </div>

      {/* Sequence Display */}
      <div className="rounded-2xl bg-[#090D18] border border-[#8B5CF6]/35 p-5 sm:p-7">
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {puzzle.sequence.map((token, idx) => {
            const isMissing = token === '?';
            return (
              <div
                key={idx}
                className={`h-14 sm:h-16 rounded-xl flex items-center justify-center font-mono-tech text-base sm:text-xl font-bold border ${
                  isMissing
                    ? 'bg-[#8B5CF6]/20 border-[#22D3EE] text-[#22D3EE]'
                    : 'bg-[#17152B] border-white/10 text-white'
                }`}
              >
                {token}
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-mono-tech text-slate-400">
          <Sparkles size={12} className="text-[#22D3EE]" />
          <span>Identify the missing final term (press keys 1–4 or tap)</span>
        </div>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-2 gap-3">
        {puzzle.options.map((opt, idx) => {
          const isChosen = feedback?.chosen === opt;
          const isAnswer = feedback !== null && opt === puzzle.answer;

          return (
            <button
              key={opt}
              type="button"
              disabled={feedback !== null}
              onClick={() => submitChoice(opt)}
              className={`min-h-[54px] rounded-xl px-4 py-3 font-mono-tech text-base sm:text-lg font-bold border flex items-center justify-between transition-all cursor-pointer disabled:cursor-default ${
                isAnswer
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                  : isChosen && !feedback?.correct
                    ? 'bg-rose-500/25 border-rose-400 text-rose-200'
                    : 'bg-[#090D18] border-white/15 hover:border-[#22D3EE] text-white hover:bg-[#17152B]'
              }`}
            >
              <span className="text-xs font-mono-tech text-slate-400 border border-white/15 rounded-md px-1.5 py-0.5">
                {idx + 1}
              </span>
              <span>{opt}</span>
              <span className="w-4" />
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className="text-center text-xs font-mono-tech text-slate-300">
          Rule: <strong className="text-[#22D3EE]">{puzzle.ruleHint}</strong>
        </div>
      )}
    </div>
  );
}
