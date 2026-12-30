"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Binary, Copy, Check } from "lucide-react";

function encodeText(text: string): string[] {
  return [...text.slice(0, 18)].map((ch) => {
    const cp = ch.codePointAt(0) ?? 0;
    return cp.toString(2).padStart(8, "0");
  });
}

export function LiveBinaryPreview() {
  const [sample, setSample] = useState("SANDY");
  const [copied, setCopied] = useState(false);

  const bytes = useMemo(() => encodeText(sample || "SDH"), [sample]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bytes.join(" "));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/12 bg-[#090810] p-6 text-white shadow-[0_28px_60px_-28px_rgba(9,8,16,0.85)] sm:p-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
            <Binary size={13} /> Binary Language Hub
          </span>
          <span className="sdh-mono text-[11px] text-[#9B93AC]">
            LIVE SANDBOX
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="sdh-display text-2xl font-bold text-white sm:text-3xl">
            Decode the language of machines.
          </h3>
          <p className="text-sm leading-relaxed text-[#B8B2C4]">
            Type below to preview instant UTF-8 encoding — then open the full
            app for 13 interactive lessons, terminal boot, and a 77-question
            quiz engine.
          </p>
        </div>

        <div className="space-y-2.5 pt-2">
          <label
            htmlFor="home-binary-input"
            className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#A78BFA]"
          >
            <span>Try live encoding</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold text-[#D8D3E4] hover:bg-white/10"
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? "Copied" : "Copy bytes"}
            </button>
          </label>
          <input
            id="home-binary-input"
            type="text"
            value={sample}
            maxLength={18}
            onChange={(e) => setSample(e.target.value)}
            placeholder="Type text..."
            className="w-full rounded-xl border border-white/15 bg-[#141220] px-4 py-3 sdh-mono text-sm text-white placeholder:text-[#777181] focus:border-[#8B5CF6] focus:outline-none"
          />

          <div
            aria-live="polite"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#8B5CF6]/25 bg-[#111019] p-3 min-h-[3.5rem]"
          >
            {bytes.map((byte, idx) => (
              <span
                key={`${idx}-${byte}`}
                className="rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 px-2 py-1 sdh-mono text-[11px] font-medium text-[#EDE7FF]"
              >
                {byte}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <span className="text-xs text-[#9B93AC]">
          13 Lessons · 77 Quiz Questions · Local Progress
        </span>
        <Link
          href="/binary-language-hub"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
        >
          Open Binary Hub <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
