'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  ArrowLeftRight,
  Binary,
  Check,
  ChevronRight,
  CircleHelp,
  Code2,
  Copy,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';

function toBinary(text: string): string {
  return [...text]
    .map((char) => (char.codePointAt(0) ?? 0).toString(2).padStart(8, '0'))
    .join(' ');
}

function fromBinary(raw: string): string {
  const clean = raw.trim();
  if (!clean) return '';
  const groups = clean.split(/[\s,]+/).filter(Boolean);
  const invalid = groups.find((g) => !/^[01]{1,21}$/.test(g));
  if (invalid) {
    throw new Error(
      `"${invalid}" is not a valid binary group. Use only 0 and 1, separated by spaces.`,
    );
  }
  return groups
    .map((g) => {
      const cp = parseInt(g, 2);
      if (cp < 0 || cp > 0x10ffff) {
        throw new Error(`Code point ${cp} is outside the valid Unicode range.`);
      }
      return String.fromCodePoint(cp);
    })
    .join('');
}

const TEXT_EXAMPLES = ['Hello', 'Hi!', 'A', '42', 'BLH'];
const BINARY_EXAMPLES = [
  { label: '"Hi"', value: '01001000 01101001' },
  { label: '"A"', value: '01000001' },
  { label: '"0"', value: '00110000' },
];

