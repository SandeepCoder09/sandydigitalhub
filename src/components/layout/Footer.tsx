'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  BrainCircuit,
  Compass,
  Globe,
  LifeBuoy,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ECOSYSTEM_CONFIG } from '@/config/ecosystem';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="sdh-footer bg-[#090D18] text-slate-300 border-t border-[#8B5CF6]/20 selection:bg-[#8B5CF6] selection:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 max-w-7xl">
        {/* Top Platform Header */}
        <div className="sdh-footer-top pb-10 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="sdh-footer-mark w-10 h-10 rounded-xl overflow-hidden ring-1 ring-[#8B5CF6]/40 shrink-0 transition-transform group-hover:scale-105">
                <Image
                  src="/icon.svg"
                  alt="SANDY DIGITAL HUB"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
                  SANDY DIGITAL HUB
                </div>
                <div className="text-[11px] font-mono-tech text-[#22D3EE]">
                  Explore Beyond Ordinary. · sandydigitalhub.org
                </div>
              </div>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              An interactive digital experience platform featuring Mind Arena cognitive games alongside verified citizen services, free browser utilities, and Sandy Digital Studio engineering.
            </p>
            <p className="text-xs text-slate-400">
              SARA Digital Services Hub — A Sandy Digital Hub Initiative.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/mind-arena"
              className="px-4 py-2 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-slate-100 text-xs font-semibold hover:bg-[#8B5CF6]/30 transition-colors flex items-center gap-1.5"
            >
              <BrainCircuit size={14} className="text-[#22D3EE]" /> Enter Mind Arena
            </Link>
            <Link
              href="/explore"
              className="px-4 py-2 rounded-xl bg-[#17152B] border border-white/10 text-slate-200 text-xs font-semibold hover:border-[#22D3EE]/40 transition-colors flex items-center gap-1.5"
            >
              <Compass size={14} className="text-[#22D3EE]" /> Explore Worlds
            </Link>
          </div>
        </div>

        {/* 4-Column Platform Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-white/10 text-xs">
          {/* Col 1: PLATFORM CORE */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-[#22D3EE] flex items-center gap-1.5">
              <Sparkles size={14} /> Platform
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/mind-arena" className="hover:text-white transition-colors">Mind Arena</Link></li>
              <li><Link href="/explore" className="hover:text-white transition-colors">Explore Future Modules</Link></li>
              <li><Link href="/discover" className="hover:text-white transition-colors">Daily Discovery</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">User Dashboard</Link></li>
            </ul>
          </div>

          {/* Col 2: MIND ARENA GAMES */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-[#C4B5FD] flex items-center gap-1.5">
              <BrainCircuit size={14} /> Mind Arena Games
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li><Link href="/mind-arena/reaction-rush" className="hover:text-white transition-colors">Reaction Rush</Link></li>
              <li><Link href="/mind-arena/memory-matrix" className="hover:text-white transition-colors">Memory Matrix</Link></li>
              <li><Link href="/mind-arena/number-sprint" className="hover:text-white transition-colors">Number Sprint</Link></li>
              <li><Link href="/mind-arena/pattern-detective" className="hover:text-white transition-colors">Pattern Detective</Link></li>
              <li><Link href="/mind-arena/odd-one-out" className="hover:text-white transition-colors">Odd One Out</Link></li>
              <li><Link href="/mind-arena/memory-match" className="hover:text-white transition-colors">Memory Match</Link></li>
            </ul>
          </div>

          {/* Col 3: ECOSYSTEM DIVISIONS */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <Globe size={14} /> Ecosystem Services
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li><Link href="/services" className="hover:text-white transition-colors">Citizen Services Hub</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Service Request</Link></li>
              <li><Link href="/tools" className="hover:text-white transition-colors">Free Browser Tools</Link></li>
              <li><Link href="/studio" className="hover:text-white transition-colors">Sandy Digital Studio</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Case Studies & Portfolio</Link></li>
              <li><Link href="/calculator" className="hover:text-white transition-colors">Project Estimator</Link></li>
            </ul>
          </div>

          {/* Col 4: SUPPORT & LEGAL */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <LifeBuoy size={14} /> Support & Legal
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li><Link href="/support" className="hover:text-white transition-colors">Support Ticket Center</Link></li>
              <li><Link href="/status" className="hover:text-white transition-colors">Operational Status</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About SANDY DIGITAL HUB</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><a href="mailto:helpsandydigitalhub@gmail.com" className="hover:text-white transition-colors font-mono-tech">helpsandydigitalhub@gmail.com</a></li>
            </ul>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="pt-6 pb-4 border-b border-white/10 text-[11px] text-slate-400 leading-relaxed space-y-2">
          <p className="flex items-start gap-2 max-w-4xl">
            <ShieldCheck size={14} className="text-[#22D3EE] shrink-0 mt-0.5" />
            <span>
              Mind Arena core experiences are free to play for everyone. Future modules marked Coming Soon are still being prepared.
            </span>
          </p>
          <p className="flex items-start gap-2 max-w-4xl">
            <ShieldAlert size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <span>{ECOSYSTEM_CONFIG.disclaimers.facilitationNotice}</span>
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="sdh-footer-bottom pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {year} <strong className="text-slate-200 font-display">SANDY DIGITAL HUB</strong> (sandydigitalhub.org). All rights reserved.
          </div>
          <p className="max-w-md text-center text-[11px] leading-relaxed text-slate-400 sm:text-right">
            Explore beyond ordinary—play, learn, and access helpful digital services in one connected hub.
          </p>
        </div>
      </div>
    </footer>
  );
}
