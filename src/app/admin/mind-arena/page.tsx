import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/authOptions';
import { getPlatformCapabilities } from '@/lib/env';
import { AdminMindArenaClient } from '@/components/admin/AdminMindArenaClient';

export default async function AdminMindArenaPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'ADMIN') {
    redirect('/login');
  }

  const capabilities = getPlatformCapabilities();

  return <AdminMindArenaClient capabilities={capabilities} />;
}