export function BinaryTranslator({
  onToast,
}: {
  onToast: (msg: string, type?: 'success' | 'error') => void;
}) {
  const [mode, setMode] = useState<'toBinary' | 'fromBinary'>('toBinary');
  const [textInput, setTextInput] = useState('Hello, world!');
  const [binaryInput, setBinaryInput] = useState(
    '01001000 01100101 01101100 01101100 01101111',
  );
  const [result, setResult] = useState(() => toBinary('Hello, world!'));
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedIn, setCopiedIn] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);

  const runConvert = () => {
    setError('');
    setIsDecoding(true);
    window.setTimeout(() => {
      try {
        const out =
          mode === 'toBinary' ? toBinary(textInput) : fromBinary(binaryInput);
        setResult(out || '(empty result)');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Invalid input');
        setResult('');
      } finally {
        setIsDecoding(false);
      }
    }, 50);
  };

  const switchMode = (next: 'toBinary' | 'fromBinary') => {
    if (next === mode) return;
    setMode(next);
    setError('');
    try {
      if (next === 'fromBinary' && result && result !== '(empty result)') {
        setBinaryInput(result);
        setResult(fromBinary(result));
      } else if (next === 'toBinary' && result && result !== '(empty result)') {
        setTextInput(result);
        setResult(toBinary(result));
      } else {
        setResult('');
      }
    } catch {
      setResult('');
    }
  };

  const reset = () => {
    setTextInput('');
    setBinaryInput('');
    setResult('');
    setError('');
  };

  const copyText = useCallback(
    async (text: string, setFlag: (v: boolean) => void) => {
      if (!text || text === '(empty result)') return;
      try {
        await navigator.clipboard.writeText(text);
        setFlag(true);
        onToast('Copied to clipboard!', 'success');
        window.setTimeout(() => setFlag(false), 1800);
      } catch {
        onToast('Select and copy manually.', 'error');
      }
    },
    [onToast],
  );

  const inputVal = mode === 'toBinary' ? textInput : binaryInput;
  const setInput = mode === 'toBinary' ? setTextInput : setBinaryInput;

  const binaryChunks = useMemo(() => {
    if (mode === 'toBinary' && result && result !== '(empty result)' && !error) {
      return result.split(' ');
    }
    return null;
  }, [mode, result, error]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="inline-flex items-center gap-2 sdh-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
          <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" /> TOOL_001 / REAL-TIME LAB
        </p>
        <h2 className="sdh-display text-3xl font-extrabold text-white sm:text-4xl">
          Binary{' '}
          <span className="sdh-editorial italic font-normal text-[#C4B5FD]">
            Translator.
          </span>
        </h2>
        <p className="max-w-2xl text-sm text-[#B8B2C4]">
          Convert readable text into binary bitstrings or decode binary bytes back into Unicode text. Everything runs strictly in your browser.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] shadow-[0_32px_70px_-30px_rgba(0,0,0,0.85)]">
        {/* Terminal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#090810] px-5 py-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 sdh-mono text-xs text-[#C4B5FD]">
            <Terminal size={13} /> matrix_transcoder.bin
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 sdh-mono text-[10px] font-bold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {isDecoding ? 'PROCESSING...' : 'READY'}
          </span>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          {/* Mode Switcher */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Conversion mode"
              className="inline-flex rounded-xl border border-white/12 bg-[#090810] p-1"
            >
              <button
                type="button"
                aria-pressed={mode === 'toBinary'}
                onClick={() => switchMode('toBinary')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  mode === 'toBinary'
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'text-[#B8B2C4] hover:text-white'
                }`}
              >
                <Code2 size={14} /> Text → Binary
              </button>
              <button
                type="button"
                aria-pressed={mode === 'fromBinary'}
                onClick={() => switchMode('fromBinary')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  mode === 'fromBinary'
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'text-[#B8B2C4] hover:text-white'
                }`}
              >
                <Binary size={14} /> Binary → Text
              </button>
            </div>

            <p className="inline-flex items-center gap-1.5 text-xs text-[#9B93AC]">
              <ShieldCheck size={14} className="text-[#A78BFA]" />
              {mode === 'toBinary'
                ? 'ASCII & UTF-8 code points to 8-bit groups'
                : 'Validated byte octets to Unicode text'}
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="blh-source-input"
                  className="sdh-mono text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]"
                >
                  {mode === 'toBinary' ? 'Input Text' : 'Binary Input (0s & 1s)'}
                </label>
                <button
                  type="button"
                  onClick={() => void copyText(inputVal, setCopiedIn)}
                  aria-label="Copy input"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-[11px] text-[#C6BEDA] hover:border-[#8B5CF6] hover:text-white"
                >
                  {copiedIn ? <Check size={12} className="text-emerald-300" /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <textarea
                id="blh-source-input"
                rows={6}
                value={inputVal}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError('');
                }}
                spellCheck={false}
                placeholder={
                  mode === 'toBinary'
                    ? 'Type a message to encode...'
                    : '01001000 01101001'
                }
                className="w-full rounded-2xl border border-white/15 bg-[#090810] p-4 sdh-mono text-sm text-white placeholder:text-[#655F70] focus:border-[#8B5CF6] focus:outline-none"
              />
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#9B93AC]">Presets:</span>
                {mode === 'toBinary'
                  ? TEXT_EXAMPLES.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => {
                          setTextInput(ex);
                          setError('');
                        }}
                        className="cursor-pointer rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 sdh-mono text-[11px] text-[#EDE7FF] hover:border-[#8B5CF6]"
                      >
                        {ex}
                      </button>
                    ))
                  : BINARY_EXAMPLES.map((ex) => (
                      <button
                        key={ex.label}
                        type="button"
                        onClick={() => {
                          setBinaryInput(ex.value);
                          setError('');
                        }}
                        className="cursor-pointer rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 sdh-mono text-[11px] text-[#EDE7FF] hover:border-[#8B5CF6]"
                      >
                        {ex.label}
                      </button>
                    ))}
              </div>
            </div>

            <div className="flex justify-center lg:pt-12">
              <button
                type="button"
                onClick={() =>
                  switchMode(mode === 'toBinary' ? 'fromBinary' : 'toBinary')
                }
                title="Swap direction"
                aria-label="Swap conversion direction"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#EDE7FF] transition-transform hover:scale-105 hover:bg-[#7C3AED]"
              >
                <ArrowLeftRight size={17} />
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="sdh-mono text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  Converted Output
                </span>
                <button
                  type="button"
                  onClick={() => void copyText(result, setCopied)}
                  aria-label="Copy output"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-[11px] text-[#C6BEDA] hover:border-[#8B5CF6] hover:text-white"
                >
                  {copied ? <Check size={12} className="text-emerald-300" /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <div
                aria-live="polite"
                className={`min-h-[156px] w-full rounded-2xl border p-4 ${
                  error
                    ? 'border-rose-500/50 bg-rose-500/10'
                    : 'border-[#8B5CF6]/30 bg-[#090810]'
                }`}
              >
                {error ? null : binaryChunks ? (
                  <div className="flex flex-wrap gap-1.5">
                    {binaryChunks.map((chunk, idx) => {
                      const cp = parseInt(chunk, 2);
                      const asciiChar =
                        cp >= 32 && cp <= 126 ? String.fromCharCode(cp) : '·';
                      return (
                        <span
                          key={`${idx}-${chunk}`}
                          title={`Byte ${idx + 1}: '${asciiChar}' (decimal ${cp})`}
                          className="rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2 py-1 sdh-mono text-xs text-[#EDE7FF]"
                        >
                          {chunk}
                        </span>
                      );
                    })}
                  </div>
                ) : result ? (
                  <p className="break-words sdh-mono text-base font-medium text-white">
                    {result}
                  </p>
                ) : (
                  <p className="sdh-mono text-xs text-[#655F70]">
                    Awaiting input stream...
                  </p>
                )}
              </div>
              <p className="sdh-mono text-[11px] text-[#9B93AC]">
                {result && result !== '(empty result)'
                  ? `${result.length} characters generated`
                  : 'Ready for conversion'}
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/12 p-3.5 text-xs font-medium text-rose-200"
            >
              <CircleHelp size={15} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={runConvert}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Zap size={15} /> Convert Now <ChevronRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => void copyText(result, setCopied)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm font-semibold text-white"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy Result'}
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset translator"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#C6BEDA] hover:border-[#8B5CF6] hover:text-white"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
