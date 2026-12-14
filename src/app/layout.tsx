import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import AuthProvider from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { PageGuard } from "@/components/layout/PageGuard";
import { VisitorTracker } from "@/components/layout/VisitorTracker";
import { CookieConsentPopup } from "@/components/layout/CookieConsentPopup";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";

import { LanguageProvider } from "@/context/LanguageContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { PlatformMotionProvider } from "@/components/platform/DesignPrimitives";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "SANDY DIGITAL HUB | Explore Beyond Ordinary.",
  description:
    "SANDY DIGITAL HUB (sandydigitalhub.org) — Interactive digital experience platform featuring Mind Arena mental skill games, future digital worlds, developer studio, and facilitation services.",
  keywords:
    "Sandy Digital Hub, Mind Arena, Brain Games, Cognitive Skill Platform, Digital Experience Platform, Web Development, Digital Tools",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SANDY DIGITAL HUB | Explore Beyond Ordinary.",
    description:
      "Home of Mind Arena — browser-based mental skill gaming, interactive digital experiences, and technology services.",
    url: "https://sandydigitalhub.org",
    siteName: "SANDY DIGITAL HUB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="purple">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans min-h-screen flex flex-col antialiased`}
      >
        <AuthProvider>
          <LanguageProvider>
            <SidebarProvider>
              <ToastProvider>
                <PlatformMotionProvider>
                  <VisitorTracker />
                  <AnnouncementBanner />
                  <PageGuard navbar={<Navbar />} footer={<Footer />}>
                    {children}
                  </PageGuard>
                  <CookieConsentPopup />
                </PlatformMotionProvider>
              </ToastProvider>
            </SidebarProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
