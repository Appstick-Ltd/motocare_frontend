"use client";

import React, { useState, useEffect } from "react";
import { Profile, Vehicle } from "@/types/database.types";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDate, formatDateTime } from "@/lib/utils";
import { updateUserStatusAction } from "@/app/(dashboard)/users/actions";
import { toast } from "sonner";
import {
  X,
  Crown,
  User as UserIcon,
  Car,
  Bike,
  Gauge,
  Fuel,
  Navigation,
  Clock,
  CheckCircle2,
  XCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CreditCard,
  Tag,
  DollarSign,
  Globe,
  Key,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Layers,
} from "lucide-react";

interface UserDetailsModalProps {
  user: Profile | null;
  onClose: () => void;
  onStatusUpdated?: (userId: string, newStatus: string) => void;
}

export function UserDetailsModal({ user, onClose, onStatusUpdated }: UserDetailsModalProps) {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<string>(user?.status || "active");

  useEffect(() => {
    if (user?.status) {
      setCurrentStatus(user.status);
    } else {
      setCurrentStatus("active");
    }
  }, [user]);

  const handleStatusChange = async (newStatus: "active" | "deactivated") => {
    if (!user) return;
    try {
      setIsUpdatingStatus(true);
      await updateUserStatusAction(user.id, newStatus);
      setCurrentStatus(newStatus);
      toast.success(
        newStatus === "active"
          ? "User account successfully activated!"
          : "User account successfully deactivated!"
      );
      onStatusUpdated?.(user.id, newStatus);
    } catch (err: any) {
      toast.error(err.message || "Failed to update account status");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (!user) return null;

  const expireDate = user.plan_expiration_date || user.subscription_expires_at;
  const isDateExpired = Boolean(expireDate && new Date(expireDate).getTime() < Date.now());
  const isStatusExpired = user.subscription_status === "expired";
  const isExpired = isDateExpired || isStatusExpired;

  const hasPaidPlan = Boolean(
    (user.plan_type && user.plan_type.toLowerCase() !== "free") ||
    (user.subscription_plan &&
      user.subscription_plan.toLowerCase() !== "free user" &&
      user.subscription_plan.toLowerCase() !== "free plan" &&
      user.subscription_plan.toLowerCase() !== "free")
  );

  const isPro = !isExpired && Boolean(user.is_pro || hasPaidPlan);
  const subStatus = isExpired
    ? "expired"
    : (user.subscription_status || (isPro ? "active" : "inactive"));

  const planName = isPro ? (user.plan_name || user.subscription_plan || "Pro Plan") : "Free Plan";
  const planType = isPro ? (user.plan_type || "pro") : "free";

  const currencyCode = user.subscription_currency || user.currency_code || "USD";
  let currencySymbol = user.currency_symbol;
  if (!currencySymbol || currencySymbol === "Bs." || currencyCode === "USD") {
    if (currencyCode === "USD") currencySymbol = "$";
    else if (currencyCode === "BDT") currencySymbol = "৳";
    else if (currencyCode === "EUR") currencySymbol = "€";
    else if (currencyCode === "GBP") currencySymbol = "£";
    else if (currencyCode === "INR") currencySymbol = "₹";
    else if (!currencySymbol) currencySymbol = "$";
  }

  const priceDisplay =
    user.subscription_amount != null
      ? `${currencySymbol}${user.subscription_amount} ${currencyCode}`
      : null;

  const isVerified = Boolean(user.is_verified);
  const vehicles = user.vehicles || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1938]/60 backdrop-blur-[2px] p-4 overlay-enter">
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8 dialog-enter shadow-2xl space-y-6 text-foreground relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-colors border border-border"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* 1. Header: User Profile Overview */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6 pr-10">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-xl ring-2 ring-brand/25 shrink-0 bg-primary">
              {(user.full_name || user.email || "U").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-foreground">
                  {user.full_name || "Unnamed User"}
                </h3>
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-good-soft text-good border border-good/25 whitespace-nowrap">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-muted text-muted-foreground border border-border whitespace-nowrap">
                    <XCircle className="w-3 h-3" /> Unverified
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{user.email}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <StatusBadge status={user.role || "user"} />
                <StatusBadge status={currentStatus} />
                {isPro ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-bold bg-brand-soft text-brand border border-brand/25 whitespace-nowrap">
                    <Crown className="w-3 h-3 text-brand fill-brand-solid" /> {planName}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-muted text-foreground/80 border border-border whitespace-nowrap">
                    <UserIcon className="w-3 h-3 text-muted-foreground" /> Free User
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full text-[12px] font-bold bg-note-soft text-note border border-note/25 whitespace-nowrap">
                  🚗 {vehicles.length} Registered Vehicle{vehicles.length === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Personal & Account Information Grid */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
            <UserIcon className="w-3.5 h-3.5 text-brand" /> Personal &amp; Account Details
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-muted p-4 rounded-2xl border border-border">
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Account Status</span>
              <p className={`font-bold mt-0.5 capitalize flex items-center gap-1.5 ${
                currentStatus.toLowerCase() === "active" ? "text-good" : "text-bad"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  currentStatus.toLowerCase() === "active" ? "bg-good-solid" : "bg-bad-solid"
                }`} />
                {currentStatus}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Verification Status</span>
              <p className={`font-bold mt-0.5 ${isVerified ? "text-good" : "text-muted-foreground"}`}>
                {isVerified ? "✓ Verified Account" : "Unverified Account"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Phone Number</span>
              <p className="font-bold text-foreground mt-0.5 tabular-nums">
                {user.phone || "Not provided"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Gender</span>
              <p className="font-bold text-foreground mt-0.5 capitalize">
                {user.gender || "Not specified"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Address / City</span>
              <p className="font-bold text-foreground mt-0.5 truncate" title={user.address || ""}>
                {user.address || "Not provided"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Registered Date</span>
              <p className="font-bold text-foreground mt-0.5">
                {formatDate(user.created_at)}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Last Profile Update</span>
              <p className="font-bold text-foreground mt-0.5">
                {user.updated_at ? formatDate(user.updated_at) : "N/A"}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Last Active Country</span>
              <p className="font-bold text-foreground mt-0.5 flex items-center gap-1.5">
                <Globe className="w-3 h-3 text-note shrink-0" />
                <span>{user.last_active_country || "Not recorded"}</span>
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">Last Active Date/Time</span>
              <p className="font-bold text-good mt-0.5 tabular-nums text-[12px] flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-good shrink-0" />
                <span>{user.last_active_at ? formatDateTime(user.last_active_at) : "N/A"}</span>
              </p>
            </div>
            <div>
              <span className="text-muted-foreground text-[11px] block font-medium">User UUID</span>
              <p className="tabular-nums text-muted-foreground text-[12px] truncate mt-0.5" title={user.id}>
                {user.id}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Subscription & Plan Full Details Card */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-brand" /> Plan &amp; Subscription Information
          </h4>
          <div className="rounded-2xl border border-brand/25 p-4 sm:p-5 space-y-4 bg-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-brand-soft border border-brand/25 flex items-center justify-center text-brand">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-base font-bold text-foreground flex items-center gap-2">
                    <span>{planName}</span>
                    <span className={`text-[11px] tabular-nums px-2 py-0.5 rounded-md font-bold ${
                      isExpired ? "bg-bad-soft text-bad border border-bad/25" : "bg-muted text-foreground/80"
                    }`}>
                      {planType}
                    </span>
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    Status: <strong className={`capitalize ${subStatus === "active" ? "text-good" : subStatus === "expired" ? "text-bad" : "text-foreground"}`}>{subStatus}</strong>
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
                  {user.plan_start_date ? formatDate(user.plan_start_date) : (hasPaidPlan ? formatDate(user.created_at) : "N/A")}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-xl border border-border">
                <span className="text-muted-foreground text-[11px] block font-medium">Expiration Date</span>
                <span className={`font-bold mt-0.5 block ${isExpired ? "text-bad" : "text-brand"}`}>
                  {expireDate
                    ? `${formatDate(expireDate)}${isExpired ? " (Expired)" : ""}`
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
                  {user.subscription_country || "Global"} ({currencyCode})
                </span>
              </div>
              {user.product_id && (
                <div className="bg-muted p-3 rounded-xl border border-border col-span-2">
                  <span className="text-muted-foreground text-[11px] block font-medium">Product ID</span>
                  <span className="tabular-nums font-bold text-foreground/80 mt-0.5 block truncate" title={user.product_id}>
                    {user.product_id}
                  </span>
                </div>
              )}
              {user.purchase_token && (
                <div className="bg-muted p-3 rounded-xl border border-border col-span-2">
                  <span className="text-muted-foreground text-[11px] block font-medium">Purchase Token</span>
                  <span className="tabular-nums text-muted-foreground text-[12px] mt-0.5 block truncate" title={user.purchase_token}>
                    {user.purchase_token.slice(0, 16)}...
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. ── All Registered Vehicles from `public.vehicles` Table ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Car className="h-4.5 w-4.5 text-brand" />
              <span>Registered Vehicles &amp; Full Specifications ({vehicles.length})</span>
            </h4>
          </div>

          {vehicles && vehicles.length > 0 ? (
            <div className="space-y-4">
              {vehicles.map((v: Vehicle, idx: number) => {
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
                    {/* Vehicle Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-2xl border border-brand/25 flex items-center justify-center text-brand shrink-0">
                          {isBike ? <Bike className="h-5 w-5" /> : <Car className="h-5 w-5" />}
                        </div>
                        <div>
                          <h5 className="text-base font-bold text-foreground flex items-center gap-2">
                            <span>{model}</span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-brand-soft text-brand font-bold border border-brand/25 whitespace-nowrap">
                              #{idx + 1}
                            </span>
                          </h5>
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

                    {/* Complete vehicles Table Attributes Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      {/* 1. vehicle_type */}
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

                      {/* 2. vehicle_model / name */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">vehicle_model (Name)</span>
                        <span className="font-bold text-foreground mt-0.5 block truncate" title={model}>
                          {model}
                        </span>
                      </div>

                      {/* 3. vehicle_number */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          vehicle_number (Plate)
                        </span>
                        <span className="tabular-nums font-bold text-brand mt-0.5 block">
                          {vehicleNumber}
                        </span>
                      </div>

                      {/* 4. odometer & odometer_unit */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          odometer (Reading)
                        </span>
                        <span className="tabular-nums font-bold text-brand flex items-center gap-1.5 mt-0.5">
                          <Gauge className="h-3.5 w-3.5" />
                          {odometerVal.toLocaleString()} {odometerUnit}
                        </span>
                      </div>

                      {/* 5. fuel_tank_capacity */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          fuel_tank_capacity
                        </span>
                        <span className="font-bold text-good flex items-center gap-1.5 mt-0.5">
                          <Fuel className="h-3.5 w-3.5" />
                          {tankCapacity}
                        </span>
                      </div>

                      {/* 6. avg_daily_distance */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          avg_daily_distance
                        </span>
                        <span className="tabular-nums font-bold text-note flex items-center gap-1.5 mt-0.5">
                          <Navigation className="h-3.5 w-3.5" />
                          {avgDistance}
                        </span>
                      </div>

                      {/* 7. avg_daily_running_time */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          avg_daily_running_time
                        </span>
                        <span className="tabular-nums font-bold text-note flex items-center gap-1.5 mt-0.5">
                          <Clock className="h-3.5 w-3.5" />
                          {avgRunningTime}
                        </span>
                      </div>

                      {/* 8. created_at */}
                      <div className="bg-muted p-3 rounded-2xl border border-border">
                        <span className="text-muted-foreground text-[12px] block font-medium">
                          created_at (Registered)
                        </span>
                        <span className="font-medium text-foreground/80 mt-0.5 block">
                          {formatDate(v.created_at)}
                        </span>
                      </div>

                      {/* 9. id */}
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

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            {currentStatus.toLowerCase() === "active" ? (
              <button
                type="button"
                disabled={isUpdatingStatus}
                onClick={() => handleStatusChange("deactivated")}
                className="px-4 py-2 rounded-xl bg-bad-soft hover:border-bad-solid text-bad border border-bad/25 text-xs font-bold transition-all disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isUpdatingStatus ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                Deactivate Account
              </button>
            ) : (
              <button
                type="button"
                disabled={isUpdatingStatus}
                onClick={() => handleStatusChange("active")}
                className="px-4 py-2 rounded-xl bg-good-soft hover:border-good-solid text-good border border-good/25 text-xs font-bold transition-all disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isUpdatingStatus ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                Activate Account
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-primary-foreground font-bold text-xs transition-colors cursor-pointer bg-primary hover:bg-primary/90"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
