'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Code2,
  Layers,
  MapPin,
  Monitor,
  Palette,
  Server,
  Sparkles,
  X,
} from 'lucide-react';

function InstagramMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
import {
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  type PortfolioProjectItem,
} from '@/data/portfolio';
import { PerspectiveGrid } from '@/components/sdh/PerspectiveGrid';
import { TiltCard3D } from '@/components/sdh/TiltCard3D';
import { ScrollReveal } from '@/components/sdh/ScrollReveal';
import { ActionLink, SdhBadge, SectionHeading } from '@/components/sdh/PlatformUI';

const CATEGORIES = [
  'All',
  'Interactive & 3D',
  'Apps & PWAs',
  'Tools & Learning',
  'Web & UI',
] as const;

const CAPABILITY_ICONS = [Monitor, Palette, Code2, Server];

export function SandyCoderPortfolioClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full overflow-x-clip">
      {/* ── 1. DEVELOPER HERO ── */}
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20 lg:py-24">
        <PerspectiveGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <SdhBadge tone="purple">
                <Code2 size={12} /> {PORTFOLIO_PROFILE.brand}
              </SdhBadge>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--sdh-text-muted)]">
                {PORTFOLIO_PROFILE.subtitle}
              </span>
            </div>

            <h1 className="sdh-display text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--sdh-text)] sm:text-6xl">
              <span className="sdh-editorial italic font-normal sdh-text-gradient">
                Hello, I’m
              </span>{' '}
              {PORTFOLIO_PROFILE.name}.
            </h1>

            <p className="sdh-display text-lg font-semibold text-[var(--sdh-accent-text)] sm:text-2xl">
              {PORTFOLIO_PROFILE.role}
            </p>

            <p className="max-w-xl text-base leading-relaxed text-[var(--sdh-text-secondary)]">
              Where design meets code. I craft visually striking, responsive,
              and dynamic web experiences — turning ideas into accessible,
              working digital products.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#portfolio-projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#5B21B6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(124,58,237,0.75)] transition-all"
              >
                <Layers size={16} /> Explore Projects
              </a>
              <ActionLink href="/contact" variant="secondary">
                Get in Touch <ArrowRight size={15} />
              </ActionLink>
              <a
                href={PORTFOLIO_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram profile ${PORTFOLIO_PROFILE.instagramHandle}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface)] px-4 text-sm font-semibold text-[var(--sdh-text)] transition-colors hover:border-[#8B5CF6]"
              >
                <InstagramMark size={17} />
                <span>{PORTFOLIO_PROFILE.instagramHandle}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-[var(--sdh-border)] pt-6 text-xs text-[var(--sdh-text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#7C3AED]" />
                {PORTFOLIO_PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#7C3AED]" />
                Replies {PORTFOLIO_PROFILE.responseTime.toLowerCase()}
              </span>
            </div>
          </div>

          {/* Profile Portrait Frame */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md">
            <TiltCard3D
              maxTilt={6}
              className="relative overflow-hidden rounded-[2rem] border border-[#8B5CF6]/40 bg-[#111019] p-3 shadow-[0_36px_72px_-26px_rgba(91,33,182,0.45)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#090810]">
                <Image
                  src={PORTFOLIO_PROFILE.profileImage}
                  alt="Sandy — Developer Portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090810] via-[#090810]/55 to-transparent p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="sdh-display text-lg font-bold text-white">
                        {PORTFOLIO_PROFILE.fullName}
                      </p>
                      <p className="sdh-mono text-[11px] uppercase tracking-[0.12em] text-[#C4B5FD]">
                        {PORTFOLIO_PROFILE.instagramHandle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
                      <Sparkles size={11} /> Open to work
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT & AUTHENTIC STACK ── */}
      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal variant="slide-left" className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[var(--sdh-border)] bg-[#111019] shadow-[var(--sdh-shadow-md)]">
              <div className="relative aspect-[4/4] w-full bg-[#090810]">
                <Image
                  src={PORTFOLIO_PROFILE.aboutImage}
                  alt="Sandeep — Fullstack Developer portrait"
                  fill
                  sizes="(max-width: 1024px) 95vw, 480px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-4 p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                  Focus Breakdown
                </p>
                {PORTFOLIO_PROFILE.skillHighlights.map((item) => (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{item.label}</span>
                      <span className="sdh-mono text-[#C4B5FD]">{item.percent}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{ width: `${item.percent}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#EDE7FF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" className="space-y-7 lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title="Design meets"
              accent="Development."
            />

            <div className="space-y-4 text-sm leading-relaxed text-[var(--sdh-text-secondary)] sm:text-base">
              {PORTFOLIO_PROFILE.bio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sdh-surface space-y-3 rounded-2xl p-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--sdh-accent-text)]">
                  <Code2 size={14} /> Frontend Expertise
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_PROFILE.frontendSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--sdh-text)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sdh-surface space-y-3 rounded-2xl p-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--sdh-accent-text)]">
                  <Server size={14} /> Backend &amp; Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_PROFILE.backendAndTools.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--sdh-text)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 3. CAPABILITIES (Deep Black Band) ── */}
      <section className="bg-[#090810] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            inverted
            eyebrow="What I Do"
            title="Core engineering"
            accent="capabilities."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_PROFILE.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx] ?? Code2;
              return (
                <div
                  key={cap.title}
                  className="space-y-4 rounded-3xl border border-white/10 bg-[#111019] p-6 transition-colors hover:border-[#8B5CF6]/65"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B5CF6]/18 text-[#C4B5FD]">
                    <Icon size={20} />
                  </span>
                  <h3 className="sdh-display text-lg font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8B2C4]">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. COMPLETE PROJECT SHOWCASE ── */}
      <section
        id="portfolio-projects"
        className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Selected & Complete Work"
              title="Built with real"
              accent="craft."
              description="Every project screenshot below is served locally from the integrated SANDY CODER repository assets."
            />

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                        : 'border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
                <TiltCard3D
                  key={project.id}
                  maxTilt={5}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] shadow-[var(--sdh-shadow-sm)] hover:border-[#8B5CF6] hover:shadow-[var(--sdh-shadow-md)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111019]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 95vw, (max-width: 1200px) 48vw, 390px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#090810]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#EDE7FF] backdrop-blur-sm">
                      {project.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div className="space-y-2.5">
                      <h3 className="sdh-display text-xl font-bold text-[var(--sdh-text)]">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--sdh-text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[var(--sdh-border)] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="cursor-pointer text-xs font-semibold text-[var(--sdh-text-secondary)] hover:text-[var(--sdh-accent-text)]"
                      >
                        Quick preview
                      </button>

                      {project.href ? (
                        project.external ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6]"
                          >
                            Visit <ArrowUpRight size={13} />
                          </a>
                        ) : (
                          <Link
                            href={project.href}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6]"
                          >
                            Launch <ArrowRight size={13} />
                          </Link>
                        )
                      ) : (
                        <span className="sdh-mono text-[11px] text-[var(--sdh-text-muted)]">
                          Showcase
                        </span>
                      )}
                    </div>
                  </div>
                </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CONTACT & SOCIALS CTA (Purple Gradient) ── */}
      <section className="sdh-purple-gradient py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-center sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EDE7FF]">
            Let’s build together
          </p>
          <h2 className="sdh-display text-3xl font-extrabold sm:text-5xl">
            Have an idea worth{' '}
            <span className="sdh-editorial italic font-normal text-[#EDE7FF]">
              shipping?
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#EDE7FF]/90">
            Available for freelance collaborations, UI/UX systems, and
            full-stack web applications.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ActionLink href="/contact" variant="light">
              Start a Conversation <ArrowRight size={15} />
            </ActionLink>
            <ActionLink href={PORTFOLIO_PROFILE.instagramUrl} variant="ghost" external>
              <InstagramMark size={15} /> Instagram ({PORTFOLIO_PROFILE.instagramHandle})
            </ActionLink>
          </div>
        </div>
      </section>

      {/* Project Quick Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#111019] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#090810]">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="600px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#090810]/80 text-white hover:bg-[#7C3AED]"
              >
                <X size={17} />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <div className="space-y-1">
                <SdhBadge tone="purple">{activeProject.tag}</SdhBadge>
                <h3 className="pt-2 sdh-display text-2xl font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C6BEDA]">
                  {activeProject.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-[#090810] px-2.5 py-1 text-xs font-medium text-[#EDE7FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-end gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Close
                </button>
                {activeProject.href &&
                  (activeProject.external ? (
                    <a
                      href={activeProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]"
                    >
                      Open Live Site <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <Link
                      href={activeProject.href}
                      onClick={() => setActiveProject(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]"
                    >
                      Open in Hub <ArrowRight size={13} />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
