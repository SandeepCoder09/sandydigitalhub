'use client';

import { useState } from 'react';
import { BarChart3, DollarSign, ShoppingBag, TrendingUp } from 'lucide-react';

export interface MonthlyAnalyticsPoint {
  month: string;
  revenue: number;
  orders: number;
}

interface AdminAnalyticsChartProps {
  totalRevenue: number;
  totalOrders: number;
  data?: MonthlyAnalyticsPoint[];
}

export function AdminAnalyticsChart({
  totalRevenue,
  totalOrders,
  data = [],
}: AdminAnalyticsChartProps) {
  const [metric, setMetric] = useState<'REVENUE' | 'ORDERS'>('REVENUE');

  const hasData = data.length > 0 && data.some((p) => p.revenue > 0 || p.orders > 0);
  const maxValue = hasData
    ? Math.max(...data.map((d) => (metric === 'REVENUE' ? d.revenue : d.orders)), 1)
    : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 sdh-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#A78BFA]">
            <TrendingUp size={13} /> Database Telemetry (Last 6 Months)
          </p>
          <h3 className="mt-1 sdh-display text-lg font-bold text-white">
            {metric === 'REVENUE' ? 'Paid Revenue Trend' : 'Order Volume Trend'}
          </h3>
        </div>

        <div className="inline-flex rounded-xl border border-white/12 bg-[#090810] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMetric('REVENUE')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${metric === 'REVENUE' ? 'bg-[#7C3AED] text-white' : 'text-[#9B93AC] hover:text-white'
              }`}
          >
            <DollarSign size={13} /> Revenue
          </button>
          <button
            type="button"
            onClick={() => setMetric('ORDERS')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${metric === 'ORDERS' ? 'bg-[#7C3AED] text-white' : 'text-[#9B93AC] hover:text-white'
              }`}
          >
            <ShoppingBag size={13} /> Orders
          </button>
        </div>
      </div>

      {!hasData ? (
        <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0e0d16] p-6 text-center">
          <BarChart3 size={26} className="text-[#8B5CF6]" />
          <p className="text-sm font-semibold text-white">
            No historical orders in the last 6 months
          </p>
          <p className="max-w-sm text-xs text-[#9B93AC]">
            Real MongoDB totals: ₹{totalRevenue.toLocaleString('en-IN')} paid revenue across {totalOrders} total orders. Placeholder chart data is intentionally disabled.
          </p>
        </div>
      ) : (
        <div className="flex h-56 items-end justify-between gap-2 px-1 pt-8 sm:gap-4">
          {data.map((item) => {
            const val = metric === 'REVENUE' ? item.revenue : item.orders;
            const heightPct = val > 0 ? Math.max(10, Math.round((val / maxValue) * 100)) : 3;
            return (
              <div
                key={item.month}
                className="group relative flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="pointer-events-none absolute -top-8 z-10 whitespace-nowrap rounded-lg border border-[#8B5CF6]/40 bg-[#090810] px-2.5 py-1 sdh-mono text-[10px] font-bold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  {metric === 'REVENUE'
                    ? `₹${val.toLocaleString('en-IN')}`
                    : `${val} order${val === 1 ? '' : 's'}`}
                </div>
                <div className="flex h-full w-full max-w-[44px] flex-col justify-end overflow-hidden rounded-t-xl bg-white/5">
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-xl transition-all duration-300 ${val > 0
                      ? 'bg-gradient-to-t from-[#5B21B6] via-[#7C3AED] to-[#A78BFA] group-hover:brightness-110'
                      : 'bg-white/10'
                      }`}
                  />
                </div>
                <span className="sdh-mono text-[11px] font-medium text-[#9B93AC] group-hover:text-white">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>

      )}
    </div>
  );
}
