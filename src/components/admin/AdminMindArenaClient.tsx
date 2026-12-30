'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Award,
  Binary,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Trophy,
  XCircle,
} from 'lucide-react';
import { MIND_ARENA_GAMES, GAME_CATEGORY_LABELS } from '@/lib/mind-arena/catalog';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';
import { lessons } from '@/data/binary-hub/lessons';
import { questions } from '@/data/binary-hub/questions';
import { PORTFOLIO_PROJECTS } from '@/data/portfolio';
import type { PlatformCapabilities } from '@/lib/env';

interface AdminStatsSnapshot {
  revenue: number;
  totalOrders: number;
  totalUsers: number;
  totalServices: number;
}

export function AdminMindArenaClient({
  capabilities,
}: {
  capabilities: PlatformCapabilities;
}) {
  const [stats, setStats] = useState<AdminStatsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const refreshStats = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/stats', { cache: 'no-store' });
      if (!res.ok) {
        setErrorMsg(`Stats API returned HTTP ${res.status}`);
        return;
      }
      setStats((await res.json()) as AdminStatsSnapshot);
    } catch {
      setErrorMsg('Unable to reach /api/admin/stats');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/stats', { cache: 'no-store' });
        if (!active) return;
        if (!res.ok) {
          setErrorMsg(`Stats API returned HTTP ${res.status}`);
          return;
        }
        setStats((await res.json()) as AdminStatsSnapshot);
      } catch {
        if (active) setErrorMsg('Unable to reach /api/admin/stats');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="adm-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-0.5 sdh-mono text-[10px] font-bold uppercase tracking-wider text-[#EDE7FF]">
            <BrainCircuit size={12} /> Platform Modules
          </span>
          <h1 className="sdh-display text-2xl font-extrabold text-white">
            Mind Arena &amp; Integrated Apps
          </h1>
          <p className="text-xs text-[#9B93AC] sm:text-sm">
            Live registry for Mind Arena, Binary Language Hub, Sandy Coder Portfolio, and environment capabilities.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void refreshStats()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#1e1b2d] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#8B5CF6]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh Telemetry
          </button>
          <Link
            href="/mind-arena"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-3.5 py-2 text-xs font-semibold text-white"
          >
            Open Arena <ExternalLink size={13} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="adm-card space-y-1 p-5">
          <p className="sdh-mono text-[10px] uppercase text-[#9B93AC]">Mind Arena Games</p>
          <p className="sdh-display text-3xl font-extrabold text-white">{MIND_ARENA_GAMES.length}</p>
          <p className="text-xs text-[#C4B5FD]">Live &amp; Playable</p>
        </div>
        <div className="adm-card space-y-1 p-5">
          <p className="sdh-mono text-[10px] uppercase text-[#9B93AC]">Binary Hub Bank</p>
          <p className="sdh-display text-3xl font-extrabold text-white">{lessons.length} / {questions.length}</p>
          <p className="text-xs text-[#C4B5FD]">Lessons / Quiz Questions</p>
        </div>
        <div className="adm-card space-y-1 p-5">
          <p className="sdh-mono text-[10px] uppercase text-[#9B93AC]">Portfolio Projects</p>
          <p className="sdh-display text-3xl font-extrabold text-white">{PORTFOLIO_PROJECTS.length}</p>
          <p className="text-xs text-[#C4B5FD]">Native /portfolio</p>
        </div>
        <div className="adm-card space-y-1 p-5">
          <p className="sdh-mono text-[10px] uppercase text-[#9B93AC]">DB Users / Orders</p>
          <p className="sdh-display text-3xl font-extrabold text-white">
            {loading ? '…' : errorMsg ? 'Err' : `${stats?.totalUsers ?? 0} / ${stats?.totalOrders ?? 0}`}
          </p>
          <p className="text-xs text-[#9B93AC]">From /api/admin/stats</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="adm-card overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <h2 className="sdh-display text-base font-bold text-white">
              Mind Arena Game Registry
            </h2>
            <span className="rounded-full bg-[#8B5CF6]/18 px-2.5 py-0.5 text-[11px] font-bold text-[#EDE7FF]">
              {MIND_ARENA_GAMES.length} Live
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#D8D3E4]">
              <thead className="border-b border-white/10 bg-[#0e0d16] sdh-mono text-[10px] uppercase text-[#9B93AC]">
                <tr>
                  <th className="p-3.5">Module</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Pause</th>
                  <th className="p-3.5">Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {MIND_ARENA_GAMES.map((g) => (
                  <tr key={g.slug} className="hover:bg-white/4">
                    <td className="p-3.5 font-bold text-white">{g.title}</td>
                    <td className="p-3.5 text-[#B8B2C4]">{GAME_CATEGORY_LABELS[g.category]}</td>
                    <td className="p-3.5">{g.supportsPause ? 'Yes' : 'Continuous'}</td>
                    <td className="p-3.5">
                      <Link
                        href={`/mind-arena/${g.slug}`}
                        target="_blank"
                        className="sdh-mono text-[#C4B5FD] hover:underline"
                      >
                        /mind-arena/{g.slug}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="adm-card space-y-3 p-5">
            <h2 className="inline-flex items-center gap-2 sdh-display text-sm font-bold text-white">
              <ShieldCheck size={16} className="text-[#A78BFA]" /> Environment Readiness
            </h2>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'MongoDB Atlas URI', ok: capabilities.mongodb },
                { label: 'Auth Session Secret', ok: capabilities.authSecret },
                { label: 'Google OAuth', ok: capabilities.googleOAuth },
                { label: 'Email Transport', ok: capabilities.emailTransport },
              ].map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0e0d16] p-2.5"
                >
                  <span className="font-semibold text-[#D8D3E4]">{item.label}</span>
                  <span className={`inline-flex items-center gap-1 font-bold ${item.ok ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {item.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {item.ok ? 'Ready' : 'Missing'}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="adm-card space-y-3 p-5">
            <h2 className="inline-flex items-center gap-2 sdh-display text-sm font-bold text-white">
              <Sliders size={16} className="text-[#A78BFA]" /> Planned Admin APIs
            </h2>
            <div className="space-y-2 text-xs">
              {[
                { icon: Trophy, label: 'Score Moderation Queue' },
                { icon: Calendar, label: 'Daily Challenge Publisher' },
                { icon: Award, label: 'Achievement Manager' },
                { icon: ShieldAlert, label: 'Pro Entitlements' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-dashed border-white/15 p-2.5 text-[#B8B2C4]"
                >
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <Icon size={14} className="text-[#A78BFA]" /> {label}
                  </span>
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 sdh-mono text-[10px] text-amber-300">
                    Not built
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2 text-xs">
              <Link href="/binary-language-hub" target="_blank" className="inline-flex items-center gap-1 font-semibold text-[#C4B5FD] hover:underline">
                <Binary size={13} /> Binary Hub
              </Link>
              <Link href="/portfolio" target="_blank" className="inline-flex items-center gap-1 font-semibold text-[#C4B5FD] hover:underline">
                <Code2 size={13} /> Portfolio
              </Link>
              <Link href="/admin/site-control" className="inline-flex items-center gap-1 font-semibold text-[#C4B5FD] hover:underline">
                <Compass size={13} /> Site Control
              </Link>
            </div>
          </div>

          <div className="adm-card space-y-2 p-5">
            <h3 className="sdh-display text-sm font-bold text-white">
              Horizon Roadmap ({FUTURE_EXPERIENCE_MODULES.length} Planned)
            </h3>
            <p className="text-xs text-[#9B93AC]">
              Tracked on /experiments and /explore as Coming Soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
