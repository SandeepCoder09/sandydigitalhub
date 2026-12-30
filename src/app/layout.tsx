import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { PlatformHeader } from "@/components/sdh/PlatformHeader";
import { PlatformFooter } from "@/components/sdh/PlatformFooter";
import { VisitorTracker } from "@/components/layout/VisitorTracker";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { CookieConsentPopup } from "@/components/layout/CookieConsentPopup";
import { PageGuard } from "@/components/layout/PageGuard";
import AuthProvider from "@/components/providers/AuthProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { PlatformMotionProvider } from "@/components/platform/DesignPrimitives";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const dmSerif = localFont({
  src: [
    { path: "../../public/fonts/dm-serif-display.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/dm-serif-display-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});

const themeBootstrap = `(() => {
  try {
    const match = document.cookie.match(/(?:^|;\\s*)sdh_theme=(light|dark|violet|black|purple)(?:;|$)/);
    let raw = match ? match[1] : null;
    if (!raw) {
      try { raw = window.localStorage.getItem('sdh_theme'); } catch (_) {}
    }
    const map = { light: 'light', dark: 'dark', black: 'dark', violet: 'violet', purple: 'violet' };
    const theme = map[raw] || 'light';
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme !== 'light');
  } catch (_) {}
})();`;

export const metadata: Metadata = {
  title: {
    default: "SANDY DIGITAL HUB | Explore Beyond Ordinary.",
    template: "%s | SANDY DIGITAL HUB",
  },
  description:
    "Explore Beyond Ordinary. A futuristic technology platform uniting Mind Arena cognitive challenges, Binary Language Hub, free browser tools, and the SANDY CODER portfolio.",
  keywords: [
    "SANDY DIGITAL HUB",
    "Explore Beyond Ordinary",
    "Mind Arena",
    "Binary Language Hub",
    "Sandy Coder",
    "interactive games",
    "developer portfolio",
    "free browser tools",
  ],
  openGraph: {
    title: "SANDY DIGITAL HUB | Explore Beyond Ordinary.",
    description:
      "Interactive experiences, Mind Arena games, Binary Language Hub, free browser tools, and developer ecosystem.",
    url: "https://sandydigitalhub.org",
    siteName: "SANDY DIGITAL HUB",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/wolf-logo-icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  metadataBase: new URL("https://sandydigitalhub.org"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} ${dmSerif.variable}`}
    >
      <Script
        id="sdh-theme-bootstrap"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: themeBootstrap }}
      />
      <body className="font-sans min-h-screen flex flex-col antialiased bg-[var(--sdh-bg)] text-[var(--sdh-text)] selection:bg-[#8B5CF6] selection:text-white">
        <AuthProvider>
          <LanguageProvider>
            <SidebarProvider>
              <PlatformMotionProvider>
                <VisitorTracker />
                <AnnouncementBanner />
                <PageGuard
                  navbar={<PlatformHeader />}
                  footer={<PlatformFooter />}
                  liveChat={null}
                >
                  {children}
                </PageGuard>
                <CookieConsentPopup />
              </PlatformMotionProvider>
            </SidebarProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
