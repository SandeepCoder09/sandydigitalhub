'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, Compass, Globe2, ShieldCheck, Sparkles } from 'lucide-react';

export function PlatformHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--sdh-border-subtle)] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 sdh-grid-backdrop opacity-40" />
      <div className="pointer-events-none absolute -right-32 top-[-180px] h-[420px] w-[420px] rounded-full bg-[var(--sdh-primary)] opacity-[0.10] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--sdh-border)] bg-[var(--sdh-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--sdh-text-secondary)]">
            <Sparkles size={14} className="text-[var(--sdh-primary)]" />
            Built for curious minds
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[var(--sdh-text)]">
            Find your next
            <br />
            <span className="text-[var(--sdh-primary)]">digital edge.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--sdh-text-secondary)] sm:text-lg lg:mx-0">
            A human-friendly place to challenge your thinking, simplify everyday tasks, and turn ambitious ideas into
            polished digital products.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/mind-arena"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-[var(--sdh-primary)] px-6 text-sm font-bold text-white shadow-[0_16px_35px_-18px_var(--sdh-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sdh-primary-hover)]"
            >
              <BrainCircuit size={18} />
              Play Mind Arena
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/explore"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] px-6 text-sm font-bold text-[var(--sdh-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--sdh-primary)]"
            >
              <Compass size={18} className="text-[var(--sdh-primary)]" />
              Explore the platform
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs font-semibold text-[var(--sdh-text-muted)] lg:justify-start">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[var(--sdh-primary)]" /> No account to start
            </span>
            <span className="flex items-center gap-2">
              <Globe2 size={15} className="text-[var(--sdh-primary)]" /> Open on any device
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-[var(--sdh-primary)] opacity-[0.06] blur-2xl" />
          <div className="relative rounded-[28px] border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-4 shadow-[0_30px_80px_-50px_rgba(76,29,149,.45)] sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--sdh-border-subtle)] pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--sdh-text-muted)]">
                  Today&apos;s pulse
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[var(--sdh-text)]">Mind Arena</p>
              </div>
              <span className="rounded-full border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--sdh-primary)]">
                Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 py-5">
              {[
                ['6', 'skill games'],
                ['Free', 'to begin'],
                ['Instant', 'guest play'],
                ['One', 'connected hub'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="min-w-0 rounded-2xl border border-[var(--sdh-border-subtle)] bg-[var(--sdh-bg-soft)] p-3 sm:p-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="break-normal font-display text-[clamp(1.35rem,5vw,1.5rem)] font-bold text-[var(--sdh-text)]">{value}</div>
                  <div className="mt-1 break-normal text-xs text-[var(--sdh-text-muted)]">{label}</div>
                </div>
              ))}
            </div>

            <Link
              href="/mind-arena/reaction-rush"
              className="group flex items-center justify-between rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg)] px-4 py-4"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--sdh-primary)]">Quick start</p>
                <p className="mt-1 font-display text-base font-bold text-[var(--sdh-text)]">Reaction Rush</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sdh-border)] transition-all group-hover:border-[var(--sdh-primary)] group-hover:bg-[var(--sdh-primary)] group-hover:text-white">
                <ArrowRight size={17} />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
