'use client';

import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  HardDrive,
  Lock,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { lessons, LEVELS, type BinaryLesson } from '@/data/binary-hub/lessons';

const ICON_MAP: Record<string, LucideIcon> = {
  Binary,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  Globe,
  GitBranch,
  Code2,
  HardDrive,
  Zap,
  ShieldCheck,
  Cpu,
};

const LEVEL_BADGES: Record<1 | 2 | 3, { label: string; cls: string }> = {
  1: { label: 'BEGINNER', cls: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300' },
  2: { label: 'INTERMEDIATE', cls: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/18 text-[#EDE7FF]' },
  3: { label: 'ADVANCED', cls: 'border-amber-400/35 bg-amber-500/12 text-amber-300' },
};

export function LessonsSection({
  completedLessons,
  onComplete,
  onToast,
}: {
  completedLessons: string[];
  onComplete: (id: string) => void;
  onToast: (msg: string, type?: 'success' | 'error') => void;
}) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceShown, setPracticeShown] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return lessons.filter((lesson) => {
      const matchText = `${lesson.title} ${lesson.tag} ${lesson.body} ${lesson.example}`
        .toLowerCase()
        .includes(q);
      const matchLevel = levelFilter === 0 || lesson.level === levelFilter;
      return matchText && matchLevel;
    });
  }, [search, levelFilter]);

  const byLevel = useMemo(
    () =>
      lessons.reduce<Record<1 | 2 | 3, BinaryLesson[]>>(
        (acc, l) => {
          acc[l.level].push(l);
          return acc;
        },
        { 1: [], 2: [], 3: [] },
      ),
    [],
  );

  const markComplete = (lesson: BinaryLesson) => {
    if (completedLessons.includes(lesson.id)) return;
    onComplete(lesson.id);
    onToast(`Module "${lesson.title}" marked complete!`, 'success');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="inline-flex items-center gap-2 sdh-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
          <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" /> CURRICULUM // 13 MODULES
        </p>
        <h2 className="sdh-display text-3xl font-extrabold text-white sm:text-4xl">
          Learn the{' '}
          <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
            Fundamentals.
          </span>
        </h2>
        <p className="max-w-2xl text-sm text-[#B8B2C4]">
          Structured lessons covering base-2 math, ASCII, UTF-8, logic gates, Boolean algebra, data storage, and security fundamentals. Progress persists locally in your browser.
        </p>
      </div>

      {/* Level Progress Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {([1, 2, 3] as const).map((lvl) => {
          const total = byLevel[lvl].length;
          const done = byLevel[lvl].filter((l) => completedLessons.includes(l.id)).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const active = levelFilter === lvl;
          return (
            <button
              key={lvl}
              type="button"
              aria-pressed={active}
              onClick={() => setLevelFilter((prev) => (prev === lvl ? 0 : lvl))}
              className={`cursor-pointer space-y-3 rounded-2xl border p-5 text-left transition-all ${
                active
                  ? 'border-[#8B5CF6] bg-[#1d1438] shadow-[0_0_28px_-10px_rgba(139,92,246,0.65)]'
                  : 'border-white/10 bg-[#111019] hover:border-[#8B5CF6]/55'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full border px-2.5 py-0.5 sdh-mono text-[10px] font-bold ${LEVEL_BADGES[lvl].cls}`}>
                  {LEVEL_BADGES[lvl].label}
                </span>
                {lvl > 1 && <Lock size={13} className="text-[#9B93AC]" aria-hidden="true" />}
              </div>
              <div className="sdh-display text-lg font-bold text-white">{LEVELS[lvl]}</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#EDE7FF] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="sdh-mono text-[11px] text-[#A8A1B8]">
                {done}/{total} completed ({pct}%)
              </div>
            </button>
          );
        })}
      </div>

      {/* Search Toolbar */}
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A78BFA]"
          />
          <input
            id="binary-lessons-search"
            name="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search modules, concepts, or tags..."
            aria-label="Search lessons"
            className="w-full rounded-xl border border-white/15 bg-[#111019] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#777181] focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
        <span className="sdh-mono text-xs text-[#9B93AC]" aria-live="polite">
          {filtered.length} / {lessons.length} module{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Lesson Accordion */}
      <div className="space-y-3" role="list">
        {filtered.map((lesson) => {
          const Icon = ICON_MAP[lesson.icon] ?? BookOpen;
          const isOpen = expandedId === lesson.id;
          const isDone = completedLessons.includes(lesson.id);
          const selectedOpt = practiceAnswers[lesson.id];
          const practiceVisible = Boolean(practiceShown[lesson.id]);

          return (
            <article
              key={lesson.id}
              role="listitem"
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isDone
                  ? 'border-emerald-400/35 bg-[#111019]'
                  : isOpen
                    ? 'border-[#8B5CF6]/60 bg-[#141022]'
                    : 'border-white/10 bg-[#111019] hover:border-[#8B5CF6]/45'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId((prev) => (prev === lesson.id ? null : lesson.id))}
                className="flex w-full cursor-pointer items-center gap-4 p-4 text-left sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/18 text-[#C4B5FD]">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex flex-wrap items-center gap-2 sdh-mono text-[10px] text-[#9B93AC]">
                    <span className={`rounded-full border px-2 py-0.5 font-bold ${LEVEL_BADGES[lesson.level].cls}`}>
                      {LEVEL_BADGES[lesson.level].label}
                    </span>
                    <span>{lesson.tag}</span>
                    <span>· {lesson.time}</span>
                  </span>
                  <strong className="block sdh-display text-base font-bold text-white sm:text-lg">
                    {lesson.title}
                  </strong>
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isDone
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/12 text-[#B8B2C4]'
                  }`}
                >
                  {isDone ? (
                    <Check size={15} />
                  ) : (
                    <ChevronRight
                      size={16}
                      className={`transition-transform ${isOpen ? 'rotate-90' : ''}`}
                    />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="space-y-5 border-t border-white/10 px-5 pb-6 pt-5 sm:px-6">
                  <p className="text-sm leading-relaxed text-[#D8D3E4]">{lesson.body}</p>

                  <div className="space-y-2 rounded-2xl border border-[#8B5CF6]/30 bg-[#090810] p-4">
                    <span className="sdh-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA]">
                      Worked Example
                    </span>
                    <pre className="overflow-x-auto whitespace-pre-wrap sdh-mono text-xs leading-relaxed text-[#EDE7FF]">
                      {lesson.example}
                    </pre>
                  </div>

                  {lesson.practice && (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setPracticeShown((prev) => ({ ...prev, [lesson.id]: !prev[lesson.id] }))
                        }
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 px-4 py-2 text-xs font-semibold text-[#EDE7FF] hover:bg-[#8B5CF6]/25"
                      >
                        <BrainCircuit size={14} />
                        {practiceVisible ? 'Hide Quick Check' : 'Try Quick Check'}
                      </button>

                      {practiceVisible && (
                        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#090810] p-4">
                          <p className="text-sm font-semibold text-white">
                            {lesson.practice.question}
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {lesson.practice.options.map((opt, idx) => {
                              const isCorrect = opt === lesson.practice!.answer;
                              const isPicked = selectedOpt === opt;
                              let cls =
                                'border-white/12 bg-[#111019] text-[#D8D3E4] hover:border-[#8B5CF6]';
                              if (selectedOpt) {
                                if (isCorrect) {
                                  cls = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200';
                                } else if (isPicked) {
                                  cls = 'border-rose-400/60 bg-rose-500/15 text-rose-200';
                                } else {
                                  cls = 'border-white/8 bg-[#111019] text-[#777181] opacity-60';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  disabled={Boolean(selectedOpt)}
                                  onClick={() =>
                                    setPracticeAnswers((prev) => ({
                                      ...prev,
                                      [lesson.id]: opt,
                                    }))
                                  }
                                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium disabled:cursor-default ${cls}`}
                                >
                                  <span className="sdh-mono font-bold text-[#A78BFA]">
                                    {String.fromCharCode(65 + idx)}.
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {selectedOpt && (
                            <p
                              role="alert"
                              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                                selectedOpt === lesson.practice.answer
                                  ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                                  : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                              }`}
                            >
                              <strong>
                                {selectedOpt === lesson.practice.answer
                                  ? 'Correct!'
                                  : 'Not quite.'}
                              </strong>{' '}
                              {lesson.practice.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-white/10 pt-4">
                    <button
                      type="button"
                      disabled={isDone}
                      onClick={() => markComplete(lesson)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors disabled:cursor-default ${
                        isDone
                          ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          : 'bg-[#7C3AED] hover:bg-[#8B5CF6] text-white'
                      }`}
                    >
                      <Check size={14} />
                      {isDone ? 'Module Completed' : 'Mark as Complete'}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
