import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type BadgeTone = "purple" | "dark" | "light" | "emerald" | "amber" | "danger";

const BADGE_CLASSES: Record<BadgeTone, string> = {
  purple:
    "bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)] border-[color-mix(in_srgb,var(--sdh-primary)_35%,transparent)]",
  dark: "bg-[#111019] text-[#EDE7FF] border-white/15",
  light: "bg-[#FFFFFF] text-[#090810] border-[#E6E0EF]",
  emerald:
    "bg-[var(--sdh-success-soft)] text-[var(--sdh-success)] border-[color-mix(in_srgb,var(--sdh-success)_32%,transparent)]",
  amber:
    "bg-[var(--sdh-warning-soft)] text-[var(--sdh-warning)] border-[color-mix(in_srgb,var(--sdh-warning)_32%,transparent)]",
  danger:
    "bg-[var(--sdh-danger-soft)] text-[var(--sdh-danger)] border-[color-mix(in_srgb,var(--sdh-danger)_32%,transparent)]",
};

export function SdhBadge({
  children,
  tone = "purple",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] leading-none",
        BADGE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  as = "h2",
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  inverted = false,
  action,
  className,
}: {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  const centered = align === "center";
  const HeadingTag = as;
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered
          ? "items-center text-center mx-auto max-w-3xl"
          : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("space-y-3.5", centered ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow && (
          <p
            className={cn(
              "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]",
              inverted ? "text-[#C4B5FD]" : "text-[var(--sdh-accent-text)]",
            )}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]"
            />
            {eyebrow}
          </p>
        )}
        <HeadingTag
          className={cn(
            "sdh-display font-bold tracking-[-0.03em] leading-[1.08] text-balance",
            as === "h1"
              ? "text-3xl sm:text-5xl lg:text-[3.35rem]"
              : "text-3xl sm:text-4xl lg:text-[2.75rem]",
            inverted ? "text-white" : "text-[var(--sdh-text)]",
          )}
        >
          {title}{" "}
          {accent && (
            <span
              className={cn(
                "sdh-editorial italic font-normal",
                inverted ? "text-[#C4B5FD]" : "text-[#7C3AED] dark:text-[#A78BFA]",
              )}
            >
              {accent}
            </span>
          )}
        </HeadingTag>
        {description && (
          <p
            className={cn(
              "text-sm sm:text-base leading-relaxed",
              inverted ? "text-[#C6BEDA]" : "text-[var(--sdh-text-secondary)]",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const styles: Record<string, string> = {
    primary:
      "bg-[#7C3AED] hover:bg-[#5B21B6] text-white border border-transparent shadow-[0_14px_30px_-14px_rgba(124,58,237,0.75)]",
    secondary:
      "bg-[var(--sdh-surface)] hover:bg-[var(--sdh-bg-lavender)] text-[var(--sdh-text)] border border-[var(--sdh-border-strong)]",
    dark: "bg-[#090810] hover:bg-[#1A1629] text-white border border-white/15",
    light: "bg-white hover:bg-[#EDE7FF] text-[#090810] border border-white",
    ghost:
      "bg-white/5 hover:bg-white/12 text-white border border-white/20 backdrop-blur-sm",
  };

  const cls = cn(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
    styles[variant],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function EmptyPanel({
  icon,
  badge,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  badge?: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "sdh-surface rounded-3xl p-8 sm:p-10 text-center space-y-4",
        className,
      )}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)] border border-[color-mix(in_srgb,var(--sdh-primary)_28%,transparent)]">
        {icon}
      </div>
      {badge && <SdhBadge tone="purple">{badge}</SdhBadge>}
      <div className="mx-auto max-w-md space-y-1.5">
        <h3 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--sdh-text-secondary)] leading-relaxed">
          {description}
        </p>
      </div>
      {action && <div className="pt-2 flex justify-center">{action}</div>}
    </div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-xl bg-[color-mix(in_srgb,var(--sdh-primary)_12%,var(--sdh-bg-soft))]",
        className,
      )}
    />
  );
}
