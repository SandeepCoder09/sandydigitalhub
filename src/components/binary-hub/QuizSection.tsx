'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Award,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronRight,
  Filter,
  RotateCcw,
  Timer,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  DIFFICULTIES,
  questions,
  type BinaryQuizQuestion,
} from '@/data/binary-hub/questions';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ALL = 'All';
const TIMED_SECONDS = 30;
const POINTS_CORRECT = 10;

export function QuizSection({
  onScoreUpdate,
  onToast,
}: {
  onScoreUpdate: (earned: number) => void;
  onToast: (msg: string, type?: 'success' | 'error') => void;
}) {
  const [bestScore, setBestScore] = useState(0);
  const [totalCompleted, setTotalCompleted] = useState(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const b = Number(window.localStorage.getItem('blh-quiz-best-score'));
        const c = Number(window.localStorage.getItem('blh-quiz-total-completed'));
        if (Number.isFinite(b) && b >= 0) setBestScore(b);
        if (Number.isFinite(c) && c >= 0) setTotalCompleted(c);
      } catch {
        // Ignore storage access errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const [phase, setPhase] = useState<'setup' | 'quiz' | 'results'>('setup');
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>(ALL);
  const [mode, setMode] = useState<'practice' | 'timed'>('practice');

  const [queue, setQueue] = useState<BinaryQuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMED_SECONDS);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQ = queue[currentIndex] ?? null;

  useEffect(() => {
    if (phase !== 'quiz' || mode !== 'timed' || answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setAnswered(true);
          setSelectedAnswer(null);
          setIncorrectCount((c) => c + 1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, phase, mode, answered]);

  const startQuiz = () => {
    let pool = questions;
    if (selectedCategory !== ALL) {
      pool = pool.filter((q) => q.category === selectedCategory);
    }
    if (selectedDifficulty !== ALL) {
      pool = pool.filter((q) => q.difficulty === selectedDifficulty);
    }
    if (pool.length === 0) {
      onToast('No questions match those filters. Try broader options.', 'error');
      return;
    }
    const nextQueue = shuffle(pool);
    setQueue(nextQueue);
    setCurrentIndex(0);
    setOptions(shuffle(nextQueue[0].options));
    setSessionScore(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setTimeLeft(TIMED_SECONDS);
    setPhase('quiz');
  };

  const submitAnswer = (option: string) => {
    if (answered || !currentQ) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedAnswer(option);
    setAnswered(true);

    if (option === currentQ.answer) {
      const bonus = mode === 'timed' ? Math.floor(timeLeft / 3) : 0;
      const earned = POINTS_CORRECT + bonus;
      setSessionScore((s) => s + earned);
      setCorrectCount((c) => c + 1);
      onScoreUpdate(earned);
    } else {
      setIncorrectCount((c) => c + 1);
    }
  };

  const finishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('results');
    const nextTotal = totalCompleted + 1;
    setTotalCompleted(nextTotal);
    const nextBest = Math.max(bestScore, sessionScore);
    setBestScore(nextBest);
    try {
      window.localStorage.setItem('blh-quiz-total-completed', String(nextTotal));
      window.localStorage.setItem('blh-quiz-best-score', String(nextBest));
    } catch {
      // Ignore storage errors
    }
    onToast('Quiz complete! Great run.', 'success');
  };

  const nextQuestion = () => {
    const nextIdx = currentIndex + 1;
    if (nextIdx >= queue.length) {
      finishQuiz();
    } else {
      setCurrentIndex(nextIdx);
      setOptions(shuffle(queue[nextIdx].options));
      setSelectedAnswer(null);
      setAnswered(false);
      setTimeLeft(TIMED_SECONDS);
    }
  };

  const categoryList = [ALL, ...Object.values(CATEGORIES)];
  const difficultyList = [ALL, ...Object.values(DIFFICULTIES)];

  if (phase === 'setup') {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 sdh-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" /> QUIZ_ENGINE // {questions.length} QUESTIONS
          </p>
          <h2 className="sdh-display text-3xl font-extrabold text-white sm:text-4xl">
            Verification{' '}
            <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
              Challenge.
            </span>
          </h2>
          <p className="max-w-2xl text-sm text-[#B8B2C4]">
            Test your binary math, ASCII encoding, logic gates, and computer science fundamentals across 10 categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 sm:p-7 lg:col-span-8">
            <h3 className="flex items-center gap-2 sdh-display text-lg font-bold text-white">
              <Filter size={17} className="text-[#A78BFA]" /> Configure Run
            </h3>

            <fieldset className="space-y-2.5">
              <legend className="sdh-mono text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                Category Focus
              </legend>
              <div className="flex flex-wrap gap-2">
                {categoryList.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-white/12 bg-[#090810] text-[#C6BEDA] hover:border-[#8B5CF6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="sdh-mono text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                Difficulty
              </legend>
              <div className="flex flex-wrap gap-2">
                {difficultyList.map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={selectedDifficulty === d}
                    onClick={() => setSelectedDifficulty(d)}
                    className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                      selectedDifficulty === d
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-white/12 bg-[#090810] text-[#C6BEDA] hover:border-[#8B5CF6]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="sdh-mono text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                Mode
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={mode === 'practice'}
                  onClick={() => setMode('practice')}
                  className={`cursor-pointer space-y-1.5 rounded-2xl border p-4 text-left transition-all ${
                    mode === 'practice'
                      ? 'border-[#8B5CF6] bg-[#7C3AED]/20 text-white'
                      : 'border-white/12 bg-[#090810] text-[#C6BEDA] hover:border-[#8B5CF6]/55'
                  }`}
                >
                  <BookOpen size={18} className="text-[#A78BFA]" />
                  <strong className="block sdh-display text-sm">Practice Mode</strong>
                  <small className="text-xs text-[#9B93AC]">Untimed with instant explanations</small>
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'timed'}
                  onClick={() => setMode('timed')}
                  className={`cursor-pointer space-y-1.5 rounded-2xl border p-4 text-left transition-all ${
                    mode === 'timed'
                      ? 'border-[#8B5CF6] bg-[#7C3AED]/20 text-white'
                      : 'border-white/12 bg-[#090810] text-[#C6BEDA] hover:border-[#8B5CF6]/55'
                  }`}
                >
                  <Timer size={18} className="text-[#A78BFA]" />
                  <strong className="block sdh-display text-sm">Timed Rush (30s)</strong>
                  <small className="text-xs text-[#9B93AC]">Speed bonus points per question</small>
                </button>
              </div>
            </fieldset>

            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              <Zap size={16} /> Start Challenge <ChevronRight size={15} />
            </button>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="space-y-1 rounded-3xl border border-white/12 bg-[#111019] p-6">
              <Trophy size={24} className="text-[#A78BFA]" />
              <p className="pt-2 sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                All-Time Best
              </p>
              <p className="sdh-display text-3xl font-extrabold text-white">{bestScore}</p>
            </div>
            <div className="space-y-1 rounded-3xl border border-white/12 bg-[#111019] p-6">
              <BrainCircuit size={22} className="text-[#A78BFA]" />
              <p className="pt-2 sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                Runs Completed
              </p>
              <p className="sdh-display text-3xl font-extrabold text-white">{totalCompleted}</p>
            </div>
            <div className="space-y-1 rounded-3xl border border-white/12 bg-[#111019] p-6">
              <Filter size={20} className="text-[#A78BFA]" />
              <p className="pt-2 sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
                Question Bank
              </p>
              <p className="sdh-display text-3xl font-extrabold text-white">{questions.length}</p>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const pct = queue.length ? Math.round((correctCount / queue.length) * 100) : 0;
    const rank =
      pct >= 90 ? 'S-TIER ARCHITECT' : pct >= 70 ? 'A-TIER ENGINEER' : pct >= 50 ? 'B-TIER BUILDER' : 'READY TO REBOOT';

    return (
      <div className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-[#8B5CF6]/45 bg-[#111019] p-7 text-center text-white sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8B5CF6]/20 text-[#EDE7FF]">
          <Trophy size={32} />
        </div>
        <div className="space-y-1.5">
          <p className="sdh-mono text-xs font-bold tracking-[0.16em] text-[#A78BFA]">{rank}</p>
          <h2 className="sdh-display text-3xl font-extrabold">Session Complete</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#090810] p-4">
            <div className="sdh-display text-2xl font-bold text-white">{sessionScore}</div>
            <div className="sdh-mono text-[10px] text-[#9B93AC]">SCORE</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#090810] p-4">
            <div className="sdh-display text-2xl font-bold text-[#C4B5FD]">{pct}%</div>
            <div className="sdh-mono text-[10px] text-[#9B93AC]">ACCURACY</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#090810] p-4">
            <div className="sdh-display text-2xl font-bold text-emerald-300">{correctCount}</div>
            <div className="sdh-mono text-[10px] text-[#9B93AC]">CORRECT</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#090810] p-4">
            <div className="sdh-display text-2xl font-bold text-rose-300">{incorrectCount}</div>
            <div className="sdh-mono text-[10px] text-[#9B93AC]">MISSED</div>
          </div>
        </div>
        {sessionScore >= bestScore && sessionScore > 0 && (
          <p className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/12 px-4 py-1.5 text-xs font-bold text-amber-300">
            <Award size={15} /> New High Score!
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <RotateCcw size={15} /> Retry Run
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Filter size={15} /> Change Settings
          </button>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;
  const progress = ((currentIndex + (answered ? 1 : 0)) / queue.length) * 100;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-6 overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 sm:p-8 lg:col-span-9">
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#EDE7FF] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[11px] font-bold text-[#EDE7FF]">
              {currentQ.category}
            </span>
            <span className="rounded-full border border-white/15 bg-[#090810] px-3 py-1 sdh-mono text-[11px] text-[#C6BEDA]">
              {currentQ.difficulty}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            aria-label="Exit quiz"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/12 text-[#B8B2C4] hover:border-[#8B5CF6] hover:text-white"
          >
            <X size={17} />
          </button>
        </div>

        <div className="space-y-2">
          <p className="sdh-mono text-xs text-[#A78BFA]">
            QUESTION {String(currentIndex + 1).padStart(2, '0')} / {String(queue.length).padStart(2, '0')}
          </p>
          <h2 className="sdh-display text-xl font-bold text-white sm:text-2xl">
            {currentQ.question}
          </h2>
        </div>

        {mode === 'timed' && !answered && (
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090810] p-3">
            <Timer size={15} className={timeLeft <= 8 ? 'text-rose-400' : 'text-[#A78BFA]'} />
            <span className={`sdh-mono text-xs font-bold ${timeLeft <= 8 ? 'text-rose-300' : 'text-white'}`}>
              {timeLeft}s
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full transition-all duration-700 ${timeLeft <= 8 ? 'bg-rose-500' : 'bg-[#8B5CF6]'}`}
                style={{ width: `${(timeLeft / TIMED_SECONDS) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className="space-y-2.5" role="list">
          {options.map((opt, idx) => {
            const isCorrect = opt === currentQ.answer;
            const isPicked = opt === selectedAnswer;
            let cls =
              'border-white/12 bg-[#090810] text-white hover:border-[#8B5CF6]';
            if (answered) {
              if (isCorrect) cls = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
              else if (isPicked) cls = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
              else cls = 'border-white/8 bg-[#090810] text-[#655F70] opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                role="listitem"
                disabled={answered}
                onClick={() => submitAnswer(opt)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all disabled:cursor-default ${cls}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 sdh-mono text-xs font-bold text-[#A78BFA]">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
                {answered && isCorrect && <Check size={16} className="text-emerald-300" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            role="alert"
            className={`space-y-1 rounded-2xl border p-4 text-xs leading-relaxed ${
              selectedAnswer === currentQ.answer
                ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                : 'border-rose-400/40 bg-rose-500/10 text-rose-100'
            }`}
          >
            <strong className="block text-sm">
              {selectedAnswer === null
                ? 'Time expired — see explanation below.'
                : selectedAnswer === currentQ.answer
                  ? `Correct! +${POINTS_CORRECT + (mode === 'timed' ? Math.floor(timeLeft / 3) : 0)} pts`
                  : 'Incorrect — review explanation:'}
            </strong>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="inline-flex items-center gap-1.5 sdh-mono text-sm font-bold text-[#C4B5FD]">
            <Zap size={14} /> {sessionScore} pts
          </span>
          {answered ? (
            <button
              type="button"
              onClick={nextQuestion}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white"
            >
              {currentIndex + 1 >= queue.length ? 'View Results' : 'Next Question'}
              <ChevronRight size={15} />
            </button>
          ) : (
            <span className="text-xs text-[#9B93AC]">Choose an answer to continue</span>
          )}
        </div>
      </div>

      <aside className="space-y-3 rounded-3xl border border-white/12 bg-[#111019] p-6 lg:col-span-3">
        <p className="sdh-mono text-[10px] uppercase tracking-wider text-[#A78BFA]">
          Live Telemetry
        </p>
        <div className="sdh-display text-3xl font-extrabold text-white">{sessionScore}</div>
        <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
          <div className="flex justify-between">
            <span className="text-[#9B93AC]">Progress</span>
            <strong className="text-white">
              {currentIndex + 1} / {queue.length}
            </strong>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-300">Correct</span>
            <strong className="text-emerald-300">{correctCount}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-rose-300">Missed</span>
            <strong className="text-rose-300">{incorrectCount}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9B93AC]">Best</span>
            <strong className="text-[#C4B5FD]">{bestScore}</strong>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/12 py-2 text-xs font-semibold text-[#C6BEDA] hover:border-[#8B5CF6] hover:text-white"
        >
          <RotateCcw size={13} /> Exit to Setup
        </button>
      </aside>
    </div>
  );
}
