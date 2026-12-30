import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import { AdminChatInbox } from "@/components/admin/AdminChatInbox";

export default async function AdminChatPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'ADMIN') {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div className="adm-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6 border-[#8B5CF6]/25">
        <div>
          <p className="sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
            Operations · Live Inbox
          </p>
          <h1 className="mt-1 sdh-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Live Support Chat Inbox
          </h1>
          <p className="text-xs text-[#9B93AC] font-medium mt-0.5">
            Reply to customer inquiries and live chat sessions in real-time
          </p>
        </div>
      </div>

      <AdminChatInbox />
    </div>
  );
}
