import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Binary, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { learningTracks, universeArticles } from '@/data/universe';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { SectionHeading } from '@/components/sdh/PlatformUI';

export const metadata: Metadata = {
  title: 'Learning',
  description:
    'Beginner-friendly web development roadmaps, binary fundamentals, and original developer guides.',
};

export default function LearningPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Learning Paths"
            title="Make the web"
            accent="make sense."
            description="Structured tracks spanning binary fundamentals, web standards, JavaScript state, and modern UI engineering."
          />
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <Image
              src="/universe-nebula.jpg"
              alt="Binary Language Hub interactive learning backdrop"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111019] via-[#111019]/85 to-[#1b1135]/70" />
            <div className="relative flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#A78BFA]/30 bg-[#8B5CF6]/25 text-[#C4B5FD]">
                <GraduationCap size={24} />
              </span>
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                  Featured Interactive Course
                </p>
                <h2 className="sdh-display text-xl font-bold text-white">
                  Binary Language Hub — 13 Lessons &amp; 77 Quiz Questions
                </h2>
                <p className="text-sm text-[#D4CEE2]">
                  Learn base-2 math, ASCII, UTF-8, logic gates, and practice live conversion.
                </p>
              </div>
            </div>
            <Link
              href="/binary-language-hub"
              className="relative mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-2.5 text-xs font-semibold text-white sm:mt-0"
            >
              <Binary size={14} /> Open Binary Hub
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {learningTracks.map((track, idx) => {
              const trackImages = [
                '/games/number-sprint.jpg',
                '/services/website-development.webp',
                '/games/pattern-detective.jpg',
                '/services/resume-cover-letter.webp',
              ];
              return (
                <Link
                  key={track.title}
                  href={'href' in track && track.href ? track.href : `/articles/${track.article}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] shadow-[var(--sdh-shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[#111019]">
                    <Image
                      src={trackImages[idx % trackImages.length]}
                      alt={track.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/85 via-[#090810]/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#EDE7FF]">
                      <span>0{idx + 1} · Track</span>
                      <Compass size={16} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="space-y-2.5">
                      <h3 className="sdh-display text-xl font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                        {track.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                        {track.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {track.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--sdh-text-secondary)]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sdh-accent-text)]">
                      Begin track <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="space-y-5 pt-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--sdh-accent-text)]">
              <Sparkles size={14} /> Original Field Notes
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {universeArticles.map((article, idx) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-5 transition-colors hover:border-[#8B5CF6]"
                >
                  <div className="space-y-1.5">
                    <span className="sdh-mono text-[11px] text-[var(--sdh-accent-text)]">
                      0{idx + 1} · {article.category} · {article.readTime}
                    </span>
                    <h3 className="sdh-display text-base font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                      {article.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--sdh-text-secondary)]">
                      {article.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="mt-1 shrink-0 text-[var(--sdh-text-muted)]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
