'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  ArrowLeftRight,
  Binary,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Terminal,
  Zap,
} from 'lucide-react';
import { lessons } from '@/data/binary-hub/lessons';
import { questions } from '@/data/binary-hub/questions';
import { BinaryRain } from './BinaryRain';
import { TerminalBoot } from './TerminalBoot';
import { BinaryTranslator } from './BinaryTranslator';
import { LessonsSection } from './LessonsSection';
import { QuizSection } from './QuizSection';

type HubTab = 'home' | 'translator' | 'learn' | 'quiz';

export function BinaryHubClient() {
  const [active, setActive] = useState<HubTab>('home');
  const [score, setScore] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [booting, setBooting] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const savedScore = Number(window.localStorage.getItem('blh-score'));
        if (Number.isFinite(savedScore) && savedScore >= 0) setScore(savedScore);

        const savedLessons = JSON.parse(
          window.localStorage.getItem('blh-completed-lessons') || '[]',
        );
        if (Array.isArray(savedLessons)) {
          setCompletedLessons(savedLessons.filter((x) => typeof x === 'string'));
        }

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const alreadyBooted = window.sessionStorage.getItem('blh_booted');
        if (!prefersReduced && !alreadyBooted) {
          setBooting(true);
        }
      } catch {
        // Ignore restricted storage
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const showToast = useCallback((msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleScoreUpdate = useCallback((earned: number) => {
    setScore((prev) => {
      const next = prev + earned;
      try {
        window.localStorage.setItem('blh-score', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleLessonComplete = useCallback((id: string) => {
    setCompletedLessons((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem('blh-completed-lessons', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const goTo = (tab: HubTab) => {
    setActive(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: HubTab; label: string; icon: typeof Binary }> = [
    { id: 'home', label: 'Overview', icon: Terminal },
    { id: 'translator', label: 'Translator', icon: ArrowLeftRight },
    { id: 'learn', label: 'Lessons', icon: BookOpen },
    { id: 'quiz', label: 'Quiz', icon: BrainCircuit },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip bg-[#090810] text-white">
      {booting && <TerminalBoot onComplete={() => setBooting(false)} />}
      <BinaryRain />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_50%_15%,rgba(91,33,182,0.22),transparent_60%),linear-gradient(180deg,rgba(9,8,16,0.68),rgba(9,8,16,0.92))]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Sub-app navigation strip */}
        <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#8B5CF6]/30 bg-[#111019]/90 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:px-4">
          <button
            type="button"
            onClick={() => goTo('home')}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED] text-white">
              <Binary size={18} />
            </span>
            <span>
              <strong className="block sdh-display text-sm font-extrabold tracking-wide text-white">
                BINARY <span className="text-[#A78BFA]">LANGUAGE HUB</span>
              </strong>
              <span className="block sdh-mono text-[9px] uppercase tracking-[0.16em] text-[#9B93AC]">
                Code the future_
              </span>
            </span>
          </button>

          <nav aria-label="Binary Language Hub navigation" className="flex flex-wrap items-center gap-1.5">
            {navItems.map(({ id, label, icon: Icon }) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => goTo(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : 'text-[#C6BEDA] hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <Icon size={14} /> {label}
                </button>
              );
            })}
            <span className="ml-1 inline-flex items-center gap-1 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-2 sdh-mono text-xs font-bold text-[#EDE7FF]">
              <Zap size={12} className="text-[#A78BFA]" /> {score} pts
            </span>
          </nav>
        </div>

        {/* Active View */}
        {active === 'home' && (
          <div className="space-y-14">
            <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 sdh-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EDE7FF]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" /> SYSTEM ONLINE // INTEGRATED APP
                </p>
                <h1 className="sdh-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl">
                  BINARY
                  <br />
                  <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
                    LANGUAGE HUB.
                  </span>
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#C6BEDA]">
                  Decode the digital world one bit at a time. Master base-2
                  conversion, ASCII/UTF-8 encoding, logic gates, and hardware
                  fundamentals through an interactive lab, structured lessons,
                  and a timed quiz engine.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => goTo('translator')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Binary size={16} /> Open Binary Lab
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo('learn')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-3 text-sm font-semibold text-white"
                  >
                    <BookOpen size={16} /> Start Learning
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo('quiz')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 hover:bg-[#8B5CF6]/25 px-5 py-3 text-sm font-semibold text-[#EDE7FF]"
                  >
                    <Zap size={16} /> Start Quiz
                  </button>
                </div>

                <div className="grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="sdh-display text-2xl font-extrabold text-white">
                      {lessons.length}
                    </div>
                    <div className="sdh-mono text-[10px] text-[#9B93AC]">LESSONS</div>
                  </div>
                  <div>
                    <div className="sdh-display text-2xl font-extrabold text-white">
                      {questions.length}
                    </div>
                    <div className="sdh-mono text-[10px] text-[#9B93AC]">QUESTIONS</div>
                  </div>
                  <div>
                    <div className="sdh-display text-2xl font-extrabold text-[#C4B5FD]">
                      {completedLessons.length}/{lessons.length}
                    </div>
                    <div className="sdh-mono text-[10px] text-[#9B93AC]">COMPLETED</div>
                  </div>
                </div>
              </div>

              {/* Terminal Diagnostics Card */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#111019] shadow-[0_32px_70px_-28px_rgba(139,92,246,0.5)]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#090810] px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="sdh-mono text-[11px] text-[#C4B5FD]">binary-core.sh</span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 sdh-mono text-[9px] font-bold text-emerald-300">
                      ACTIVE
                    </span>
                  </div>
                  <div className="space-y-2.5 p-6 sdh-mono text-xs leading-relaxed text-[#D8D3E4]">
                    <p>
                      <span className="text-[#A78BFA]">root@blh</span>:~$ ./diagnostics.sh
                    </p>
                    <p className="text-[#9B93AC]">[SYS] Mounting native Next.js module...</p>
                    <p>
                      <span className="text-emerald-300">✓</span> Transcoder{' '}
                      <span className="text-[#A78BFA]">[REALTIME]</span>
                    </p>
                    <p>
                      <span className="text-emerald-300">✓</span> Quiz bank{' '}
                      <span className="text-[#A78BFA]">[{questions.length} verified drills]</span>
                    </p>
                    <p>
                      <span className="text-emerald-300">✓</span> Curriculum{' '}
                      <span className="text-[#A78BFA]">[{lessons.length} lessons ready]</span>
                    </p>
                    <p>
                      <span className="text-emerald-300">✓</span> LocalStorage{' '}
                      <span className="text-[#A78BFA]">[SYNCED]</span>
                    </p>
                    <p className="pt-2 text-emerald-300">● All modules operational_</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Three Module Launch Cards */}
            <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  id: 'translator' as HubTab,
                  num: '01',
                  icon: ArrowLeftRight,
                  title: 'Binary Transcoder',
                  desc: 'Convert text into 8-bit binary chunks or decode raw bitstreams back into readable Unicode characters locally.',
                  cta: 'Launch Lab',
                },
                {
                  id: 'quiz' as HubTab,
                  num: '02',
                  icon: BrainCircuit,
                  title: 'Verification Drills',
                  desc: `${questions.length} questions across 10 computing categories with untimed Practice and 30s Timed Rush modes.`,
                  cta: 'Start Quiz',
                },
                {
                  id: 'learn' as HubTab,
                  num: '03',
                  icon: BookOpen,
                  title: 'Knowledge Curriculum',
                  desc: `${lessons.length} structured lessons spanning binary math, ASCII, UTF-8, Boolean logic, and security concepts.`,
                  cta: 'Browse Syllabus',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => goTo(card.id)}
                    className="group flex cursor-pointer flex-col justify-between gap-6 rounded-3xl border border-white/12 bg-[#111019] p-6 text-left transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B5CF6]/18 text-[#C4B5FD]">
                          <Icon size={20} />
                        </span>
                        <span className="sdh-mono text-[11px] text-[#9B93AC]">
                          {card.num} / MODULE
                        </span>
                      </div>
                      <h2 className="sdh-display text-xl font-bold text-white group-hover:text-[#C4B5FD]">
                        {card.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#B8B2C4]">{card.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A78BFA]">
                      {card.cta} <ChevronRight size={14} />
                    </span>
                  </button>
                );
              })}
            </section>
          </div>
        )}

        {active === 'translator' && <BinaryTranslator onToast={showToast} />}
        {active === 'learn' && (
          <LessonsSection
            completedLessons={completedLessons}
            onComplete={handleLessonComplete}
            onToast={showToast}
          />
        )}
        {active === 'quiz' && (
          <QuizSection onScoreUpdate={handleScoreUpdate} onToast={showToast} />
        )}
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-[95] inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-2xl ${
            toast.type === 'error'
              ? 'border-rose-400/50 bg-[#1f1018] text-rose-200'
              : 'border-emerald-400/45 bg-[#101c17] text-emerald-200'
          }`}
        >
          <CheckCircle2 size={15} />
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
