import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  BookOpen,
  BrainCircuit,
  Clock,
  Code2,
  Compass,
  FlaskConical,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { FUTURE_EXPERIENCE_MODULES } from "@/lib/mind-arena/types";
import { TiltCard3D } from "@/components/sdh/TiltCard3D";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { SdhBadge, SectionHeading } from "@/components/sdh/PlatformUI";

export const metadata: Metadata = {
  title: "Explore Ecosystem",
  description:
    "Explore live interactive applications inside SANDY DIGITAL HUB alongside upcoming modular experiences.",
};

const ACTIVE_PLATFORMS = [
  {
    title: "Mind Arena",
    badge: "Live Flagship",
    description:
      "Six playable cognitive games spanning reflex speed, memory recall, number sprinting, logic, and visual perception.",
    href: "/mind-arena",
    cta: "Enter Mind Arena",
    icon: BrainCircuit,
    image: "/portfolio/mind-arena-new.jpg",
  },
  {
    title: "Binary Language Hub",
    badge: "Integrated App",
    description:
      "Text-to-Binary transcoder, interactive terminal boot, 13 computing lessons, and 77 quiz challenges with local progress.",
    href: "/binary-language-hub",
    cta: "Launch Binary Hub",
    icon: Binary,
    image: "/games/number-sprint.jpg",
  },
  {
    title: "Sandy Coder Portfolio",
    badge: "Integrated App",
    description:
      "Developer showcase with real project screenshots, core technical stack, frontend/backend capabilities, and direct contact.",
    href: "/portfolio",
    cta: "Open Portfolio",
    icon: Code2,
    image: "/portfolio/portfolio3d-new.jpg",
  },
  {
    title: "Free Browser Tools",
    badge: "12 Utilities",
    description:
      "Client-side image processing, PDF conversion, QR generation, password utilities, and word counters.",
    href: "/tools",
    cta: "Open Toolbox",
    icon: Wrench,
    image: "/services/document-printing-color.webp",
  },
  {
    title: "Learning & Articles",
    badge: "Knowledge Hub",
    description:
      "Structured paths and developer field notes covering HTML semantics, JavaScript state, and responsive layouts.",
    href: "/learning",
    cta: "Start Learning",
    icon: BookOpen,
    image: "/services/resume-cover-letter.webp",
  },
  {
    title: "Projects & Labs",
    badge: "Archive",
    description:
      "Searchable directory of live software builds, prototypes, and experimental tools across the ecosystem.",
    href: "/projects",
    cta: "Browse Projects",
    icon: FlaskConical,
    image: "/services/website-development.webp",
  },
  {
    title: "Daily Discovery",
    badge: "Spotlight",
    description:
      "Daily rotating Mind Arena spotlight challenge and honest platform readiness status.",
    href: "/discover",
    cta: "Visit Discover",
    icon: Sparkles,
    image: "/universe-nebula.jpg",
  },
  {
    title: "User Dashboard",
    badge: "Workspace",
    description:
      "Manage account security, pinned favorite games, preferences, and connected service requests.",
    href: "/dashboard",
    cta: "Open Dashboard",
    icon: LayoutDashboard,
    image: "/hero-dashboard.png",
  },
  {
    title: "Utility Services",
    badge: "Legacy Support",
    description:
      "Guided facilitation requests, live order timeline tracking, document checklists, and partner centers.",
    href: "/services",
    cta: "Browse Services",
    icon: ShieldCheck,
    image: "/about-map.png",
  },
];

export default function ExplorePage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Ecosystem Directory"
            title="Explore"
            accent="SANDY DIGITAL HUB."
            description="Every live destination across the platform in one map. Upcoming experimental modules stay clearly labeled until built and verified."
          />
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--sdh-accent-text)]">
            <Compass size={15} />
            <span>Active Live Destinations ({ACTIVE_PLATFORMS.length})</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVE_PLATFORMS.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard3D
                  key={item.href}
                  maxTilt={5}
                  className="group overflow-hidden rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] shadow-[var(--sdh-shadow-sm)] hover:border-[#8B5CF6]"
                >
                  <Link href={item.href} className="flex h-full flex-col">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111019]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/85 via-[#090810]/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#090810]/70 text-[#C4B5FD] backdrop-blur-sm">
                          <Icon size={17} />
                        </span>
                        <SdhBadge tone="dark">{item.badge}</SdhBadge>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-1.5">
                        <h2 className="sdh-display text-xl font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                          {item.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-[var(--sdh-border)] pt-4 text-xs font-bold text-[var(--sdh-accent-text)]">
                        <span>{item.cta}</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </Link>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#090810] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Clock size={15} />
              <span>Upcoming Modules ({FUTURE_EXPERIENCE_MODULES.length})</span>
            </div>
            <span className="text-xs text-[#A8A1B8]">
              Clearly labeled as Coming Soon until ready
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FUTURE_EXPERIENCE_MODULES.map((mod) => {
              const anchorId = mod.href.split("#")[1] || mod.slug;
              return (
                <div
                  key={mod.slug}
                  id={anchorId}
                  className="space-y-4 rounded-3xl border border-white/10 bg-[#111019] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="sdh-mono text-[11px] uppercase tracking-wider text-[#9B93AC]">
                      {mod.slug}
                    </span>
                    <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      Coming Soon
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="sdh-display text-lg font-bold text-white">
                      {mod.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A8A1B8]">
                      {mod.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
