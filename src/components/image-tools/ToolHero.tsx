"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ToolHeroProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

export function ToolHero({ icon, title, description, badge }: ToolHeroProps) {
  return (
    <div className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)]">
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-25">
        <Image
          src="/auth-bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--sdh-bg)] via-[var(--sdh-bg)]/90 to-[var(--sdh-bg)]/70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 text-[var(--sdh-text-muted)] hover:text-[var(--sdh-accent-text)] transition-colors text-sm font-medium mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Tools
        </Link>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#5B21B6] to-[#8B5CF6] flex items-center justify-center shadow-[0_18px_36px_-14px_rgba(124,58,237,0.65)] shrink-0">
            <span className="text-white">{icon}</span>
          </div>
          <div>
            {badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)] text-xs font-bold mb-2 border border-[var(--sdh-border-strong)]">
                {badge}
              </span>
            )}
            <h1 className="sdh-display text-3xl md:text-4xl font-bold text-[var(--sdh-text)]">{title}</h1>
            <p className="text-[var(--sdh-text-secondary)] mt-2 text-base sm:text-lg max-w-2xl">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
