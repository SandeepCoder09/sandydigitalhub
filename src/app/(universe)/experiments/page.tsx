import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3, FlaskConical, Sparkles } from 'lucide-react';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { SectionHeading } from '@/components/sdh/PlatformUI';

export const metadata: Metadata = {
  title: 'Experiments & Roadmap',
  description:
    'Explore the upcoming module roadmap and creative technology experiments at SANDY DIGITAL HUB.',
};

export default function ExperimentsPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Open Workbench"
            title="Ideas still"
            accent="becoming."
            description="Experiments clearly separated from live features so you always know what is ready today and what is planned next."
          />
        </div>
      </section>

      <section className="bg-[var(--sdh-bg-soft)] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 text-white sm:flex sm:items-center sm:gap-6 sm:p-8">
            <Image
              src="/universe-nebula.jpg"
              alt="Cosmic experiments roadmap visual"
              fill
              sizes="(max-width: 1024px) 100vw, 1000px"
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111019] via-[#111019]/80 to-transparent" />
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#A78BFA]/35 bg-[#8B5CF6]/25 text-[#C4B5FD]">
              <FlaskConical size={26} />
            </span>
            <div className="relative mt-4 space-y-1.5 sm:mt-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                Honest Roadmap
              </p>
              <h2 className="sdh-display text-2xl font-bold text-white">
                Make room for the next question.
              </h2>
              <p className="text-sm leading-relaxed text-[#D4CEE2]">
                None of the items below are disguised as finished demos. Each module ships only once engineered, tested, and verified.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {FUTURE_EXPERIENCE_MODULES.map((mod, idx) => (
              <article
                key={mod.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <span className="sdh-mono text-xs font-bold text-[var(--sdh-accent-text)] mt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-[var(--sdh-text-secondary)]">{mod.tagline}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-amber-400/40 bg-amber-500/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 sm:self-center">
                  <Clock3 size={12} /> Coming Soon
                </span>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 pt-4 text-sm text-[var(--sdh-text-secondary)]">
            <Sparkles size={15} className="text-[#7C3AED]" />
            <span>Have an experiment idea?</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-[var(--sdh-accent-text)] hover:underline"
            >
              Say hello <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
