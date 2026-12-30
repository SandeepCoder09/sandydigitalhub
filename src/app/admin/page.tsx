/* eslint-disable @typescript-eslint/no-explicit-any */
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { connectDB } from '@/lib/db';
import { Order } from '@/models/Order';
import { User } from '@/models/User';
import { Service } from '@/models/Service';
import { SecurityLog } from '@/models/SecurityLog';
import {
  AdminAnalyticsChart,
  type MonthlyAnalyticsPoint,
} from '@/components/admin/AdminAnalyticsChart';
import { AdminQuickTrackerBar } from '@/components/admin/AdminQuickTrackerBar';
import { formatOrderId, formatDateTime } from '@/lib/utils';
import {
  ArrowUpRight,
  Binary,
  BrainCircuit,
  CheckCircle2,
  Code2,
  DollarSign,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    redirect('/login');
  }

  let totalOrders = 0;
  let totalUsers = 0;
  let totalServices = 0;
  let revenue = 0;
  let todayRevenue = 0;
  let recentOrders: any[] = [];
  let recentUsers: any[] = [];
  let recentSecurityLogs: any[] = [];
  let monthlySeries: MonthlyAnalyticsPoint[] = [];

  try {
    await connectDB();

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [
      ordersCount,
      usersCount,
      servicesCount,
      revenueResult,
      todayRevenueResult,
      monthlyAgg,
      ordersList,
      usersList,
      logsList,
    ] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments({ role: 'CUSTOMER' }),
      Service.countDocuments(),
      Order.aggregate([
        { $match: { paymentStatus: 'PAID' } },
        { $group: { _id: null, totalRevenue: { $sum: '$total' } } },
      ]),
      Order.aggregate([
        { $match: { paymentStatus: 'PAID', createdAt: { $gte: startOfDay } } },
        { $group: { _id: null, todayRevenue: { $sum: '$total' } } },
      ]),
      Order.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        {
          $group: {
            _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
            orders: { $sum: 1 },
            revenue: {
              $sum: { $cond: [{ $eq: ['$paymentStatus', 'PAID'] }, '$total', 0] },
            },
          },
        },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(6).populate('userId', 'name email mobile'),
      User.find({ role: 'CUSTOMER' }).sort({ createdAt: -1 }).limit(3).lean(),
      SecurityLog.find().sort({ createdAt: -1 }).limit(3).lean(),
    ]);

    totalOrders = ordersCount;
    totalUsers = usersCount;
    totalServices = servicesCount;
    revenue = revenueResult[0]?.totalRevenue || 0;
    todayRevenue = todayRevenueResult[0]?.todayRevenue || 0;
    recentOrders = ordersList;
    recentUsers = usersList;
    recentSecurityLogs = logsList;

    const bucketMap = new Map<string, { revenue: number; orders: number }>();
    for (const row of monthlyAgg) {
      const key = `${row._id.year}-${row._id.month}`;
      bucketMap.set(key, { revenue: row.revenue || 0, orders: row.orders || 0 });
    }

    monthlySeries = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
      const found = bucketMap.get(key);
      return {
        month: d.toLocaleString('en-US', { month: 'short' }),
        revenue: found?.revenue || 0,
        orders: found?.orders || 0,
      };
    });
  } catch (dbErr) {
    console.error('Failed to load admin stats from DB:', dbErr);
  }

  const activityFeed: Array<{
    icon: typeof ShoppingBag;
    tone: string;
    text: string;
    time: string;
  }> = [];

  recentOrders.slice(0, 3).forEach((o: any) => {
    const brandedId = formatOrderId(o._id, o.createdAt);
    activityFeed.push({
      icon: o.paymentStatus === 'PAID' ? CheckCircle2 : ShoppingBag,
      tone:
        o.paymentStatus === 'PAID'
          ? 'bg-emerald-500/15 text-emerald-300'
          : 'bg-[#8B5CF6]/20 text-[#C4B5FD]',
      text: `Order ${brandedId} · ₹${o.total}`,
      time: formatDateTime(o.createdAt),
    });
  });

  recentUsers.forEach((u: any) => {
    activityFeed.push({
      icon: Users,
      tone: 'bg-[#8B5CF6]/20 text-[#C4B5FD]',
      text: `New user: ${u.name} (${u.email})`,
      time: formatDateTime(u.createdAt),
    });
  });

  recentSecurityLogs.forEach((l: any) => {
    activityFeed.push({
      icon: ShieldCheck,
      tone: 'bg-amber-500/15 text-amber-300',
      text: `${l.action || l.event || 'Security event'} (${l.ip || 'system'})`,
      time: formatDateTime(l.createdAt || l.timestamp),
    });
  });

  return (
    <div className="space-y-6">
      {/* Command Header */}
      <div className="adm-card relative overflow-hidden flex flex-col justify-between gap-4 p-5 sm:p-6 lg:flex-row lg:items-center border-[#8B5CF6]/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative">
          <p className="sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
            SANDY DIGITAL HUB · CONTROL CENTER
          </p>
          <h1 className="mt-1 sdh-display text-2xl font-extrabold text-white sm:text-3xl">
            Command Overview
          </h1>
          <p className="mt-0.5 text-xs text-[#9B93AC] sm:text-sm">
            Welcome back, <span className="font-bold text-[#EDE7FF]">{session.user.name || 'Admin'}</span>. All metrics below query live MongoDB collections.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1e1b2d] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]"
          >
            <ShoppingBag size={13} /> View Orders
          </Link>
          <Link
            href="/admin/services"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_24px_-12px_rgba(124,58,237,0.85)]"
          >
            <Plus size={13} /> Add Service
          </Link>
        </div>
      </div>

      {/* Quick Tracker */}
      <AdminQuickTrackerBar />

      {/* Live KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Paid Revenue', value: `₹${revenue.toLocaleString('en-IN')}`, sub: `Today: ₹${todayRevenue.toLocaleString('en-IN')}`, icon: DollarSign },
          { label: 'Total Orders', value: totalOrders.toString(), sub: 'Recorded in DB', icon: ShoppingBag },
          { label: 'Registered Users', value: totalUsers.toString(), sub: 'Customer accounts', icon: Users },
          { label: 'Services', value: totalServices.toString(), sub: 'Catalog records', icon: Wrench },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="adm-card space-y-3 p-4 sm:p-5 transition-colors hover:border-[#8B5CF6]/55">
              <div className="flex items-center justify-between">
                <span className="sdh-mono text-[10px] font-bold uppercase tracking-wider text-[#9B93AC]">
                  {kpi.label}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5CF6]/18 text-[#C4B5FD]">
                  <Icon size={17} />
                </span>
              </div>
              <div>
                <div className="sdh-display text-2xl font-extrabold text-white sm:text-3xl">
                  {kpi.value}
                </div>
                <p className="mt-0.5 text-[11px] text-[#9B93AC]">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Integrated Platform Modules Shortcut Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { href: '/admin/mind-arena', icon: BrainCircuit, title: 'Mind Arena', meta: '6 Live Cognitive Games' },
          { href: '/binary-language-hub', icon: Binary, title: 'Binary Language Hub', meta: '13 Lessons · 77 Quiz Drills', external: true },
          { href: '/portfolio', icon: Code2, title: 'Sandy Coder Portfolio', meta: '10 Showcase Projects', external: true },
        ].map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              target={mod.external ? '_blank' : undefined}
              className="group adm-card flex items-center justify-between gap-4 p-4 transition-colors hover:border-[#8B5CF6]"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-[#C4B5FD]">
                  <Icon size={19} />
                </span>
                <span className="min-w-0">
                  <strong className="block truncate sdh-display text-sm font-bold text-white group-hover:text-[#C4B5FD]">
                    {mod.title}
                  </strong>
                  <span className="block truncate text-[11px] text-[#9B93AC]">{mod.meta}</span>
                </span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-[#777181] group-hover:text-[#A78BFA]" />
            </Link>
          );
        })}
      </div>

      {/* Chart + Live Activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="adm-card p-5 sm:p-6 lg:col-span-2">
          <AdminAnalyticsChart
            totalRevenue={revenue}
            totalOrders={totalOrders}
            data={monthlySeries}
          />
        </div>

        <div className="adm-card flex flex-col justify-between space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="inline-flex items-center gap-2 sdh-display text-base font-bold text-white">
              <Sparkles size={16} className="text-[#A78BFA]" /> Recent Activity
            </h2>
            <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2.5 py-0.5 sdh-mono text-[10px] font-bold text-[#EDE7FF]">
              LIVE DB
            </span>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto">
            {activityFeed.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#9B93AC]">
                No recent database events recorded.
              </p>
            ) : (
              activityFeed.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-[#0e0d16] p-2.5"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}>
                      <Icon size={14} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{item.text}</p>
                      <span className="sdh-mono text-[10px] text-[#9B93AC]">{item.time}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <Link
            href="/admin/security-logs"
            className="block rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 py-2.5 text-center text-xs font-bold text-[#EDE7FF] hover:bg-[#7C3AED] hover:text-white transition-colors"
          >
            View Security Logs →
          </Link>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="adm-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 p-5 sm:p-6">
          <div>
            <h2 className="sdh-display text-base font-bold text-white">Recent Orders</h2>
            <p className="text-xs text-[#9B93AC]">Latest records from MongoDB</p>
          </div>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C4B5FD] hover:text-white"
          >
            View All ({totalOrders}) <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#D8D3E4]">
            <thead className="border-b border-white/10 bg-[#0e0d16] sdh-mono text-[10px] uppercase tracking-wider text-[#9B93AC]">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#9B93AC]">
                    No orders found in database yet.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order: any) => {
                  const brandedId = formatOrderId(order._id, order.createdAt);
                  return (
                    <tr key={order._id.toString()} className="hover:bg-white/4">
                      <td className="p-4 sdh-mono font-bold text-[#C4B5FD]">{brandedId}</td>
                      <td className="p-4">
                        <div className="font-bold text-white">{order.userId?.name || 'Customer'}</div>
                        <div className="text-[11px] text-[#9B93AC]">{order.userId?.email || 'N/A'}</div>
                      </td>
                      <td className="p-4 font-bold text-white">₹{order.total}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            order.paymentStatus === 'PAID'
                              ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                              : 'border-amber-400/35 bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-[#D8D3E4]">{order.orderStatus}</td>
                      <td className="p-4 text-right">
                        <Link
                          href={`/admin/orders?search=${brandedId}`}
                          className="inline-block rounded-lg bg-[#7C3AED] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#8B5CF6]"
                        >
                          Inspect
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
