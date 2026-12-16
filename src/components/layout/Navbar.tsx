import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export async function Navbar() {
  let session = null;
  try {
    session = await getServerSession(authOptions);
  } catch {
    session = null;
  }

  return (
    <>
      {/* 1. Desktop Permanent Sidebar (lg+) */}
      <AppSidebar initialSession={session} />

      {/* Mobile and tablet navigation (< lg) */}
      <MobileBottomNav session={session} />
    </>
  );
}
