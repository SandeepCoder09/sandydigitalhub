import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Partner } from "@/models/Partner";
import { AdminUsersManager } from "@/components/admin/AdminUsersManager";
import { isProtectedSuperAdmin } from "@/lib/rbac";
import { ensureFlagshipPartners } from "@/lib/ensurePartners";

export default async function AdminUsers() {
  const session = await getServerSession(authOptions);
  const userRole = (session?.user as any)?.role || '';

  if (!session || !isProtectedSuperAdmin(userRole)) {
    redirect("/login");
  }

  let users: any[] = [];
  let partners: any[] = [];

  try {
    await connectDB();
    await ensureFlagshipPartners();

    const [rawUsers, rawPartners] = await Promise.all([
      User.find().select('-password -resetPasswordToken').sort({ createdAt: -1 }).lean(),
      Partner.find({ status: { $in: ['ACTIVE', 'PENDING'] } }).select('_id name branchCode city state').lean(),
    ]);

    users = rawUsers;
    partners = rawPartners.map((p: any) => ({
      id: p._id.toString(),
      name: p.name,
      branchCode: p.branchCode,
      city: p.city,
      state: p.state,
    }));
  } catch (err) {
    console.error('Failed to load users:', err);
  }

  const currentUser = {
    id: (session.user as any).id || '',
    email: session.user.email || '',
    role: userRole,
    name: session.user.name || 'Super Admin',
  };

  return (
    <div className="space-y-6">
      <div className="adm-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6 border-[#8B5CF6]/25">
        <div>
          <p className="sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
            People &amp; RBAC
          </p>
          <h1 className="mt-1 sdh-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Manage User Accounts
          </h1>
          <p className="text-xs text-[#9B93AC] font-medium mt-0.5">
            Role-Based Access Control &amp; User Administration ({users.length} total registered accounts)
          </p>
        </div>
      </div>

      <AdminUsersManager
        initialUsers={JSON.parse(JSON.stringify(users))}
        initialPartners={JSON.parse(JSON.stringify(partners))}
        currentUser={currentUser}
      />
    </div>
  );
}
