import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "@/lib/auth/session";
import { Profile, Vehicle, ServiceRecord, FuelLog } from "@/types/database.types";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDate } from "@/lib/utils";
import {
  ArrowLeft,
  Crown,
  User as UserIcon,
  Car,
  Bike,
  Gauge,
  Fuel,
  Navigation,
  Clock,
  Wrench,
  Flame,
  Phone,
  Calendar,
  CheckCircle2,
  XCircle,
  CreditCard,
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return {
    title: `User Profile #${resolvedParams.id.slice(0, 8)} | MotoCare Admin`,
  };
}

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminSession();
  const { id } = await params;
  const supabase = await createClient();

  const [
    { data: rawUser },
    { data: vehicles },
    { data: subscriptions },
    { data: plans },
    { data: serviceRecords },
    { data: fuelLogs },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", id).maybeSingle(),
    supabase.from("vehicles").select("*").eq("user_id", id).order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*").eq("user_id", id),
    supabase.from("plans").select("*"),
    supabase.from("service_records").select("*").eq("user_id", id).order("created_at", { ascending: false }),
    supabase.from("fuel_logs").select("*").eq("user_id", id).order("created_at", { ascending: false }),
  ]);

  if (!rawUser) {
    const { data: authUser } = await supabase.auth.admin?.getUserById(id).catch(() => ({ data: null })) || { data: null };
    if (!authUser) {
      notFound();
    }
  }

  const userSub = Array.isArray(subscriptions)
    ? subscriptions.find((s: any) => s.status === "active" || s.status === "active_renewing") || subscriptions[0]
    : subscriptions;

  const matchedPlan = userSub && plans ? plans.find((pl: any) => pl.id === userSub.plan_id) : null;
  const rawPlanName = rawUser?.plan_name || matchedPlan?.name || userSub?.plan_name || rawUser?.subscription_plan || rawUser?.plan_type || "Free Plan";
  const billingCycle = matchedPlan?.billing_cycle || userSub?.billing_cycle;

  const planExpirationDate = rawUser?.plan_expiration_date || rawUser?.subscription_expires_at || userSub?.end_date || userSub?.expires_at || null;
  const isDateExpired = Boolean(planExpirationDate && new Date(planExpirationDate).getTime() < Date.now());
  const isStatusExpired = rawUser?.subscription_status === "expired" || userSub?.status === "expired";
  const isExpired = isDateExpired || isStatusExpired;

  const hasPaidPlan = Boolean(
    (rawUser?.plan_type && String(rawUser.plan_type).toLowerCase() !== "free") ||
    (rawUser?.subscription_plan && String(rawUser.subscription_plan).toLowerCase() !== "free" && !String(rawUser.subscription_plan).toLowerCase().includes("free")) ||
    (rawPlanName &&
      String(rawPlanName).toLowerCase() !== "free" &&
      String(rawPlanName).toLowerCase() !== "free plan" &&
      String(rawPlanName).toLowerCase() !== "free user")
  );

  const isPro = !isExpired && Boolean(
    rawUser?.is_pro || hasPaidPlan
  );

  let formattedPlan = "Free Plan";
  if (hasPaidPlan) {
    if (billingCycle) {
      formattedPlan = `Pro • ${rawPlanName} (${billingCycle})`;
    } else {
      formattedPlan = rawPlanName.startsWith("Pro") ? rawPlanName : `Pro • ${rawPlanName}`;
    }
  }

  const planStartDate = rawUser?.plan_start_date || userSub?.start_date || (hasPaidPlan ? rawUser?.created_at : null);
  const subStatus = isExpired
    ? "expired"
    : (rawUser?.subscription_status || userSub?.status || (isPro ? "active" : "inactive"));

  const profile: Profile = {
    ...(rawUser || {}),
    id,
    email: rawUser?.email || "user@motocare.app",
    full_name: rawUser?.full_name || null,
    phone: rawUser?.phone || null,
    is_verified: rawUser?.is_verified ?? false,
    address: rawUser?.address || null,
    gender: rawUser?.gender || null,
    role: rawUser?.role || "user",
    status: rawUser?.status || "active",
    plan_name: isPro ? rawPlanName : "Free Plan",
    plan_type: isPro ? "pro" : "free",
    plan_start_date: planStartDate,
    plan_expiration_date: planExpirationDate,
    subscription_plan: isPro ? formattedPlan : "Free Plan",
    subscription_status: subStatus,
    is_pro: isPro,
    vehicles: (vehicles || []) as Vehicle[],
    vehicles_count: (vehicles || []).length,
    created_at: rawUser?.created_at || new Date().toISOString(),
  };

  const userVehicles = (vehicles || []) as Vehicle[];
  const isVerified = Boolean(profile.is_verified);

  const currencyCode = profile.subscription_currency || profile.currency_code || "USD";
  let currencySymbol = profile.currency_symbol;
  if (!currencySymbol || currencySymbol === "Bs." || currencyCode === "USD") {
    if (currencyCode === "USD") currencySymbol = "$";
    else if (currencyCode === "BDT") currencySymbol = "৳";
    else if (currencyCode === "EUR") currencySymbol = "€";
    else if (currencyCode === "GBP") currencySymbol = "£";
    else if (currencyCode === "INR") currencySymbol = "₹";
    else if (!currencySymbol) currencySymbol = "$";
  }

  const priceDisplay =
    profile.subscription_amount != null
      ? `${currencySymbol}${profile.subscription_amount} ${currencyCode}`
      : null;

  return (
    <div className="space-y-6 page-enter pb-10">
      {/* Top Bar Navigation */}
      <div className="flex items-center gap-4">
        <Link
          href="/users"
          className="h-10 w-10 rounded-2xl border border-border bg-card hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="page-title">
            {profile.full_name || profile.email}
          </h1>
          <p className="text-xs text-muted-foreground tabular-nums mt-0.5">User ID: {profile.id}</p>
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 text-foreground">
        {/* Header Overview */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-xl ring-2 ring-brand/25 shrink-0 bg-primary">
              {(profile.full_name || profile.email || "U").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading text-[2rem] leading-tight font-semibold text-foreground">
                  {profile.full_name || "Unnamed User"}
                </h2>
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-good-soft text-good border border-good/25 whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border whitespace-nowrap">
                    <XCircle className="w-3.5 h-3.5" /> Unverified
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{profile.email}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <StatusBadge status={profile.role} />
                <StatusBadge status={profile.status || "active"} />
                {isPro ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-brand-soft text-brand border border-brand/25 whitespace-nowrap">
                    <Crown className="w-3.5 h-3.5 fill-brand-solid text-brand" /> {profile.plan_name}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-muted text-foreground/80 border border-border whitespace-nowrap">
                    <UserIcon className="w-3.5 h-3.5 text-muted-foreground" /> Free User
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-note-soft text-note border border-note/25 whitespace-nowrap">
                  🚗 {userVehicles.length} Registered Vehicle{userVehicles.length === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info Attributes Grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
            <UserIcon className="w-3.5 h-3.5 text-brand" /> Personal &amp; Account Details
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-muted p-4 rounded-2xl border border-border">
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Phone Number</span>
              <p className="font-bold text-foreground mt-0.5 tabular-nums">
                {profile.phone || "Not provided"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Gender</span>
              <p className="font-bold text-foreground mt-0.5 capitalize">
                {profile.gender || "Not specified"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Address / City</span>
              <p className="font-bold text-foreground mt-0.5 truncate" title={profile.address || ""}>
                {profile.address || "Not provided"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Verification Status</span>
              <p className={`font-bold mt-0.5 ${isVerified ? "text-good" : "text-muted-foreground"}`}>
                {isVerified ? "✓ Verified Member" : "Unverified Account"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Registered On</span>
              <p className="font-bold text-foreground mt-0.5">
                {formatDate(profile.created_at)}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Last Profile Update</span>
              <p className="font-bold text-foreground mt-0.5">
                {profile.updated_at ? formatDate(profile.updated_at) : "N/A"}
              </p>
            </div>
            <div className="col-span-2">
              <span className="text-muted-foreground text-[11px] block font-medium">User Database UUID</span>
              <p className="tabular-nums text-muted-foreground text-[12px] truncate mt-0.5" title={profile.id}>
                {profile.id}
              </p>
            </div>
          </div>
        </div>

        {/* Plan & Subscription Card */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-brand" /> Plan &amp; Subscription Information
          </h3>
          <div className="rounded-2xl border border-brand/25 p-4 sm:p-5 space-y-4 bg-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-brand-soft border border-brand/25 flex items-center justify-center text-brand">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                    <span>{profile.plan_name}</span>
                    <span className={`text-[11px] tabular-nums px-2 py-0.5 rounded-md font-bold ${
                      isExpired ? "bg-bad-soft text-bad border border-bad/25" : "bg-muted text-foreground/80"
                    }`}>
                      {profile.plan_type}
                    </span>
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Status: <strong className={`capitalize ${subStatus === "active" ? "text-good" : subStatus === "expired" ? "text-bad" : "text-foreground"}`}>{profile.subscription_status || "inactive"}</strong>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold capitalize border ${
                    subStatus === "active"
                      ? "bg-good-soft text-good border-good/25"
                      : subStatus === "expired"
                      ? "bg-bad-soft text-bad border-bad/25"
                      : "bg-muted text-foreground/80 border-border"
                  }`}
                >
                  ● {subStatus}
                </span>
                {priceDisplay && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-soft text-brand border border-brand/25 tabular-nums whitespace-nowrap">
                    {priceDisplay}
                  </span>
                )}
              </div>
            </div>

            {/* Plan Dates & Pricing Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-muted p-3 rounded-xl border border-border">
                <span className="text-muted-foreground text-[11px] block font-medium">Purchase / Start Date</span>
                <span className="font-bold text-foreground mt-0.5 block">
                  {profile.plan_start_date ? formatDate(profile.plan_start_date) : (hasPaidPlan ? formatDate(profile.created_at) : "N/A")}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-xl border border-border">
                <span className="text-muted-foreground text-[11px] block font-medium">Expiration Date</span>
                <span className={`font-bold mt-0.5 block ${isExpired ? "text-bad" : "text-brand"}`}>
                  {profile.plan_expiration_date
                    ? `${formatDate(profile.plan_expiration_date)}${isExpired ? " (Expired)" : ""}`
                    : (hasPaidPlan ? "Lifetime / Ongoing" : "No Expiration (Free)")}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-xl border border-border">
                <span className="text-muted-foreground text-[11px] block font-medium">Subscription Amount</span>
                <span className="tabular-nums font-bold text-good mt-0.5 block">
                  {priceDisplay || (isPro ? "Custom / Included" : "Free ($0.00)")}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-xl border border-border">
                <span className="text-muted-foreground text-[11px] block font-medium">Country / Currency</span>
                <span className="font-bold text-foreground mt-0.5 block">
                  {profile.subscription_country || "Global"} ({currencyCode})
                </span>
              </div>
              {profile.product_id && (
                <div className="bg-muted p-3 rounded-xl border border-border col-span-2">
                  <span className="text-muted-foreground text-[11px] block font-medium">Product ID</span>
                  <span className="tabular-nums font-bold text-foreground/80 mt-0.5 block truncate" title={profile.product_id}>
                    {profile.product_id}
                  </span>
                </div>
              )}
              {profile.purchase_token && (
                <div className="bg-muted p-3 rounded-xl border border-border col-span-2">
                  <span className="text-muted-foreground text-[11px] block font-medium">Purchase Token</span>
                  <span className="tabular-nums text-muted-foreground text-[12px] mt-0.5 block truncate" title={profile.purchase_token}>
                    {profile.purchase_token.slice(0, 16)}...
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* All Registered Vehicles from Schema */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Car className="h-4.5 w-4.5 text-brand" />
              <span>Registered Vehicles &amp; Specifications ({userVehicles.length})</span>
            </h3>
          </div>

          {userVehicles.length > 0 ? (
            <div className="space-y-4">
              {userVehicles.map((v: Vehicle, idx: number) => {
                const isBike =
                  (v.vehicle_type || "").toLowerCase().includes("bike") ||
                  (v.vehicle_type || "").toLowerCase().includes("motorcycle");
                const model =
                  v.vehicle_model || (v as any).model || (v as any).name || (v as any).brand || `Vehicle #${idx + 1}`;
                const type = v.vehicle_type || (isBike ? "Bike" : "Car");
                const vehicleNumber = v.vehicle_number || (v as any).license_plate || "Not added";
                const odometerVal = v.odometer != null ? v.odometer : 0;
                const odometerUnit = v.odometer_unit || "km";
                const tankCapacity =
                  v.fuel_tank_capacity != null ? `${v.fuel_tank_capacity} L` : "Not specified";
                const avgDistance =
                  v.avg_daily_distance != null ? `${v.avg_daily_distance} km/day` : "Not specified";
                const avgRunningTime =
                  v.avg_daily_running_time != null
                    ? `${v.avg_daily_running_time} hrs/day`
                    : "Not specified";

                return (
                  <div
                    key={v.id || idx}
                    className="rounded-3xl p-5 bg-card border border-border hover:border-brand-solid transition-all space-y-4"
                  >
                    {/* Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-2xl border border-brand/25 flex items-center justify-center text-brand shrink-0">
                          {isBike ? <Bike className="h-5 w-5" /> : <Car className="h-5 w-5" />}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                            <span>{model}</span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-brand-soft text-brand font-bold border border-brand/25 whitespace-nowrap">
                              #{idx + 1}
                            </span>
                          </h4>
                          <p className="text-xs text-muted-foreground capitalize">
                            Vehicle Type: <strong className="text-foreground">{type}</strong> • Model / Name:{" "}
                            <strong className="text-brand">{model}</strong>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs tabular-nums font-bold bg-muted text-brand border border-border whitespace-nowrap">
                          {vehicleNumber}
                        </span>
                      </div>
                    </div>

                    {/* Attributes Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">vehicle_type</span>
                        <span className="font-bold text-foreground capitalize flex items-center gap-1.5 mt-0.5">
                          {isBike ? (
                            <Bike className="h-3.5 w-3.5 text-brand" />
                          ) : (
                            <Car className="h-3.5 w-3.5 text-note" />
                          )}
                          {type}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">vehicle_model (Name)</span>
                        <span className="font-bold text-foreground mt-0.5 block truncate" title={model}>
                          {model}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          vehicle_number (Plate)
                        </span>
                        <span className="tabular-nums font-bold text-brand mt-0.5 block">
                          {vehicleNumber}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          odometer (Reading)
                        </span>
                        <span className="tabular-nums font-bold text-brand flex items-center gap-1.5 mt-0.5">
                          <Gauge className="h-3.5 w-3.5" />
                          {odometerVal.toLocaleString()} {odometerUnit}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          fuel_tank_capacity
                        </span>
                        <span className="font-bold text-good flex items-center gap-1.5 mt-0.5">
                          <Fuel className="h-3.5 w-3.5" />
                          {tankCapacity}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          avg_daily_distance
                        </span>
                        <span className="tabular-nums font-bold text-note flex items-center gap-1.5 mt-0.5">
                          <Navigation className="h-3.5 w-3.5" />
                          {avgDistance}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          avg_daily_running_time
                        </span>
                        <span className="tabular-nums font-bold text-note flex items-center gap-1.5 mt-0.5">
                          <Clock className="h-3.5 w-3.5" />
                          {avgRunningTime}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          created_at (Registered)
                        </span>
                        <span className="font-medium text-foreground/80 mt-0.5 block">
                          {formatDate(v.created_at)}
                        </span>
                      </div>

                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          Vehicle ID (UUID)
                        </span>
                        <span
                          className="tabular-nums text-muted-foreground text-[12px] truncate block mt-0.5"
                          title={v.id}
                        >
                          {v.id ? `${v.id.slice(0, 8)}...${v.id.slice(-4)}` : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center rounded-2xl bg-muted border border-border text-xs text-muted-foreground">
              <Car className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
              <p className="font-semibold text-foreground/80">No Vehicles Registered</p>
              <p className="text-[12px] text-muted-foreground mt-0.5">
                This user has not added any vehicles to their MotoCare garage yet.
              </p>
            </div>
          )}
        </div>

        {/* Maintenance History */}
        {serviceRecords && serviceRecords.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Wrench className="h-4.5 w-4.5 text-good" />
              <span>Service &amp; Maintenance History ({serviceRecords.length})</span>
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-border bg-muted">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted text-[11px] font-bold text-muted-foreground border-b border-border">
                  <tr>
                    <th className="py-3 px-4">Service Type</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Odometer</th>
                    <th className="py-3 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {serviceRecords.map((s: ServiceRecord) => (
                    <tr key={s.id} className="hover:bg-muted">
                      <td className="py-3 px-4 font-semibold text-foreground">
                        {s.service_type || "General Service"}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{formatDate(s.service_date)}</td>
                      <td className="py-3 px-4 tabular-nums text-brand">
                        {s.odometer != null ? `${s.odometer.toLocaleString()} km` : "N/A"}
                      </td>
                      <td className="py-3 px-4 text-foreground/80">{s.notes || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Fuel Logs */}
        {fuelLogs && fuelLogs.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Flame className="h-4.5 w-4.5 text-brand" />
              <span>Fuel History Logs ({fuelLogs.length})</span>
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-border bg-muted">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted text-[11px] font-bold text-muted-foreground border-b border-border">
                  <tr>
                    <th className="py-3 px-4">Fuel Type</th>
                    <th className="py-3 px-4">Liters</th>
                    <th className="py-3 px-4">Price / Unit</th>
                    <th className="py-3 px-4">Odometer</th>
                    <th className="py-3 px-4">Logged Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {fuelLogs.map((f: FuelLog) => (
                    <tr key={f.id} className="hover:bg-muted">
                      <td className="py-3 px-4 font-semibold text-foreground">
                        {f.fuel_type || "Octane / Petrol"}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-good">
                        {f.liters ? `${f.liters} L` : "N/A"}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-brand">
                        {f.price_per_unit ? `৳${f.price_per_unit}` : "N/A"}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-note">
                        {f.odometer ? `${f.odometer.toLocaleString()} km` : "N/A"}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{formatDate(f.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
