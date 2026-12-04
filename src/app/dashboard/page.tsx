import type { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { connectDB } from '@/lib/db';
import { Order } from '@/models/Order';
import {
  normalizePlatformRole,
  resolveEntitlements,
} from '@/lib/security/entitlements';
import { PlatformUserDashboardClient } from '@/components/dashboard/PlatformUserDashboardClient';

export const metadata: Metadata = {
  title: 'User Dashboard | SANDY DIGITAL HUB',
  description:
    'Manage your SANDY DIGITAL HUB workspace, Mind Arena favorites, real service bookings, and experience preferences.',
};

export default async function UserDashboardPage() {
  let session = null;
  try {
    session = await getServerSession(authOptions);
  } catch {
    session = null;
  }

  let realOrderStats = {
    totalOrders: 0,
    processingOrders: 0,
    completedOrders: 0,
  };

  const rawRole = session?.user?.role || null;
  const normalizedRole = normalizePlatformRole(rawRole);
  const entitlements = resolveEntitlements('free');

  if (session?.user?.id) {
    try {
      await connectDB();
      const [totalOrders, processingOrders, completedOrders] = await Promise.all([
        Order.countDocuments({ userId: session.user.id }),
        Order.countDocuments({
          userId: session.user.id,
          orderStatus: { $in: ['PENDING', 'PROCESSING', 'AWAITING_CUSTOMER_VISIT'] },
        }),
        Order.countDocuments({ userId: session.user.id, orderStatus: 'COMPLETED' }),
      ]);
      realOrderStats = { totalOrders, processingOrders, completedOrders };
    } catch {
      // Keep zeroed real counts cleanly if DB temporarily unavailable
    }
  }

  const userProp = session?.user
    ? {
        name: session.user.name || 'Member',
        email: session.user.email || '',
        role: normalizedRole,
        rawRole: rawRole || undefined,
      }
    : null;

  return (
    <PlatformUserDashboardClient
      user={userProp}
      entitlements={entitlements}
      realOrderStats={realOrderStats}
    />
  );
}
