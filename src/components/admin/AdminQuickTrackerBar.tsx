'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';

export function AdminQuickTrackerBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/admin/orders?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="adm-card relative overflow-hidden p-4 sm:p-5 space-y-3 border-[#8B5CF6]/30 bg-gradient-to-r from-[#1c1338] via-[#161422] to-[#131020]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative flex items-center gap-2 sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C4B5FD]">
        <Search size={14} className="text-[#A78BFA]" />
        <span>Instant Order &amp; Request Lookup</span>
      </div>
      <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row gap-2.5">
        <input
          id="admin-quick-order-lookup"
          name="orderQuery"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Order ID (e.g. SDH-20260711-E9AB1A or E9AB1A)..."
          className="adm-input flex-1 px-4 py-3 text-xs sm:text-sm font-mono text-white placeholder:text-[#7f7791]"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(124,58,237,0.85)] transition-all hover:bg-[#8B5CF6]"
        >
          <span>Track Order</span>
          <ArrowRight size={15} />
        </button>
      </form>
    </div>
  );
}
