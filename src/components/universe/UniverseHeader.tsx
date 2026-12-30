"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";

const navigation = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/projects", label: "Projects" },
  { href: "/games", label: "Games" },
  { href: "/tools", label: "Tools" },
  { href: "/services", label: "Services", primary: true },
  { href: "/track-order", label: "Track order", primary: true },
  { href: "/learning", label: "Learning" },
  { href: "/articles", label: "Journal" },
  { href: "/experiments", label: "Experiments" },
];

export function UniverseHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="universe-header">
      <div className="universe-header-inner">
        <Link
          href="/"
          className="universe-brand"
          aria-label="Sandy Digital Hub home"
          onClick={() => setMenuOpen(false)}
        >
          <Image src="/icon.svg" alt="" width={38} height={38} priority />
          <span className="universe-brand-copy">
            <strong>SANDY DIGITAL HUB</strong>
            <small>EXPLORE BEYOND ORDINARY</small>
          </span>
        </Link>

        <nav className="universe-desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={item.primary ? "universe-nav-priority" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <ThemeSwitcher compact appearanceToggle />

        <div className="universe-account-links">
          <Link href="/login" className="universe-sign-in">
            Log in
          </Link>
          <Link href="/signup" className="universe-header-cta">
            Sign up <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          className="universe-menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="universe-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <nav
        id="universe-mobile-navigation"
        className={`universe-mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span className="universe-mobile-nav-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ))}
        <Link
          href="/login"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          <span className="universe-mobile-nav-number">↗</span>
          Log in
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link
          href="/signup"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          <span className="universe-mobile-nav-number">✳</span>
          Create an account
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          <span className="universe-mobile-nav-number">↗</span>
          Contact
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
