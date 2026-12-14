import Link from "next/link";
import Image from "next/image";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { NotificationBell } from "@/components/layout/NotificationBell";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { LanguageNavToggle } from "@/components/layout/LanguageNavToggle";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";

export async function Navbar() {
  let session = null;
  try {
    session = await getServerSession(authOptions);
  } catch {
    session = null;
  }

  return (
    <>
      {/* 1. Desktop Permanent Sidebar (lg+) */}
      <AppSidebar initialSession={session} />

      {/* 2. Mobile Top Header Bar (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 w-full border-b border-[var(--sdh-border)] bg-[var(--sdh-header)] text-[var(--sdh-text)] backdrop-blur-2xl">
        <div className="container mx-auto px-3 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-2.5">
            <Link href="/" className="flex items-center gap-2.5 min-w-0 shrink-0 group">
              <div className="w-8 h-8 rounded-xl overflow-hidden ring-1 ring-[#8B5CF6]/40 shrink-0">
                <Image
                  src="/icon.svg"
                  alt="SANDY DIGITAL HUB"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-[var(--sdh-text)] leading-none truncate">
                  SANDY DIGITAL HUB
                </span>
                <span className="text-[9px] font-mono-tech uppercase tracking-[0.14em] text-[#22D3EE] leading-tight mt-0.5">
                  Explore Beyond Ordinary
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <ThemeSwitcher compact />
              <LanguageNavToggle theme="dark" compact />
              <NotificationBell theme="dark" />
              <CartDrawer theme="dark" />
            </div>
          </div>
        </div>
      </header>

      {/* 3. Mobile Bottom Navigation Dock (< lg) */}
      <MobileBottomNav session={session} />
    </>
  );
}
