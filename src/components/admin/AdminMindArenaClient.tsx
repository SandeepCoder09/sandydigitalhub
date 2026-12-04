'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Award,
  BrainCircuit,
  Calendar,
  CheckCircle2,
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
import type { PlatformCapabilities } from '@/lib/env';

interface AdminStatsSnapshot {
  revenue: number;
  totalOrders: number;
  totalUsers: number;
  totalServices: number;
}

interface AdminMindArenaClientProps {
  capabilities: PlatformCapabilities;
}

export function AdminMindArenaClient({ capabilities }: AdminMindArenaClientProps) {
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
      const data = (await res.json()) as AdminStatsSnapshot;
      setStats(data);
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
        const data = (await res.json()) as AdminStatsSnapshot;
        if (active) setStats(data);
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
      {/* Header Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-700 bg-violet-50 px-2.5 py-0.5 rounded-full">
            <BrainCircuit size={13} /> SANDY DIGITAL HUB · Platform Control
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">
            Mind Arena &amp; Experience Modules
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Live frontend game modules, future Coming Soon inventory, and real backend API contract readiness.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void refreshStats()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold border border-gray-200 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span>Refresh Live Telemetry</span>
          </button>
          <Link
            href="/mind-arena"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
          >
            <span>Open Mind Arena</span>
            <ExternalLink size={13} />
          </Link>
        </div>
      </div>

      {/* Real Existing API Telemetry + Catalog Inventory */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Live Game Modules
          </div>
          <div className="text-2xl font-black text-gray-900">{MIND_ARENA_GAMES.length}</div>
          <div className="text-xs font-medium text-violet-700">Practice Mode Active</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Future Worlds (Locked)
          </div>
          <div className="text-2xl font-black text-gray-900">
            {FUTURE_EXPERIENCE_MODULES.length}
          </div>
          <div className="text-xs font-medium text-amber-700">Marked Coming Soon</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Registered Customers (DB)
          </div>
          <div className="text-2xl font-black text-gray-900">
            {loading ? '...' : errorMsg ? 'Error' : stats?.totalUsers ?? 0}
          </div>
          <div className="text-xs font-medium text-gray-500">From `/api/admin/stats`</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Active Service Orders (DB)
          </div>
          <div className="text-2xl font-black text-gray-900">
            {loading ? '...' : errorMsg ? 'Error' : stats?.totalOrders ?? 0}
          </div>
          <div className="text-xs font-medium text-gray-500">From `/api/admin/stats`</div>
        </div>
      </div>

      {/* Capability Checks & Active Game Registry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-gray-900">
              Mind Arena Frontend Game Registry
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700">
              {MIND_ARENA_GAMES.length} Live UI Modules
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-[10px] font-extrabold">
                <tr>
                  <th className="p-3.5">Module</th>
                  <th className="p-3.5">Discipline</th>
                  <th className="p-3.5">Pause Support</th>
                  <th className="p-3.5">Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MIND_ARENA_GAMES.map((g) => (
                  <tr key={g.slug} className="hover:bg-gray-50/70">
                    <td className="p-3.5 font-bold text-gray-900">{g.title}</td>
                    <td className="p-3.5 text-gray-600">{GAME_CATEGORY_LABELS[g.category]}</td>
                    <td className="p-3.5">
                      {g.supportsPause ? 'Supported' : 'Continuous Reflex'}
                    </td>
                    <td className="p-3.5">
                      <Link
                        href={`/mind-arena/${g.slug}`}
                        className="font-mono text-violet-700 hover:underline"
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

        {/* Backend Readiness & Pending Admin Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-5 space-y-3">
            <h2 className="text-sm font-black text-gray-900 flex items-center gap-2">
              <ShieldCheck size={16} className="text-violet-600" />
              Environment Capability Flags
            </h2>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'MongoDB Atlas URI', ok: capabilities.mongodb },
                { label: 'Auth Session Secret', ok: capabilities.authSecret },
                { label: 'Google OAuth Credentials', ok: capabilities.googleOAuth },
                { label: 'Verification Email Transport', ok: capabilities.emailTransport },
              ].map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <span className="font-semibold text-gray-700">{item.label}</span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      item.ok ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {item.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {item.ok ? 'Ready' : 'Missing'}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-5 space-y-3">
            <h2 className="text-sm font-black text-gray-900 flex items-center gap-2">
              <Sliders size={16} className="text-violet-600" />
              Phase 4–6 Admin Backend Contracts
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              The following admin panels render empty readiness states cleanly until their backend route handlers are created in Phase 6:
            </p>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {[
                { icon: Trophy, label: 'Score Moderation Queue', endpoint: '/api/admin/mind-arena/moderation' },
                { icon: Calendar, label: 'Daily Challenge Publisher', endpoint: '/api/admin/mind-arena/challenges' },
                { icon: Award, label: 'Achievement Catalog Manager', endpoint: '/api/admin/mind-arena/achievements' },
                { icon: ShieldAlert, label: 'Subscription Entitlements', endpoint: '/api/admin/mind-arena/analytics' },
              ].map((panel) => {
                const Icon = panel.icon;
                return (
                  <div
                    key={panel.label}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-dashed border-gray-300 text-gray-600"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
                      <Icon size={14} className="text-violet-600" />
                      {panel.label}
                    </span>
                    <span className="font-mono text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                      Pending
                    </span>
                  </div>
                );
              })}
            </div>
            <Link
              href="/admin/site-control"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline pt-1"
            >
              <Compass size={13} /> Configure Page Locks &amp; Emergency Maintenance →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
