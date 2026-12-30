import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { AdminOrdersTable } from "@/components/admin/AdminOrdersTable";

export default async function AdminOrders() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'ADMIN') {
    redirect("/login");
  }

  let orders: any[] = [];
  try {
    await connectDB();
    orders = await Order.find().sort({ createdAt: -1 }).populate('userId', 'name email mobile').lean();
  } catch (err) {
    console.error('Failed to load orders:', err);
  }

  return (
    <div className="space-y-6">
      <div className="adm-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6 border-[#8B5CF6]/25">
        <div>
          <p className="sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
            Operations · Orders
          </p>
          <h1 className="mt-1 sdh-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            All Customer Orders
          </h1>
          <p className="text-xs text-[#9B93AC] font-medium mt-0.5">
            Manage live status, document attachments, and customer details ({orders.length} total)
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="text-gray-400 text-xs py-8 font-semibold">Loading orders data...</div>}>
        <AdminOrdersTable initialOrders={JSON.parse(JSON.stringify(orders))} />
      </Suspense>
    </div>
  );
}
