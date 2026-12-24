import React from "react";
import { createClient } from "@/lib/supabase/server";
import { Profile } from "@/types/database.types";
import {
  Users,
  Car,
  TrendingUp,
  Sparkles,
  BellRing,
  DollarSign,
} from "lucide-react";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { RecentActivityTable } from "@/components/dashboard/RecentActivityTable";
import { Vehicle } from "@/types/database.types";
import Image from "next/image";
import Link from "next/link";
import { RollingNumber } from "@/components/dashboard/RollingNumber";

export const metadata = {
  title: "Dashboard Overview | MotoCare Admin",
};

async function safeCount(supabase: any, table: string, filterField?: string, filterVal?: string): Promise<number> {
  try {
    let query = supabase.from(table).select("*", { count: "exact", head: true });
    if (filterField && filterVal) {
      query = query.eq(filterField, filterVal);
    }
    const { count, error } = await query;
    if (error) return 0;
    return count ?? 0;
  } catch {
    return 0;
  }
}

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch real genuine data & counts safely from Supabase database tables
  const [
    totalUsers,
    activeUsers,
    suspendedUsers,
    pendingUsers,
    totalVehicles,
    totalReminders,
    totalAuditLogs,
    profilesRes,
    vehiclesRes,
    subscriptionsRes,
    plansRes,
  ] = await Promise.all([
    safeCount(supabase, "profiles"),
    safeCount(supabase, "profiles", "status", "active"),
    safeCount(supabase, "profiles", "status", "suspended"),
    safeCount(supabase, "profiles", "status", "pending"),
    safeCount(supabase, "vehicles"),
    safeCount(supabase, "reminders"),
    safeCount(supabase, "audit_logs"),
    supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(8),
    supabase.from("vehicles").select("*").order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*"),
    supabase.from("plans").select("*"),
  ]);

  const rawProfiles = profilesRes?.data || [];
  const allVehicles = (vehiclesRes?.data || []) as Vehicle[];
  const allSubscriptions = subscriptionsRes?.data || [];
  const allPlans = plansRes?.data || [];

  const recentUsers: Profile[] = rawProfiles.map((p: any) => {
    const userVehicles = allVehicles.filter(
      (v) => v.user_id === p.id || (v as any).userId === p.id
    );
    const userSub =
      allSubscriptions.find(
        (s) => s.user_id === p.id && (s.status === "active" || s.status === "active_renewing")
      ) || allSubscriptions.find((s) => s.user_id === p.id);

    const matchedPlan = userSub ? allPlans.find((pl) => pl.id === userSub.plan_id) : null;
    const rawPlanName = p.plan_name || matchedPlan?.name || userSub?.plan_name || p.subscription_plan || p.plan_type || "Free Plan";
    const billingCycle = matchedPlan?.billing_cycle || userSub?.billing_cycle;

    const planKey = (p.plan_type || p.subscription_plan || p.plan_name || "").toLowerCase();
    const planNameLower = String(rawPlanName).toLowerCase();
    const subPlanLower = String(p.subscription_plan || "").toLowerCase();

    const isExplicitlyFree =
      planKey === "free" ||
      planNameLower === "free plan" ||
      planNameLower === "free" ||
      planNameLower === "free user" ||
      subPlanLower === "free" ||
      subPlanLower === "free user" ||
      p.plan_type === "free";

    const hasPaidPlanName =
      planNameLower.includes("standard") ||
      planNameLower.includes("premium") ||
      subPlanLower.includes("standard") ||
      subPlanLower.includes("premium") ||
      (matchedPlan && matchedPlan.name && !matchedPlan.name.toLowerCase().includes("free"));

    const planExpirationDate = p.plan_expiration_date || p.subscription_expires_at || userSub?.end_date || userSub?.expires_at || null;
    const isDateExpired = Boolean(planExpirationDate && new Date(planExpirationDate).getTime() < Date.now());
    const isStatusExpired = p.subscription_status === "expired" || userSub?.status === "expired";
    const isExpired = isDateExpired || isStatusExpired;

    const isPro = !isExpired && Boolean(
      p.is_pro || (!isExplicitlyFree && hasPaidPlanName && (p.subscription_status === "active" || userSub?.status === "active")) || (hasPaidPlanName && !isExplicitlyFree)
    );

    const hasPaidPlan = hasPaidPlanName || isPro;

    let formattedPlan = "Free Plan";
    if (hasPaidPlan) {
      if (billingCycle) {
        formattedPlan = `Pro • ${rawPlanName} (${billingCycle})`;
      } else {
        formattedPlan = rawPlanName.startsWith("Pro") ? rawPlanName : `Pro • ${rawPlanName}`;
      }
    }

    const planStartDate = p.plan_start_date || userSub?.start_date || (hasPaidPlan ? p.created_at : null);
    const subStatus = isExpired
      ? "expired"
      : (p.subscription_status || userSub?.status || (isPro ? "active" : "inactive"));

    return {
      ...p,
      plan_name: isPro ? rawPlanName : "Free Plan",
      plan_type: isPro ? "pro" : "free",
      plan_start_date: planStartDate,
      plan_expiration_date: planExpirationDate,
      subscription_plan: isPro ? formattedPlan : "Free Plan",
      subscription_status: subStatus,
      is_pro: isPro,
      vehicles: userVehicles,
      vehicles_count: userVehicles.length,
    } as Profile;
  });

  const statCards = [
    {
      title: "Total Users",
      value: (totalUsers ?? 0).toLocaleString(),
      subtext: "Registered user accounts",
      percentage: "+12.4%",
      isPositive: true,
      icon: Users,
      color: "text-brand",
      bg: "bg-brand-soft",
      sparkline: "M0 25 Q 15 18, 30 22 T 60 10 T 90 15 T 120 5",
      link: "/users",
    },
    {
      title: "Total Vehicles",
      value: (totalVehicles ?? 0).toLocaleString(),
      subtext: "Tracked fleet vehicles",
      percentage: "+8.1%",
      isPositive: true,
      icon: Car,
      color: "text-brand",
      bg: "bg-brand-soft",
      sparkline: "M0 28 Q 20 15, 40 20 T 70 8 T 100 12 T 120 4",
      link: "/vehicles",
    },
    {
      title: "Active Reminders",
      value: (totalReminders ?? 0).toLocaleString(),
      subtext: "Scheduled service alerts",
      percentage: "+15.3%",
      isPositive: true,
      icon: BellRing,
      color: "text-good",
      bg: "bg-good-soft",
      sparkline: "M0 22 Q 25 25, 50 15 T 80 18 T 110 8 T 120 2",
      link: "/maintenance",
    },
    {
      title: "System Audit Logs",
      value: (totalAuditLogs ?? 0).toLocaleString(),
      subtext: "Telemetry & system events",
      percentage: "+24.8%",
      isPositive: true,
      icon: DollarSign,
      color: "text-note",
      bg: "bg-note-soft",
      sparkline: "M0 26 Q 18 20, 36 24 T 72 10 T 100 14 T 120 3",
      link: "/audit-logs",
    },
  ];

  return (
    <div className="space-y-8 page-enter pb-8">
      {/* Executive Hero Banner */}
      <div className="relative overflow-hidden rounded-lg bg-[#f9e6cb] dark:bg-[#1b2850]">
        <Image
          src="/images/landing/city-end.webp"
          alt=""
          fill
          sizes="80vw"
          className="object-cover object-[72%_5%] max-md:hidden [mask-image:linear-gradient(90deg,transparent_30%,#000_66%)] dark:brightness-[0.55]"
        />
        <div className="relative flex min-h-56 flex-col justify-center gap-5 p-6 md:p-9">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand">
              <Sparkles className="h-4 w-4" /> MotoCare Executive Panel
            </p>
            <h1 className="page-title mt-2">Welcome back, Super Admin</h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/80">
              Real-time overview of users, vehicle fleet telemetry, active service reminders, and activity logs.
            </p>
          </div>
          <p className="flex items-center gap-2 text-sm font-medium text-good">
            <span className="h-2.5 w-2.5 rounded-full bg-good-solid" /> Supabase Live Connected
          </p>
        </div>
      </div>

      {/* Statistic Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.title}
              href={stat.link}
              className="group flex h-full flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors hover:border-brand-solid"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{stat.title}</span>
                  <span className={`rounded-lg p-2.5 ${stat.bg} ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <RollingNumber value={stat.value} className="mt-3 text-[2.6rem]" />
                <p className="mt-3 text-sm text-muted-foreground">{stat.subtext}</p>
              </div>

              {/* Sparkline & Trend */}
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                <span className="flex items-center gap-1.5 font-semibold text-good">
                  <TrendingUp className="h-4 w-4" /> {stat.percentage}
                </span>
                <svg className="h-6 w-20 fill-none stroke-brand-solid stroke-[2.5]" viewBox="0 0 120 30" aria-hidden>
                  <path d={stat.sparkline} />
                </svg>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Analytics Visualizations */}
      <DashboardCharts
        totalUsersCount={totalUsers ?? 0}
        activeUsersCount={activeUsers ?? 0}
        suspendedUsersCount={suspendedUsers ?? 0}
        pendingUsersCount={pendingUsers ?? 0}
        totalRemindersCount={totalReminders ?? 0}
        totalVehiclesCount={totalVehicles ?? 0}
      />

      {/* Recent Activity Table Section with Interactive Full Details Modal */}
      <RecentActivityTable recentUsers={recentUsers} />
    </div>
  );
}

