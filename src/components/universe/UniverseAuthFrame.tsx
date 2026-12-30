import type { ReactNode } from "react";
import { Sparkles, ShieldCheck } from "lucide-react";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";

interface UniverseAuthFrameProps {
  children: ReactNode;
  mode: "login" | "signup" | "recovery" | "reset";
}

export function UniverseAuthFrame({ children, mode }: UniverseAuthFrameProps) {
  const isSignup = mode === "signup";
  const isRecovery = mode === "recovery";
  const isReset = mode === "reset";

  const title = isSignup
    ? "Create your account"
    : isRecovery
      ? "Forgot your password?"
      : isReset
        ? "Choose a new password"
        : "Welcome back";

  const sceneHeading = isSignup ? (
    <>
      Join the hub.
      <br />
      <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
        Explore beyond ordinary.
      </span>
    </>
  ) : isRecovery ? (
    <>
      Let’s get you
      <br />
      <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
        safely back in.
      </span>
    </>
  ) : isReset ? (
    <>
      A fresh key,
      <br />
      <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
        ready in seconds.
      </span>
    </>
  ) : (
    <>
      Good to see
      <br />
      <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
        you again.
      </span>
    </>
  );

  return (
    <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-12">
      {/* Left obsidian showcase panel */}
      <section className="relative overflow-hidden bg-[#090810] px-6 py-12 text-white sm:px-12 lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:py-16">
        <PerspectiveGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.38)_0%,transparent_68%)] blur-3xl"
        />
        <div className="relative space-y-6 max-w-lg my-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#EDE7FF]">
            <Sparkles size={12} /> SANDY DIGITAL HUB
          </span>
          <h1 className="sdh-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            {sceneHeading}
          </h1>
          <p className="text-sm leading-relaxed text-[#C6BEDA] sm:text-base">
            {isSignup
              ? "Set up a free account for your personal dashboard, saved requests, and upcoming synced platform experiences."
              : isRecovery
                ? "Enter the email linked to your account to request a secure password reset link."
                : isReset
                  ? "Pick a strong new password you have not used on this platform before."
                  : "Sign in to access your dashboard, notifications, and account settings."}
          </p>
        </div>

        <div className="relative mt-10 hidden items-center gap-2 text-xs text-[#9B93AC] lg:flex">
          <ShieldCheck size={15} className="text-[#A78BFA]" />
          <span>Protected by NextAuth sessions &amp; HTTP security headers</span>
        </div>
      </section>

      {/* Right form surface */}
      <section className="flex items-center justify-center bg-[var(--sdh-bg-soft)] px-4 py-12 sm:px-8 lg:col-span-6 lg:py-16">
        <div className="w-full max-w-md space-y-6 rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-6 shadow-[var(--sdh-shadow-md)] sm:p-8">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sdh-accent-text)]">
              {isSignup
                ? "New Member"
                : isRecovery || isReset
                  ? "Account Recovery"
                  : "Account Access"}
            </p>
            <h2 className="sdh-display text-2xl font-bold text-[var(--sdh-text)]">
              {title}
            </h2>
            <p className="text-xs text-[var(--sdh-text-muted)]">
              {isSignup
                ? "A few quick details and you’re in."
                : isRecovery
                  ? "Enter your email address below."
                  : isReset
                    ? "Minimum 8 characters required."
                    : "Enter your credentials below to continue."}
            </p>
          </div>
          <div className="universe-auth-form-body">{children}</div>
        </div>
      </section>
    </div>
  );
}
