import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Binary, BrainCircuit, Code2 } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    heading: "Experiences",
    links: [
      { href: "/mind-arena", label: "Mind Arena" },
      { href: "/portfolio", label: "Sandy Coder Portfolio" },
      { href: "/binary-language-hub", label: "Binary Language Hub" },
      { href: "/explore", label: "Explore Platform" },
      { href: "/discover", label: "Daily Discovery" },
    ],
  },
  {
    heading: "Build & Learn",
    links: [
      { href: "/tools", label: "Free Browser Tools" },
      { href: "/projects", label: "Project Archive" },
      { href: "/learning", label: "Learning Paths" },
      { href: "/articles", label: "Developer Articles" },
      { href: "/experiments", label: "Labs & Experiments" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { href: "/about", label: "About" },
      { href: "/pricing", label: "Free & Pro" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/announcements", label: "Announcements" },
      { href: "/status", label: "System Status" },
    ],
  },
  {
    heading: "Connect & Legal",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/support", label: "Support Center" },
      { href: "/services", label: "Utility Services" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export function PlatformFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#090810] text-[#D8D3E4] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#111019] ring-1 ring-[#8B5CF6]/55">
                <Image
                  src="/wolf-logo-icon.png"
                  alt="Sandy Digital Hub wolf logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="sdh-display text-base font-extrabold tracking-[0.06em] text-white">
                  SANDY DIGITAL HUB
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA]">
                  Explore Beyond Ordinary.
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A8A1B8]">
              An interactive technology ecosystem uniting Mind Arena challenges,
              the Binary Language Hub, free browser tools, and the SANDY CODER
              developer portfolio on sandydigitalhub.org.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/mind-arena"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <BrainCircuit size={14} /> Mind Arena
            </Link>
            <Link
              href="/binary-language-hub"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111019] hover:border-[#A78BFA] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Binary size={14} className="text-[#A78BFA]" /> Binary Hub
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111019] hover:border-[#A78BFA] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Code2 size={14} className="text-[#A78BFA]" /> Portfolio
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 border-b border-white/10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-3.5">
              <h3 className="sdh-display text-xs font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B8B2C4]">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-[#958EA6] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} SANDY DIGITAL HUB · Kanpur, Uttar Pradesh · sandydigitalhub.org</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="mailto:helpsandydigitalhub@gmail.com"
              className="hover:text-white transition-colors"
            >
              helpsandydigitalhub@gmail.com
            </a>
            <a
              href="https://www.instagram.com/sandycoder01/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              Instagram <ArrowUpRight size={12} />
            </a>
            <Link href="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link href="/help" className="hover:text-white transition-colors">
              Help
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
