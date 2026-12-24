"use client";

import React, { useState } from "react";
import Link from "next/link";
import { type ColumnDef } from "@tanstack/react-table";
import { Vehicle } from "@/types/database.types";
import { DataTable } from "@/components/common/DataTable";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDate } from "@/lib/utils";
import {
  Car,
  Bike,
  User,
  Gauge,
  Fuel,
  Navigation,
  Calendar,
  Phone,
  Info,
  X,
  Layers,
  ArrowRight,
} from "lucide-react";

interface VehicleTableClientProps {
  initialVehicles: Vehicle[];
}

export function VehicleTableClient({ initialVehicles }: VehicleTableClientProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const displayVehicles = initialVehicles;

  const totalVehicles = displayVehicles.length;
  const bikesCount = displayVehicles.filter((v) =>
    (v.vehicle_type || "").toLowerCase().includes("bike") ||
    (v.vehicle_type || "").toLowerCase().includes("motorcycle")
  ).length;
  const carsCount = totalVehicles - bikesCount;
  const totalKmTracked = displayVehicles.reduce((acc, v) => acc + (v.odometer || 0), 0);

  const columns: ColumnDef<Vehicle, unknown>[] = [
    {
      accessorKey: "vehicle_model",
      header: "Vehicle & Specs",
      cell: ({ row }) => {
        const v = row.original;
        const modelName = v.vehicle_model || (v as any).model || (v as any).name || "MotoCare Vehicle";
        const isBike =
          (v.vehicle_type || "").toLowerCase().includes("bike") ||
          (v.vehicle_type || "").toLowerCase().includes("motorcycle");

        return (
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl text-brand font-bold flex items-center justify-center border border-brand/25 shrink-0">
              {isBike ? <Bike className="h-5 w-5" /> : <Car className="h-5 w-5" />}
            </div>
            <div>
              <p className="font-bold text-xs text-foreground tracking-tight flex items-center gap-1.5">
                <span>{modelName}</span>
                <span className="px-2 py-0.2 text-[11px] rounded-full bg-muted border border-border text-foreground/80 capitalize font-medium whitespace-nowrap">
                  {v.vehicle_type || (isBike ? "Bike" : "Car")}
                </span>
              </p>
              <div className="flex items-center gap-3 text-[12px] text-muted-foreground mt-1">
                {v.odometer != null && (
                  <span className="flex items-center gap-1 tabular-nums text-brand font-semibold">
                    <Gauge className="h-3 w-3 text-brand shrink-0" />
                    {v.odometer.toLocaleString()} {v.odometer_unit || "km"}
                  </span>
                )}
                {v.fuel_tank_capacity != null && (
                  <span className="flex items-center gap-1 text-good tabular-nums">
                    <Fuel className="h-3 w-3 shrink-0" />
                    {v.fuel_tank_capacity} L
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "vehicle_number",
      header: "License Plate / Reg",
      cell: ({ row }) => {
        const v = row.original;
        const plate = v.vehicle_number || (v as any).license_plate;
        return (
          <div className="text-xs">
            {plate ? (
              <span className="px-2.5 py-1 rounded-lg bg-muted border border-border tabular-nums font-bold text-foreground text-xs inline-block">
                {plate}
              </span>
            ) : (
              <span className="text-muted-foreground italic text-[12px]">Unregistered Plate</span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "owner",
      header: "Registered Owner",
      cell: ({ row }) => {
        const owner = row.original.owner;
        const v = row.original;

        if (!owner) {
          return (
            <span className="text-xs text-muted-foreground tabular-nums">
              User ID: {v.user_id ? `${v.user_id.slice(0, 8)}...` : "N/A"}
            </span>
          );
        }

        return (
          <div className="text-xs">
            <p className="font-bold text-foreground">{owner.full_name || "Unnamed Owner"}</p>
            <p className="text-[12px] text-muted-foreground">{owner.email}</p>
            {owner.phone && (
              <p className="text-[11px] text-muted-foreground tabular-nums flex items-center gap-1 mt-0.5">
                <Phone className="h-2.5 w-2.5 text-brand" /> {owner.phone}
              </p>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "avg_daily_distance",
      header: "Daily Usage",
      cell: ({ row }) => {
        const v = row.original;
        return (
          <div className="text-xs space-y-0.5">
            {v.avg_daily_distance != null ? (
              <span className="tabular-nums text-note font-semibold flex items-center gap-1">
                <Navigation className="h-3 w-3 text-note" /> {v.avg_daily_distance} km/day
              </span>
            ) : (
              <span className="text-muted-foreground text-[12px]">Not tracked</span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "created_at",
      header: "Registered Date",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3 text-muted-foreground shrink-0" />
          <span>{formatDate(row.original.created_at)}</span>
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const v = row.original;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedVehicle(v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-soft hover:border-brand-solid border border-brand/25 text-xs font-bold text-brand hover:text-brand transition-colors"
            >
              <Info className="h-3.5 w-3.5" /> Details
            </button>
            {v.user_id && (
              <Link href={`/users/${v.user_id}`}>
                <button className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-muted hover:bg-accent border border-border text-xs font-semibold text-foreground/80 hover:text-foreground transition-colors">
                  <User className="h-3.5 w-3.5 text-note" /> Owner
                </button>
              </Link>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Vehicle Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl p-5 bg-card border border-border flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-muted-foreground">
              Total Fleet
            </span>
            <p className="font-heading text-[2rem] leading-tight font-semibold text-foreground mt-1">{totalVehicles}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-brand-soft border border-brand/25 flex items-center justify-center text-brand">
            <Layers className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl p-5 bg-card border border-border flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-muted-foreground">
              Registered Motorbikes
            </span>
            <p className="font-heading text-[2rem] leading-tight font-semibold text-foreground mt-1">{bikesCount}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-brand-soft border border-brand/25 flex items-center justify-center text-brand">
            <Bike className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl p-5 bg-card border border-border flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-muted-foreground">
              Registered Cars
            </span>
            <p className="font-heading text-[2rem] leading-tight font-semibold text-foreground mt-1">{carsCount}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-note-soft border border-note/25 flex items-center justify-center text-note">
            <Car className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl p-5 bg-card border border-border flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-muted-foreground">
              Total Odometer Logged
            </span>
            <p className="font-heading text-[2rem] leading-tight font-semibold text-foreground mt-1">
              {totalKmTracked.toLocaleString()} km
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-good-soft border border-good/25 flex items-center justify-center text-good">
            <Gauge className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Main Vehicles Table */}
      <DataTable
        columns={columns}
        data={displayVehicles}
        searchPlaceholder="Search vehicles by model, plate, owner name, email..."
        emptyMessage="No vehicle records found in public.vehicles."
      />

      {/* Comprehensive Vehicle Details Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1938]/60 backdrop-blur-[2px] p-4 overlay-enter">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 sm:p-8 dialog-enter shadow-2xl space-y-6 text-foreground relative">
            <button
              onClick={() => setSelectedVehicle(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-border pb-5">
              <div className="h-12 w-12 rounded-2xl flex items-center justify-center text-primary-foreground font-bold bg-primary">
                {(selectedVehicle.vehicle_type || "").toLowerCase().includes("bike") ? (
                  <Bike className="h-6 w-6" />
                ) : (
                  <Car className="h-6 w-6" />
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedVehicle.vehicle_model || selectedVehicle.brand || "Vehicle Details"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Type: {selectedVehicle.vehicle_type || "Motorbike"} • Reg: {selectedVehicle.vehicle_number || "N/A"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-muted p-3 rounded-2xl border border-border">
                <span className="text-muted-foreground text-[11px] block">Odometer Reading</span>
                <span className="tabular-nums font-bold text-brand text-sm">
                  {selectedVehicle.odometer?.toLocaleString() || 0} {selectedVehicle.odometer_unit || "km"}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-2xl border border-border">
                <span className="text-muted-foreground text-[11px] block">Fuel Tank Capacity</span>
                <span className="font-bold text-good text-sm">
                  {selectedVehicle.fuel_tank_capacity ? `${selectedVehicle.fuel_tank_capacity} L` : "N/A"}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-2xl border border-border">
                <span className="text-muted-foreground text-[11px] block">Avg Daily Distance</span>
                <span className="tabular-nums font-bold text-note">
                  {selectedVehicle.avg_daily_distance ? `${selectedVehicle.avg_daily_distance} km/day` : "N/A"}
                </span>
              </div>
              <div className="bg-muted p-3 rounded-2xl border border-border">
                <span className="text-muted-foreground text-[11px] block">Registration Date</span>
                <span className="font-medium text-foreground">{formatDate(selectedVehicle.created_at)}</span>
              </div>
            </div>

            {/* Owner Details Card */}
            {selectedVehicle.owner && (
              <div className="bg-muted p-4 rounded-2xl border border-border space-y-1.5 text-xs">
                <span className="text-muted-foreground text-[12px]">Owner Information</span>
                <p className="font-bold text-foreground text-sm">{selectedVehicle.owner.full_name || "Unnamed Owner"}</p>
                <p className="text-muted-foreground">{selectedVehicle.owner.email}</p>
                {selectedVehicle.owner.phone && (
                  <p className="text-brand tabular-nums text-[12px]">{selectedVehicle.owner.phone}</p>
                )}
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-border">
              <button
                onClick={() => setSelectedVehicle(null)}
                className="px-6 py-2.5 rounded-xl text-primary-foreground font-bold text-xs transition-colors bg-primary hover:bg-primary/90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
