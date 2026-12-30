import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  BrainCircuit,
  Code2,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Gamepad2,
  Image as ImageIcon,
  Layers,
  LockKeyhole,
  QrCode,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  Zap,
  Grid3X3,
  Hash,
  ScanEye,
  Clock,
} from "lucide-react";
import {
  MIND_ARENA_GAMES,
  GAME_CATEGORY_LABELS,
  getDailyFeaturedGame,
  getGameRoute,
} from "@/lib/mind-arena/catalog";
import { FUTURE_EXPERIENCE_MODULES } from "@/lib/mind-arena/types";
import { universeArticles } from "@/data/universe";
import { SceneFrame } from "@/components/immersive3d/SceneFrame";
import { TiltCard3D } from "./TiltCard3D";
import { ScrollReveal } from "./ScrollReveal";
import { PerspectiveGrid } from "./PerspectiveGrid";
import { AnimatedCounter } from "./AnimatedCounter";
import { ActionLink, SdhBadge, SectionHeading } from "./PlatformUI";
import { LiveBinaryPreview } from "./LiveBinaryPreview";

const GAME_ICONS = {
  "reaction-rush": Zap,
  "memory-matrix": Grid3X3,
  "number-sprint": Hash,
  "pattern-detective": Sparkles,
  "odd-one-out": ScanEye,
  "memory-match": Layers,
} as const;

const DESTINATIONS = [
  {
    href: "/mind-arena",
    title: "Mind Arena",
    eyebrow: "Flagship · 6 Games",
    description:
      "Fast-paced browser challenges engineered for reflexes, spatial memory, scanning velocity, logic, and visual focus.",
    icon: BrainCircuit,
    cta: "Enter Arena",
  },
  {
    href: "/binary-language-hub",
    title: "Binary Language Hub",
    eyebrow: "Integrated App",
    description:
      "Interactive Text-to-Binary transcoder, 13 structured computing lessons, terminal boot experience, and a 77-question quiz engine.",
    icon: Binary,
    cta: "Launch Lab",
  },
  {
    href: "/portfolio",
    title: "Sandy Coder Portfolio",
    eyebrow: "Developer Showcase",
    description:
      "Explore Sandeep’s real engineering archive, full-stack systems, UI/UX case studies, technologies, and contact links natively.",
    icon: Code2,
    cta: "View Portfolio",
  },
  {
    href: "/tools",
    title: "Free Browser Tools",
    eyebrow: "12 Utilities",
    description:
      "Compress, crop, resize, convert images to PDF, build QR codes, check word counts, and generate strong passwords locally.",
    icon: Wrench,
    cta: "Open Toolbox",
  },
  {
    href: "/learning",
    title: "Learning & Articles",
    eyebrow: "Knowledge Hub",
    description:
      "Beginner-to-intermediate developer field notes and guided learning paths covering web fundamentals and responsive systems.",
    icon: BookOpen,
    cta: "Start Learning",
  },
  {
    href: "/projects",
    title: "Projects & Labs",
    eyebrow: "Ecosystem Archive",
    description:
      "Inspect live web apps, prototypes, interactive experiments, and the roadmap of upcoming modules inside the hub.",
    icon: FlaskConical,
    cta: "Explore Archive",
  },
];

const QUICK_TOOLS = [
  { href: "/image-tools/compress", title: "Image Compressor", tag: "Browser-local", icon: ImageIcon },
  { href: "/image-tools/image-to-pdf", title: "Image to PDF", tag: "Documents", icon: FileText },
  { href: "/image-tools/qr-generator", title: "QR & UPI Generator", tag: "Utilities", icon: QrCode },
  { href: "/tools/govt-photo-resizer", title: "Photo & Signature Resizer", tag: "Specs", icon: ImageIcon },
  { href: "/tools/word-counter", title: "Word Counter", tag: "Writing", icon: Type },
  { href: "/tools/password-generator", title: "Password Generator", tag: "Security", icon: LockKeyhole },
];

