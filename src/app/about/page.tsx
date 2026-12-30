import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { ActionLink, SdhBadge, SectionHeading } from "@/components/sdh/PlatformUI";

export const metadata: Metadata = {
  title: "About",
  description:
    "About SANDY DIGITAL HUB — Explore Beyond Ordinary. An interactive technology platform built by Sandeep.",
};

const PILLARS = [
  {
    icon: BrainCircuit,
    title: "Interactive Play",
    desc: "Mind Arena offers six fast cognitive games covering reflex speed, spatial memory, scanning velocity, logic, and visual perception.",
  },
  {
    icon: Binary,
    title: "Hands-On Learning",
    desc: "Binary Language Hub teaches base-2 math, ASCII, UTF-8, logic gates, and cybersecurity through a real transcoder, 13 lessons, and 77 quiz questions.",
  },
  {
    icon: Wrench,
    title: "Privacy-First Tools",
    desc: "Twelve free everyday utilities for images, PDFs, QR codes, passwords, and text run directly in your browser wherever supported.",
  },
  {
    icon: Code2,
    title: "Craft & Engineering",
    desc: "Built as an evolving Next.js & TypeScript platform alongside the integrated SANDY CODER developer portfolio and project archive.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-16 sm:py-24">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-5xl space-y-6 px-4 text-center sm:px-6 lg:px-8">
          <SdhBadge tone="purple">
            <Sparkles size={12} /> About the Platform
          </SdhBadge>
          <h1 className="sdh-display text-4xl font-extrabold tracking-[-0.035em] text-[var(--sdh-text)] sm:text-6xl">
            Explore Beyond{" "}
            <span className="sdh-editorial italic font-normal sdh-text-gradient">
              Ordinary.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--sdh-text-secondary)] sm:text-lg">
            SANDY DIGITAL HUB is a futuristic technology ecosystem built for
            curious minds on the internet — bringing interactive games,
            foundational computer science learning, free browser tools, and real
            software projects under one domain.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ActionLink href="/mind-arena" variant="primary">
              Enter Mind Arena <ArrowRight size={15} />
            </ActionLink>
            <ActionLink href="/portfolio" variant="secondary">
              Meet the Creator
            </ActionLink>
          </div>
          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] shadow-[0_32px_68px_-28px_rgba(91,33,182,0.55)]">
            <div className="relative aspect-[21/9] w-full">
              <Image
                src="/auth-bg.png"
                alt="SANDY DIGITAL HUB futuristic technology ecosystem"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Pillars"
            title="Four core pillars."
            accent="One hub."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="space-y-4 rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-6 shadow-[var(--sdh-shadow-sm)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]">
                    <Icon size={20} />
                  </span>
                  <h3 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#090810] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
              Architecture &amp; Integrity
            </p>
            <h2 className="sdh-display text-3xl font-bold text-white sm:text-4xl">
              Real engineering, honest status.
            </h2>
            <p className="text-sm leading-relaxed text-[#B8B2C4] sm:text-base">
              Built on Next.js App Router, React, TypeScript, Tailwind CSS,
              MongoDB, and Auth.js. Core experiences stay free for everyone, and
              features still in development are clearly marked instead of
              disguised behind placeholder statistics.
            </p>
            <div className="relative mt-4 aspect-[16/10] w-full max-w-md overflow-hidden rounded-3xl border border-[#8B5CF6]/30 bg-[#111019]">
              <Image
                src="/about-map.png"
                alt="SANDY DIGITAL HUB connected platform architecture from Kanpur, Uttar Pradesh"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
            {[
              { icon: Globe, title: "Open Web", desc: "Free core tools, games, and lessons accessible without signup walls." },
              { icon: ShieldCheck, title: "Privacy First", desc: "Browser-local processing for binary labs and utility tools." },
              { icon: Cpu, title: "Modern Stack", desc: "TypeScript, Next.js 16, Three.js, Framer Motion & MongoDB." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="space-y-3 rounded-2xl border border-white/10 bg-[#111019] p-5"
                >
                  <Icon size={20} className="text-[#A78BFA]" />
                  <h3 className="sdh-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#A8A1B8]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 sm:p-8">
            <div>
              <h3 className="sdh-display text-xl font-bold text-white">
                Want to collaborate or report feedback?
              </h3>
              <p className="mt-1 text-sm text-[#A8A1B8]">
                Reach out directly through our contact page or explore Sandeep’s
                portfolio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8B5CF6]"
              >
                Contact Us <ArrowRight size={14} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#A78BFA]"
              >
                Utility Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
