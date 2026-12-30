"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  User,
  X,
} from "lucide-react";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";

const PRIMARY_NAV = [
  { href: "/mind-arena", label: "Mind Arena" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/binary-language-hub", label: "Binary Hub" },
  { href: "/tools", label: "Tools" },
  { href: "/explore", label: "Explore" },
];

const MORE_NAV = [
  { href: "/discover", label: "Discover", desc: "Daily spotlight & status" },
  { href: "/projects", label: "Projects", desc: "Full software archive" },
  { href: "/learning", label: "Learning", desc: "Structured tech paths" },
  { href: "/articles", label: "Articles", desc: "Developer field notes" },
  { href: "/experiments", label: "Experiments", desc: "Labs & horizon ideas" },
  { href: "/pricing", label: "Pricing", desc: "Free core & pro options" },
  { href: "/about", label: "About", desc: "Our platform vision" },
  { href: "/contact", label: "Contact", desc: "Get in touch directly" },
  { href: "/support", label: "Support", desc: "Tickets & help center" },
  { href: "/services", label: "Utility Services", desc: "Legacy facilitation hub" },
  { href: "/track-order", label: "Track Request", desc: "Live request timeline" },
];

const MOBILE_SECTIONS = [
  {
    label: "Platform",
    links: [
      { href: "/", label: "Home" },
      { href: "/mind-arena", label: "Mind Arena" },
      { href: "/explore", label: "Explore" },
      { href: "/discover", label: "Discover" },
    ],
  },
  {
    label: "Integrated Apps",
    links: [
      { href: "/portfolio", label: "Sandy Coder Portfolio" },
      { href: "/binary-language-hub", label: "Binary Language Hub" },
      { href: "/tools", label: "Free Browser Tools" },
      { href: "/projects", label: "Projects" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/learning", label: "Learning Paths" },
      { href: "/articles", label: "Articles" },
      { href: "/experiments", label: "Experiments" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/support", label: "Support" },
      { href: "/services", label: "Utility Services" },
      { href: "/track-order", label: "Track Request" },
    ],
  },
];

export function PlatformHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setAccountOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!moreRef.current?.contains(target)) setMoreOpen(false);
      if (!accountRef.current?.contains(target)) setAccountOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      mq.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : Boolean(pathname === href || pathname?.startsWith(`${href}/`));

  const user = session?.user;
  const isAdmin =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  return (
    <>
    <header className="sticky top-0 z-[60] w-full border-b border-[var(--sdh-border)] bg-[var(--sdh-header)] backdrop-blur-xl transition-colors">
      <a
        href="#sdh-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-xl focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2.5 shrink-0 group"
          aria-label="SANDY DIGITAL HUB — Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#090810] ring-1 ring-[#8B5CF6]/55 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/wolf-logo-icon.png"
              alt="Sandy Digital Hub wolf logo"
              width={36}
              height={36}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="sdh-display text-[13px] sm:text-sm font-extrabold tracking-[0.06em] text-[var(--sdh-text)] whitespace-nowrap">
              SANDY DIGITAL HUB
            </span>
            <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--sdh-accent-text)] sm:block">
              Explore Beyond Ordinary
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]"
                    : "text-[var(--sdh-text-secondary)] hover:bg-[var(--sdh-bg-soft)] hover:text-[var(--sdh-text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-[13px] font-semibold text-[var(--sdh-text-secondary)] transition-colors hover:bg-[var(--sdh-bg-soft)] hover:text-[var(--sdh-text)] cursor-pointer"
            >
              <span>More</span>
              <ChevronDown
                size={14}
                className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label="More destinations"
                className="absolute right-0 top-[calc(100%+0.5rem)] w-[21rem] rounded-2xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface-elevated)] p-2 shadow-[var(--sdh-shadow-lg)] grid grid-cols-1 gap-0.5 max-h-[75vh] overflow-y-auto"
              >
                {MORE_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors ${
                      isActive(item.href)
                        ? "bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]"
                        : "hover:bg-[var(--sdh-bg-soft)] text-[var(--sdh-text)]"
                    }`}
                  >
                    <span className="flex flex-col">
                      <span className="text-[13px] font-semibold">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-[var(--sdh-text-muted)]">
                        {item.desc}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--sdh-text-muted)] shrink-0"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <ThemeSwitcher compact />
          </div>

          {user ? (
            <div ref={accountRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] pl-1.5 pr-3 text-xs font-semibold text-[var(--sdh-text)] transition-colors hover:border-[#8B5CF6] cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7C3AED] text-xs font-bold text-white">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </span>
                <span className="max-w-[7rem] truncate">
                  {user.name?.split(" ")[0] || "Account"}
                </span>
                <ChevronDown size={13} />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+0.5rem)] w-56 rounded-2xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface-elevated)] p-2 shadow-[var(--sdh-shadow-lg)] space-y-0.5"
                >
                  <div className="border-b border-[var(--sdh-border)] px-3 py-2 mb-1">
                    <p className="truncate text-xs font-bold text-[var(--sdh-text)]">
                      {user.name || "Member"}
                    </p>
                    <p className="truncate text-[11px] text-[var(--sdh-text-muted)]">
                      {user.email}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--sdh-text)] hover:bg-[var(--sdh-bg-soft)]"
                  >
                    <LayoutDashboard size={14} className="text-[#8B5CF6]" />
                    Dashboard
                  </Link>
                  <Link
                    href="/account"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--sdh-text)] hover:bg-[var(--sdh-bg-soft)]"
                  >
                    <User size={14} className="text-[#8B5CF6]" />
                    Account &amp; Security
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--sdh-accent-text)] bg-[var(--sdh-primary-soft)] hover:brightness-95"
                    >
                      <Shield size={14} />
                      Admin Command Center
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      void signOut({ callbackUrl: "/" });
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <LogOut size={14} />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl px-3.5 py-2 text-[13px] font-semibold text-[var(--sdh-text-secondary)] hover:text-[var(--sdh-text)] transition-colors whitespace-nowrap"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#5B21B6] px-4 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(124,58,237,0.85)] transition-all whitespace-nowrap"
              >
                <span>Get Started</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="sdh-mobile-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Full-Viewport Slide-Over Drawer (outside header with its own pinned top bar & close button so it stays visible at any scroll position) */}
      {mobileOpen && (
        <div
          id="sdh-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col bg-[var(--sdh-bg)] lg:hidden"
        >
          {/* Pinned drawer header — guarantees Close (X) button is always visible even when opened mid-scroll */}
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] px-4 sm:px-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-w-0 items-center gap-2.5 shrink-0"
              aria-label="SANDY DIGITAL HUB — Home"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#090810] ring-1 ring-[#8B5CF6]/55">
                <Image
                  src="/wolf-logo-icon.png"
                  alt="Sandy Digital Hub wolf logo"
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="sdh-display text-[13px] sm:text-sm font-extrabold tracking-[0.06em] text-[var(--sdh-text)] whitespace-nowrap">
                  SANDY DIGITAL HUB
                </span>
                <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--sdh-accent-text)] sm:block">
                  Explore Beyond Ordinary
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] transition-colors hover:border-[#8B5CF6] cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-12 pt-5 sm:px-6">
          <div className="mx-auto max-w-lg space-y-6">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sdh-text-muted)]">
                Theme Mode
              </span>
              <ThemeSwitcher inline />
            </div>

            {MOBILE_SECTIONS.map((section) => (
              <div key={section.label} className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sdh-text-muted)]">
                  {section.label}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {section.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive(link.href)
                          ? "border-[#8B5CF6] bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]"
                          : "border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] hover:border-[#8B5CF6]/50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={14} className="opacity-60" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-[var(--sdh-border)] pt-5 space-y-2.5">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-4 text-sm font-semibold text-white"
                  >
                    <LayoutDashboard size={16} />
                    Open Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8B5CF6] bg-[var(--sdh-primary-soft)] px-4 text-sm font-semibold text-[var(--sdh-accent-text)]"
                    >
                      <Shield size={16} />
                      Admin Command Center
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      void signOut({ callbackUrl: "/" });
                    }}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--sdh-border)] px-4 text-sm font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
                  >
                    <LogOut size={16} />
                    Sign out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] items-center justify-center rounded-xl border border-[var(--sdh-border-strong)] bg-[var(--sdh-surface)] text-sm font-semibold text-[var(--sdh-text)]"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] items-center justify-center rounded-xl bg-[#7C3AED] text-sm font-semibold text-white"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
          </div>
        </div>
      )}
    </>
  );
}