export function HomeLandingPage() {
  const daily = getDailyFeaturedGame();

  return (
    <div className="w-full overflow-x-clip">
      {/* ── 1. HERO (Adaptive White Editorial / Obsidian Dark / Royal Violet) ── */}
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20 lg:py-24">
        <PerspectiveGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_70%)] blur-3xl sdh-orb-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-16 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(91,33,182,0.16)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="space-y-7 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <SdhBadge tone="purple">
                <Sparkles size={12} /> SANDY DIGITAL HUB
              </SdhBadge>
              <span className="text-xs font-semibold tracking-[0.08em] text-[var(--sdh-text-muted)] uppercase">
                Explore Beyond Ordinary.
              </span>
            </div>

            <h1 className="sdh-display text-[2.65rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-[var(--sdh-text)] sm:text-6xl lg:text-[4.25rem]">
              Beyond Technology.
              <br />
              <span className="sdh-editorial italic font-normal sdh-text-gradient">
                Beyond Imagination.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--sdh-text-secondary)] sm:text-lg">
              A connected digital ecosystem for interactive cognitive challenges,
              binary computing education, free browser utilities, full-stack
              projects, and developer craftsmanship.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionLink href="/mind-arena" variant="primary">
                <Gamepad2 size={16} />
                <span>Enter Mind Arena</span>
                <ArrowRight size={15} />
              </ActionLink>
              <ActionLink href="/explore" variant="secondary">
                <Compass size={16} />
                <span>Explore Ecosystem</span>
              </ActionLink>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--sdh-border)] pt-6">
              <div>
                <div className="sdh-display text-2xl font-extrabold text-[var(--sdh-text)] sm:text-3xl">
                  <AnimatedCounter target={MIND_ARENA_GAMES.length} />
                </div>
                <p className="text-xs font-medium text-[var(--sdh-text-muted)]">
                  Playable Games
                </p>
              </div>
              <div>
                <div className="sdh-display text-2xl font-extrabold text-[var(--sdh-text)] sm:text-3xl">
                  <AnimatedCounter target={13} />
                </div>
                <p className="text-xs font-medium text-[var(--sdh-text-muted)]">
                  Binary Lessons
                </p>
              </div>
              <div>
                <div className="sdh-display text-2xl font-extrabold text-[var(--sdh-text)] sm:text-3xl">
                  <AnimatedCounter target={12} />
                </div>
                <p className="text-xs font-medium text-[var(--sdh-text-muted)]">
                  Browser Tools
                </p>
              </div>
            </div>
          </div>

          {/* 3D Interactive Obsidian Stage */}
          <div className="lg:col-span-5">
            <TiltCard3D
              maxTilt={5}
              className="relative overflow-hidden rounded-[2rem] border border-[#8B5CF6]/35 bg-[#090810] p-3 shadow-[0_38px_80px_-28px_rgba(91,33,182,0.48)]"
            >
              <div className="relative h-[22rem] w-full overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_55%_32%,rgba(139,92,246,0.34),transparent_56%),#090810] sm:h-[26rem]">
                <SceneFrame
                  variant="universe"
                  sceneKey="home-core"
                  accent="#8B5CF6"
                  secondary="#A78BFA"
                  className="h-full w-full"
                />

                {/* Corner UI status chips */}
                <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090810]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#EDE7FF] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                    Interactive 3D Core
                  </span>
                  <span className="sdh-mono text-[10px] font-semibold text-[#C4B5FD]">
                    SDH · v2
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#111019]/88 px-4 py-3 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                      Today’s Spotlight
                    </p>
                    <p className="truncate sdh-display text-sm font-bold text-white">
                      {daily.game.title}
                    </p>
                  </div>
                  <Link
                    href={getGameRoute(daily.game.slug)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#7C3AED] px-3 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6] transition-colors"
                  >
                    Play <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* ── 2. PLATFORM DESTINATIONS (Soft Lavender Band) ── */}
      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Ecosystem"
            title="Six connected"
            accent="destinations."
            description="Every experience runs natively on sandydigitalhub.org — unified navigation, persistent themes, and fast client-side interactivity."
            action={
              <ActionLink href="/explore" variant="secondary">
                View Full Map <ArrowUpRight size={15} />
              </ActionLink>
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((dest, idx) => {
              const Icon = dest.icon;
              return (
                <ScrollReveal key={dest.href} delay={idx * 0.05}>
                  <TiltCard3D
                    maxTilt={6}
                    className="group h-full rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-6 shadow-[var(--sdh-shadow-sm)] hover:border-[#8B5CF6] hover:shadow-[var(--sdh-shadow-md)] sm:p-7"
                  >
                    <Link
                      href={dest.href}
                      className="flex h-full flex-col justify-between gap-6"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/25 bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)] transition-transform duration-300 group-hover:scale-105">
                            <Icon size={22} />
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--sdh-text-muted)]">
                            {dest.eyebrow}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <h3 className="sdh-display text-xl font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)] transition-colors">
                            {dest.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                            {dest.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-[var(--sdh-border)] pt-4 text-xs font-bold text-[var(--sdh-accent-text)]">
                        <span>{dest.cta}</span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </Link>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. MIND ARENA FLAGSHIP (Deep Obsidian Black Band) ── */}
      <section className="relative overflow-hidden bg-[#090810] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_65%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            inverted
            eyebrow="Flagship Experience · Free to Play"
            title="Mind Arena"
            accent="challenges."
            description="Six browser-based cognitive games built for instant practice with keyboard and touch support. Zero account wall required."
            action={
              <ActionLink href="/mind-arena" variant="light">
                Launch Mind Arena <ArrowRight size={15} />
              </ActionLink>
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MIND_ARENA_GAMES.map((game, idx) => {
              const Icon = GAME_ICONS[game.slug];
              return (
                <ScrollReveal key={game.slug} delay={idx * 0.05}>
                  <TiltCard3D
                    maxTilt={6}
                    glareColor="rgba(167, 139, 250, 0.22)"
                    className="group h-full rounded-3xl border border-white/10 bg-[#111019] p-5 transition-colors hover:border-[#8B5CF6]/70"
                  >
                    <Link
                      href={getGameRoute(game.slug)}
                      className="flex h-full flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="relative mb-4 h-36 overflow-hidden rounded-2xl border border-white/10 bg-[#090810]">
                          <Image
                            src={`/games/${game.slug}.jpg`}
                            alt={`${game.title} cover artwork`}
                            fill
                            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 360px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090810]/70 via-transparent to-[#090810]/20"
                          />
                          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#090810]/78 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#EDE7FF] backdrop-blur-sm">
                            {GAME_CATEGORY_LABELS[game.category]}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="sdh-display text-lg font-bold text-white group-hover:text-[#C4B5FD] transition-colors">
                            {game.title}
                          </h3>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/18 text-[#C4B5FD]">
                            <Icon size={16} />
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A8A1B8]">
                          {game.shortDescription}
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-[#9B93AC]">
                          <Clock size={12} className="text-[#A78BFA]" />
                          {game.estimatedTimeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#C4B5FD]">
                          Play now <ArrowRight size={13} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. INTEGRATED APPS SHOWCASE (Binary Hub + Portfolio) ── */}
      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Integrated Ecosystem Apps"
            title="Built natively under"
            accent="one roof."
            description="No bouncing across separate domains. Explore the Binary Language Hub lab and the SANDY CODER developer portfolio directly inside SANDY DIGITAL HUB."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Live Interactive Binary Language Hub Widget */}
            <ScrollReveal variant="slide-left">
              <LiveBinaryPreview />
            </ScrollReveal>

            {/* Authentic SANDY CODER Portfolio Feature Card */}
            <ScrollReveal variant="slide-right">
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-6 shadow-[var(--sdh-shadow-sm)] sm:p-8">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <SdhBadge tone="purple">
                      <Code2 size={12} /> SANDY CODER
                    </SdhBadge>
                    <span className="sdh-mono text-[11px] font-semibold text-[var(--sdh-text-muted)]">
                      /portfolio
                    </span>
                  </div>

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#8B5CF6]/40 bg-[#111019]">
                      <Image
                        src="/portfolio/profile2.jpg"
                        alt="Sandy — UI/UX Designer & Full-Stack Developer"
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="sdh-display text-2xl font-bold text-[var(--sdh-text)]">
                        Developer Portfolio
                      </h3>
                      <p className="text-sm font-medium text-[var(--sdh-accent-text)]">
                        UI/UX Designer &amp; Fullstack Developer
                      </p>
                      <p className="text-sm text-[var(--sdh-text-secondary)]">
                        Real projects, screenshots, tech stack, and interactive
                        showcases migrated natively into the hub.
                      </p>
                    </div>
                  </div>

                  {/* Real screenshot preview strip */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { src: "/portfolio/mind-arena-new.jpg", label: "Mind Arena" },
                      { src: "/portfolio/portfolio3d-new.jpg", label: "3D Portfolio" },
                      { src: "/portfolio/qr-gendecoder-new.jpg", label: "QR Tool" },
                    ].map((shot) => (
                      <div
                        key={shot.src}
                        className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--sdh-border)] bg-[#111019]"
                      >
                        <Image
                          src={shot.src}
                          alt={shot.label}
                          fill
                          sizes="180px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090810]/95 via-[#090810]/70 to-transparent px-2.5 pb-1.5 pt-4 text-[10px] font-bold text-white">
                          {shot.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "UI/UX"].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--sdh-text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--sdh-border)] pt-5">
                  <span className="text-xs text-[var(--sdh-text-muted)]">
                    8+ Showcase Projects · Real Assets
                  </span>
                  <ActionLink href="/portfolio" variant="primary" className="py-2 text-xs min-h-[40px]">
                    Explore Portfolio <ArrowUpRight size={14} />
                  </ActionLink>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── 5. FREE TOOLS & UTILITIES (Soft Lavender Accent Band) ── */}
      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-lavender)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Free Everyday Utilities"
            title="Browser tools that respect"
            accent="your privacy."
            description="Practical image, PDF, text, and security utilities that run right in your browser without unnecessary uploads."
            action={
              <ActionLink href="/tools" variant="dark">
                Browse All 12 Tools <ArrowRight size={15} />
              </ActionLink>
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-5 shadow-[var(--sdh-shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate sdh-display text-sm font-bold text-[var(--sdh-text)]">
                        {tool.title}
                      </p>
                      <p className="text-xs text-[var(--sdh-text-muted)]">
                        {tool.tag}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[var(--sdh-text-muted)] transition-colors group-hover:text-[var(--sdh-accent-text)]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. TECHNOLOGY, LEARNING & HORIZON (Graphite Black Band) ── */}
      <section className="bg-[#111019] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                inverted
                eyebrow="Learning & Field Notes"
                title="Learn how modern"
                accent="software works."
                description="Clear, practical guides on the web, HTML semantics, JavaScript state, and responsive layouts — paired with Binary Language Hub modules."
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {universeArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/articles/${article.slug}`}
                    className="group rounded-2xl border border-white/10 bg-[#090810] p-5 transition-colors hover:border-[#8B5CF6]/65"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#A78BFA]">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="mt-2 sdh-display text-base font-bold text-white group-hover:text-[#C4B5FD]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A8A1B8]">
                      {article.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[#8B5CF6]/28 bg-gradient-to-b from-[#1a1333] to-[#090810] p-6 sm:p-7">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
                    <Cpu size={14} /> On the Horizon
                  </span>
                  <h3 className="sdh-display text-2xl font-bold text-white">
                    Next-wave experiments
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8B2C4]">
                    Upcoming modular experiences clearly labeled while in
                    planning — no fake launch promises.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {FUTURE_EXPERIENCE_MODULES.slice(0, 5).map((mod) => (
                      <li
                        key={mod.slug}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#090810]/70 px-4 py-3 text-sm"
                      >
                        <span className="font-semibold text-white">
                          {mod.title}
                        </span>
                        <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Planned
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/experiments"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4B5FD] hover:text-white"
                >
                  Explore labs &amp; roadmap <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. FREE CORE + OPTIONAL PRO (Adaptive White Surface) ── */}
      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionHeading
                eyebrow="Open Access Model"
                title="Free core forever."
                accent="Optional extras."
                description="Everyone on the internet can play Mind Arena, learn in Binary Language Hub, read guides, and use browser tools free. Optional accounts, custom studio builds, and future Pro perks keep the platform evolving."
              />
              <div className="flex flex-wrap gap-3">
                <ActionLink href="/pricing" variant="primary">
                  Compare Access Tiers <ArrowRight size={15} />
                </ActionLink>
                <ActionLink href="/dashboard" variant="secondary">
                  Open Dashboard
                </ActionLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-6 space-y-3">
                <SdhBadge tone="emerald">
                  <ShieldCheck size={12} /> Free Core
                </SdhBadge>
                <h3 className="sdh-display text-xl font-bold text-[var(--sdh-text)]">
                  Open to everyone
                </h3>
                <ul className="space-y-2 text-sm text-[var(--sdh-text-secondary)]">
                  <li>• All 6 Mind Arena games</li>
                  <li>• Binary Language Hub lab &amp; quiz</li>
                  <li>• Browser-based tools &amp; guides</li>
                  <li>• Full portfolio &amp; project archive</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-[#8B5CF6]/45 bg-[#111019] p-6 text-white space-y-3">
                <SdhBadge tone="purple">
                  <Sparkles size={12} /> Optional Pro &amp; Studio
                </SdhBadge>
                <h3 className="sdh-display text-xl font-bold text-white">
                  Built for more
                </h3>
                <ul className="space-y-2 text-sm text-[#C6BEDA]">
                  <li>• Account workspace &amp; saved requests</li>
                  <li>• Extended history (roadmap)</li>
                  <li>• Bespoke web &amp; UI engineering</li>
                  <li>• No pay-to-win game advantages</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. FINAL PURPLE GRADIENT CTA ── */}
      <section className="relative overflow-hidden sdh-purple-gradient py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-24 h-96 w-96 rounded-full border border-white/15"
        />
        <div className="relative mx-auto max-w-4xl space-y-6 px-4 text-center sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EDE7FF]">
            SANDY DIGITAL HUB · EXPLORE BEYOND ORDINARY.
          </p>
          <h2 className="sdh-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            Step into the{" "}
            <span className="sdh-editorial italic font-normal text-[#EDE7FF]">
              next dimension
            </span>{" "}
            of the web.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#EDE7FF]/90">
            Jump into a quick cognitive challenge, decode binary fundamentals,
            or explore real software engineering builds — all in one fast,
            accessible ecosystem.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ActionLink href="/mind-arena" variant="light">
              Play Mind Arena <ArrowRight size={15} />
            </ActionLink>
            <ActionLink href="/binary-language-hub" variant="ghost">
              Launch Binary Hub
            </ActionLink>
            <ActionLink href="/contact" variant="ghost">
              Get in Touch
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
