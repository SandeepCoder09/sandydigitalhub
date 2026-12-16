'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Globe } from 'lucide-react';

interface LanguageNavToggleProps {
  placement?: 'up' | 'down' | 'auto';
  compact?: boolean;
  theme?: 'light' | 'dark';
}

export function LanguageNavToggle({ placement = 'auto', compact = false, theme = 'light' }: LanguageNavToggleProps) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isUp = placement === 'up';

  // In compact (collapsed sidebar) mode, pop out cleanly to the right of the sidebar
  const dropdownPositionClass = compact
    ? 'bottom-0 left-full ml-3 w-36 animate-in fade-in slide-in-from-left-2'
    : isUp
      ? 'bottom-full mb-2 left-0 w-32 animate-in fade-in slide-in-from-bottom-2'
      : 'top-full mt-2 left-0 w-32 animate-in fade-in slide-in-from-top-2';

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      {/* Trigger Button */}
      {compact ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`min-h-11 min-w-11 p-2 rounded-xl transition-colors flex items-center justify-center cursor-pointer group ${isDark
            ? isOpen
              ? 'bg-[#8B5CF6]/20 text-[#22D3EE]'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
            : isOpen
              ? 'bg-purple-100/70 text-[#7C3AED]'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          aria-label="Select Language"
          title={`Language: ${language.toUpperCase()} (Click to change)`}
        >
          <Globe
            size={16}
            className={
              isDark
                ? isOpen
                  ? 'text-[#22D3EE]'
                  : 'text-slate-300 group-hover:text-white'
                : isOpen
                  ? 'text-[#7C3AED]'
                  : 'text-slate-600 group-hover:text-slate-900'
            }
          />
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`min-h-11 flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer group ${isDark
            ? 'hover:bg-white/10 text-slate-200 hover:text-white'
            : 'hover:bg-slate-200/60 text-slate-700 hover:text-slate-900'
            }`}
          aria-label="Select Language"
        >
          <Globe
            size={13.5}
            className={isDark ? 'text-[#22D3EE]' : 'text-slate-500 group-hover:text-slate-700'}
          />
          <span className="tracking-wide text-[11.5px] font-mono-tech">{language.toUpperCase()}</span>
          {isUp ? (
            <ChevronUp size={11} className={`text-slate-400 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
          ) : (
            <ChevronDown size={11} className={`text-slate-400 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
          )}
        </button>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute ${dropdownPositionClass} rounded-xl shadow-xl p-1.5 z-50 duration-150 space-y-1 border ${isDark
            ? 'bg-[#17152B] border-[#8B5CF6]/35 shadow-black/50 text-slate-100'
            : 'bg-white border-slate-200/90 shadow-slate-900/10'
            }`}
        >
          <div
            className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider border-b mb-0.5 ${isDark ? 'text-slate-400 border-white/10' : 'text-slate-400 border-slate-100'
              }`}
          >
            Language
          </div>
          <button
            onClick={() => {
              setLanguage('en');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-medium transition-colors text-left cursor-pointer rounded-lg whitespace-nowrap ${language === 'en'
              ? isDark
                ? 'bg-[#8B5CF6]/20 text-[#22D3EE] font-bold'
                : 'bg-purple-50 text-[#7C3AED] font-bold'
              : isDark
                ? 'text-slate-200 hover:bg-white/5'
                : 'text-slate-700 hover:bg-slate-50'
              }`}
          >
            <span>English (EN)</span>
            {language === 'en' && <span className={isDark ? 'text-[#22D3EE] font-bold text-xs' : 'text-[#7C3AED] font-bold text-xs'}>✓</span>}
          </button>

          <button
            onClick={() => {
              setLanguage('hi');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-medium transition-colors text-left cursor-pointer rounded-lg whitespace-nowrap ${language === 'hi'
              ? isDark
                ? 'bg-[#8B5CF6]/20 text-[#22D3EE] font-bold'
                : 'bg-purple-50 text-[#7C3AED] font-bold'
              : isDark
                ? 'text-slate-200 hover:bg-white/5'
                : 'text-slate-700 hover:bg-slate-50'
              }`}
          >
            <span>हिंदी (HI)</span>
            {language === 'hi' && <span className={isDark ? 'text-[#22D3EE] font-bold text-xs' : 'text-[#7C3AED] font-bold text-xs'}>✓</span>}
          </button>
        </div>
      )}
    </div>
  );
}
