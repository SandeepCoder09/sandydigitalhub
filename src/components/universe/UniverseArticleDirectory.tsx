'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock3, Search, X } from 'lucide-react';
import { universeArticles } from '@/data/universe';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { SectionHeading } from '@/components/sdh/PlatformUI';

const CATEGORIES = [
  'All topics',
  ...Array.from(new Set(universeArticles.map((article) => article.category))),
];

export function UniverseArticleDirectory() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');

  const articles = useMemo(
    () =>
      universeArticles.filter((article) => {
        const matchesCat = category === 'All topics' || article.category === category;
        const text = `${article.title} ${article.category} ${article.excerpt} ${article.level}`.toLowerCase();
        return matchesCat && text.includes(query.trim().toLowerCase());
      }),
    [category, query],
  );

  const featured = articles[0];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Articles & Field Notes"
            title="Notes from"
            accent="the web."
            description="Practical, beginner-friendly guides about how browsers, HTML, JavaScript, and responsive layouts work."
          />
        </div>
      </section>

      <section className="bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="sdh-surface flex flex-col gap-4 rounded-3xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative max-w-md flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sdh-accent-text)]"
              />
              <span className="sr-only">Search articles</span>
              <input
                id="articles-search"
                name="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] py-2.5 pl-10 pr-9 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--sdh-text-muted)]"
                >
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {featured && !query && category === 'All topics' && (
            <Link
              href={`/articles/${featured.slug}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] text-white transition-all hover:border-[#A78BFA]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative min-h-[200px] md:col-span-5">
                  <Image
                    src="/services/website-development.webp"
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111019]/75 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#111019]" />
                </div>
                <div className="space-y-4 p-7 sm:p-9 md:col-span-7">
                  <span className="inline-flex rounded-full border border-[#A78BFA]/35 bg-[#8B5CF6]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#EDE7FF]">
                    Featured Field Note · {featured.category}
                  </span>
                  <h2 className="sdh-display text-2xl font-bold text-white group-hover:text-[#C4B5FD] sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-[#C6BEDA] sm:text-base">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 pt-2 text-xs text-[#A78BFA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 size={13} /> {featured.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      Read guide <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {articles.length ? (
            <div className="space-y-3">
              {articles.map((article, idx) => {
                const articleImages = [
                  '/services/website-development.webp',
                  '/services/resume-cover-letter.webp',
                  '/games/pattern-detective.jpg',
                  '/games/memory-matrix.jpg',
                ];
                return (
                  <Link
                    key={article.slug}
                    href={`/articles/${article.slug}`}
                    className="group flex flex-col gap-4 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-4 transition-all hover:border-[#8B5CF6] sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[#111019] sm:h-24 sm:w-36">
                      <Image
                        src={articleImages[idx % articleImages.length]}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 144px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <span className="sdh-mono text-[11px] font-semibold text-[var(--sdh-accent-text)]">
                        0{idx + 1} · {article.category} · {article.level} · {article.readTime}
                      </span>
                      <h3 className="sdh-display text-lg font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                        {article.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                        {article.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight size={18} className="hidden shrink-0 text-[var(--sdh-text-muted)] sm:block" />
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="sdh-surface space-y-3 rounded-3xl p-10 text-center">
              <p className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                No matching articles found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All topics');
                }}
                className="cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
