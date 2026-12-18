'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Wraps the application tree so Framer Motion honors the OS reduced-motion preference globally.
 */
export function PlatformMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export interface PlatformBadgeProps {
  children: ReactNode;
  tone?: 'purple' | 'cyan' | 'emerald' | 'amber' | 'slate';
  className?: string;
}

const BADGE_STYLES: Record<NonNullable<PlatformBadgeProps['tone']>, string> = {
  purple: 'bg-[color-mix(in_srgb,var(--sdh-primary)_14%,var(--sdh-surface))] text-[var(--sdh-primary)] border-[color-mix(in_srgb,var(--sdh-primary)_38%,transparent)]',
  cyan: 'bg-[#22D3EE]/12 text-[#67E8F9] border-[#22D3EE]/35',
  emerald: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/30',
  amber: 'bg-amber-500/12 text-amber-300 border-amber-400/30',
  slate: 'bg-slate-800/80 text-slate-300 border-slate-700/80',
};

export function PlatformBadge({
  children,
  tone = 'purple',
  className,
}: PlatformBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]',
        BADGE_STYLES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface GlassPanelProps {
  children: ReactNode;
  elevated?: boolean;
  className?: string;
}

export function GlassPanel({
  children,
  elevated = false,
  className,
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-300',
        elevated ? 'sdh-glass-elevated' : 'sdh-glass',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowTone?: PlatformBadgeProps['tone'];
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowTone = 'cyan',
  title,
  description,
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered
          ? 'items-center text-center mx-auto max-w-3xl'
          : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'max-w-2xl' : 'max-w-2xl')}>
        {eyebrow && <PlatformBadge tone={eyebrowTone}>{eyebrow}</PlatformBadge>}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--sdh-text)] leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface EmptyTelemetryCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  badgeText?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyTelemetryCard({
  icon,
  title,
  description,
  badgeText = 'Awaiting Backend Sync',
  action,
  className,
}: EmptyTelemetryCardProps) {
  return (
    <GlassPanel className={cn('p-6 sm:p-8 text-center space-y-4', className)}>
      <div className="mx-auto w-12 h-12 rounded-2xl bg-[#17152B] border border-[#8B5CF6]/30 text-[#22D3EE] flex items-center justify-center">
        {icon}
      </div>
      <div className="space-y-2 max-w-md mx-auto">
        <PlatformBadge tone="slate">{badgeText}</PlatformBadge>
        <h3 className="font-display text-lg font-semibold text-slate-100">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{description}</p>
      </div>
      {action && <div className="pt-1 flex justify-center">{action}</div>}
    </GlassPanel>
  );
}
