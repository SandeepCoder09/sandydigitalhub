import Link from 'next/link';
import { FileQuestion, Home, BrainCircuit } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-[#090D18] text-slate-50 flex items-center justify-center p-4">
      <div className="sdh-glass-elevated rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#22D3EE] flex items-center justify-center mx-auto">
          <FileQuestion size={32} />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#22D3EE] bg-[#22D3EE]/10 border border-[#22D3EE]/30 px-3 py-1 rounded-full">
            404 · Route Not Found
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white pt-1">
            Destination Unavailable
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
            The requested route does not exist yet or may have moved inside SANDY DIGITAL HUB.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-3 text-xs font-semibold text-white transition-colors"
          >
            <Home size={14} /> Return Home
          </Link>

          <Link
            href="/mind-arena"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#17152B] hover:bg-[#1E1B3A] border border-white/15 px-6 py-3 text-xs font-semibold text-slate-100 transition-colors"
          >
            <BrainCircuit size={14} className="text-[#22D3EE]" /> Enter Mind Arena
          </Link>
        </div>
      </div>
    </div>
  );
}
