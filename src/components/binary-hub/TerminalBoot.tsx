'use client';

import { useState, useEffect, useCallback } from 'react';
import { Terminal } from 'lucide-react';

export function TerminalBoot({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);

  const dismiss = useCallback(() => {
    setFading(true);
    window.setTimeout(() => {
      try {
        window.sessionStorage.setItem('blh_booted', '1');
      } catch {
        // Ignore restricted storage
      }
      onComplete();
    }, 180);
  }, [onComplete]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setStep(1), 130);
    const t2 = window.setTimeout(() => setStep(2), 280);
    const t3 = window.setTimeout(() => setStep(3), 440);
    const t4 = window.setTimeout(() => setStep(4), 620);
    const tEnd = window.setTimeout(dismiss, 920);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') dismiss();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(tEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [dismiss, onComplete]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Binary Language Hub Boot Sequence"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#090810]/95 p-4 backdrop-blur-md transition-opacity duration-200 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#8B5CF6]/45 bg-[#111019] shadow-[0_32px_90px_-20px_rgba(139,92,246,0.55)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#090810] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 sdh-mono text-[11px] font-semibold text-[#C4B5FD]">
            <Terminal size={13} /> BLH-OS // BOOT
          </span>
          <button
            type="button"
            onClick={dismiss}
            className="cursor-pointer rounded-md border border-white/15 px-2 py-0.5 sdh-mono text-[10px] font-semibold text-[#B8B2C4] hover:border-[#8B5CF6] hover:text-white"
          >
            SKIP
          </button>
        </div>

        <div className="space-y-2 p-5 sdh-mono text-xs leading-relaxed text-[#D8D3E4]">
          <p className={step >= 0 ? 'opacity-100' : 'opacity-0'}>
            <span className="text-[#8B5CF6]">[0.001]</span> CORE_INIT: Mounting binary architecture...
          </p>
          <p className={`transition-opacity ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[#8B5CF6]">[0.024]</span> MEMORY: 64-bit registers ready{' '}
            <span className="text-emerald-300">[OK]</span>
          </p>
          <p className={`transition-opacity ${step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[#8B5CF6]">[0.052]</span> MODULES: Transcoder, 13 Lessons, 77 Drills{' '}
            <span className="text-emerald-300">[READY]</span>
          </p>
          <p className={`transition-opacity ${step >= 3 ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[#8B5CF6]">[0.088]</span> SANDBOX: Local browser storage{' '}
            <span className="text-[#C4B5FD]">[SECURE]</span>
          </p>
          <p className={`pt-1 font-bold text-emerald-300 transition-opacity ${step >= 4 ? 'opacity-100' : 'opacity-0'}`}>
            ✓ SYSTEM ONLINE — Welcome, Developer_
          </p>
        </div>

        <div className="h-1 bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#EDE7FF] transition-all duration-200"
            style={{ width: `${Math.min(100, step * 25)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
