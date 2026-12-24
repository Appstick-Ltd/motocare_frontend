import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { siteFonts } from "@/components/landing/theme";
import { requireAdminSession } from "@/lib/auth/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();

  return (
    <div
      className={`${siteFonts} relative flex h-screen overflow-hidden bg-background text-foreground antialiased`}
      suppressHydrationWarning
    >
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Workspace */}
      <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden bg-[linear-gradient(var(--dawn),transparent_15rem)]">
        <Header
          userEmail={session.profile?.email}
          userName={session.profile?.full_name || "Super Admin"}
          userRole={session.profile?.role || "SUPER_ADMIN"}
        />

        <main className="flex-1 space-y-6 overflow-y-auto px-5 pb-10 pt-3 sm:px-7 md:px-8">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}
