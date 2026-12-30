import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { SaraWidget } from '@/components/SaraWidget';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="adm-shell flex min-h-screen flex-col lg:flex-row selection:bg-[#8B5CF6] selection:text-white">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col bg-[#0b0a12]">
        <AdminHeader />
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-3 sm:p-5 lg:p-8">
          {children}
        </main>
      </div>
      <SaraWidget />
    </div>
  );
}
