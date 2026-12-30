"use client";

import { useState, useEffect, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  ShieldAlert,
  Lock,
  AlertTriangle,
  RefreshCw,
  Home,
  PhoneCall,
  Eye,
} from "lucide-react";
import Link from "next/link";

interface SiteSettings {
  isEmergencyLockdown: boolean;
  maintenanceMessage: string;
  allowFileUploads: boolean;
  blockedPages: string[];
}

interface PageGuardProps {
  children: ReactNode;
  navbar: ReactNode;
  footer: ReactNode;
  liveChat?: ReactNode;
}

export function PageGuard({
  children,
  navbar,
  footer,
  liveChat = null,
}: PageGuardProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [previewAsUser, setPreviewAsUser] = useState(false);

  const isAdmin =
    session?.user?.role === "ADMIN" ||
    session?.user?.role === "SUPER_ADMIN" ||
    session?.user?.role === "admin";

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/site-control", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
        return data.settings;
      }
    } catch (error: unknown) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.warn("Site control fetch info:", error.message);
      }
    }
    return null;
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/site-control", { cache: "no-store" });
        if (active && res.ok) {
          const data = await res.json();
          setSettings(data.settings);
        }
      } catch (error: unknown) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.warn("Site control fetch info:", error.message);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [pathname, isAdmin]);

  const handleRefreshStatus = async () => {
    setRefreshing(true);
    const updatedSettings = await fetchSettings();
    setRefreshing(false);
    if (updatedSettings && !updatedSettings.isEmergencyLockdown) {
      window.location.reload();
    }
  };

  const isAdminRoute = pathname?.startsWith("/admin");
  const isPartnerRoute = pathname?.startsWith("/partner/") || pathname === "/partner";

  const renderNormalPageLayout = (content: ReactNode) => {
    if (isAdminRoute || isPartnerRoute) {
      return (
        <>
          <div className="flex-1">{content}</div>
          {liveChat}
        </>
      );
    }

    return (
      <div className="flex min-h-screen flex-col bg-[var(--sdh-bg)] text-[var(--sdh-text)]">
        {navbar}
        <main id="sdh-main" className="sdh-page-enter flex-1">
          {content}
        </main>
        {footer}
        {liveChat}
      </div>
    );
  };

  if (!settings || (isAdmin && isAdminRoute)) {
    return renderNormalPageLayout(children);
  }

  const isCurrentPageBlocked =
    Array.isArray(settings.blockedPages) &&
    settings.blockedPages.some((blockedPath) => {
      if (!blockedPath || typeof blockedPath !== "string") return false;
      const clean = blockedPath.trim();
      if (!clean) return false;
      if (clean === "/") return pathname === "/";
      return pathname === clean || pathname?.startsWith(clean + "/");
    });

  const shouldBlockAccess =
    settings.isEmergencyLockdown || isCurrentPageBlocked;

  if (isAdmin && shouldBlockAccess && !previewAsUser) {
    return (
      <>
        <div className="relative z-[9999] flex flex-col items-center justify-between gap-2 bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="shrink-0 text-amber-200" />
            <span>
              <strong>ADMIN NOTICE:</strong>{" "}
              {settings.isEmergencyLockdown
                ? "Emergency Lockdown Mode is ACTIVE"
                : `Route (${pathname}) is BLOCKED`}
              . Visitors see the maintenance screen.
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewAsUser(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-3 py-1 text-xs font-bold text-rose-700 hover:bg-gray-100"
            >
              <Eye size={13} /> Preview as Visitor
            </button>
            <Link
              href="/admin/site-control"
              className="inline-flex items-center gap-1 rounded-lg bg-[#090810] px-3 py-1 text-xs font-bold text-white hover:bg-[#1a1629]"
            >
              Site Control ↗
            </Link>
          </div>
        </div>
        {renderNormalPageLayout(children)}
      </>
    );
  }

  if (settings.isEmergencyLockdown) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[#090810] p-6 text-white">
        {isAdmin && previewAsUser && (
          <button
            type="button"
            onClick={() => setPreviewAsUser(false)}
            className="absolute right-4 top-4 z-[9999] cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#8B5CF6]"
          >
            Exit Visitor Preview
          </button>
        )}
        <div className="w-full max-w-xl space-y-6 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-8 text-center shadow-2xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#A78BFA]">
            <ShieldAlert size={34} />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Maintenance Lockdown
            </span>
            <h1 className="sdh-display text-3xl font-bold text-white">
              System Under Maintenance
            </h1>
            <p className="pt-1 text-sm leading-relaxed text-[#B8B2C4]">
              {settings.maintenanceMessage ||
                "SANDY DIGITAL HUB is currently undergoing scheduled platform updates. We will be back shortly."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefreshStatus}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8B5CF6] disabled:opacity-50"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Checking Status..." : "Refresh Status"}
          </button>
        </div>
      </div>
    );
  }

  if (isCurrentPageBlocked) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[var(--sdh-bg-soft)] p-6">
        {isAdmin && previewAsUser && (
          <button
            type="button"
            onClick={() => setPreviewAsUser(false)}
            className="absolute right-4 top-4 z-[9999] cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white"
          >
            Exit Visitor Preview
          </button>
        )}
        <div className="sdh-surface w-full max-w-lg space-y-6 rounded-3xl p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]">
            <Lock size={30} />
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <AlertTriangle size={13} /> Page Temporarily Paused
            </div>
            <h1 className="sdh-display text-2xl font-bold text-[var(--sdh-text)]">
              Access Restricted
            </h1>
            <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
              Access to <code className="rounded bg-[var(--sdh-bg-soft)] px-1.5 py-0.5 font-mono text-xs">{pathname}</code> has been paused by administrators.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B21B6] sm:w-auto"
            >
              <Home size={15} /> Return Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface)] px-5 py-3 text-sm font-semibold text-[var(--sdh-text)] hover:border-[#8B5CF6] sm:w-auto"
            >
              <PhoneCall size={15} /> Contact Support
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return renderNormalPageLayout(children);
}
