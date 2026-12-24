"use client";

import React, { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { AuditLog } from "@/types/database.types";
import { DataTable } from "@/components/common/DataTable";
import { formatDateTime } from "@/lib/utils";
import { Shield, Terminal, LogIn, LogOut, UserCheck, Smartphone, Laptop, Clock, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface AuditLogsTableClientProps {
  initialLogs: AuditLog[];
}

export function AuditLogsTableClient({ initialLogs }: AuditLogsTableClientProps) {
  const [activeTab, setActiveTab] = useState<"all" | "login" | "admin">("all");
  const combinedLogs = initialLogs;
  const [selectedDetails, setSelectedDetails] = useState<Record<string, unknown> | null>(null);


  const filteredLogs = combinedLogs.filter((log) => {
    if (activeTab === "login") return log.action.includes("LOGIN") || log.action.includes("LOGOUT");
    if (activeTab === "admin") return !log.action.includes("LOGIN") && !log.action.includes("LOGOUT");
    return true;
  });

  const columns: ColumnDef<AuditLog, unknown>[] = [
    {
      accessorKey: "created_at",
      header: "Login / Activity Time",
      cell: ({ row }) => {
        const date = new Date(row.original.created_at);
        return (
          <div className="space-y-0.5">
            <div className="font-semibold text-xs text-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-note" />
              {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <p className="text-[11px] text-muted-foreground tabular-nums">
              {date.toLocaleDateString()}
            </p>
          </div>
        );
      },
    },
    {
      accessorKey: "admin_email",
      header: "User / Admin",
      cell: ({ row }) => {
        const email = row.original.admin_email;
        const details = row.original.details as Record<string, string> | undefined;
        const userName = details?.user_name || email.split("@")[0];

        return (
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 bg-note-solid">
              {userName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-xs text-foreground leading-none">{userName}</p>
              <p className="text-[12px] text-muted-foreground mt-0.5">{email}</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Activity / Event",
      cell: ({ row }) => {
        const action = row.original.action;
        if (action === "USER_LOGIN") {
          return (
            <Badge variant="outline" className="bg-good-soft text-good border-good/25 gap-1 text-[12px]">
              <LogIn className="h-3 w-3" /> Logged In
            </Badge>
          );
        }
        if (action === "USER_LOGOUT") {
          return (
            <Badge variant="outline" className="bg-muted text-muted-foreground border-border gap-1 text-[12px]">
              <LogOut className="h-3 w-3" /> Logged Out
            </Badge>
          );
        }
        return (
          <Badge variant="outline" className="bg-note-soft text-note border-note/25 gap-1 text-[12px] tabular-nums">
            <Shield className="h-3 w-3" /> {action}
          </Badge>
        );
      },
    },
    {
      accessorKey: "ip_address",
      header: "Device & Network IP",
      cell: ({ row }) => {
        const details = row.original.details as Record<string, string> | undefined;
        const device = details?.device || "Browser Client";
        const ip = row.original.ip_address || details?.ip || "Local IPv4";
        const isMobile = device.toLowerCase().includes("iphone") || device.toLowerCase().includes("android");

        return (
          <div className="space-y-0.5 text-xs">
            <div className="flex items-center gap-1.5 font-medium text-foreground">
              {isMobile ? <Smartphone className="h-3.5 w-3.5 text-note" /> : <Laptop className="h-3.5 w-3.5 text-note" />}
              <span>{device}</span>
            </div>
            <p className="text-[11px] tabular-nums text-muted-foreground">IP: {ip}</p>
          </div>
        );
      },
    },
    {
      id: "details",
      header: "Payload",
      cell: ({ row }) => {
        const details = row.original.details;
        return (
          <button
            onClick={() => setSelectedDetails(details)}
            className="text-[12px] tabular-nums text-note hover:underline flex items-center gap-1"
          >
            <Terminal className="h-3 w-3" /> View Details
          </button>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      {/* Quick Filter Tabs */}
      <div className="flex items-center gap-2 border-b pb-3">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
            activeTab === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-muted/60 text-muted-foreground hover:bg-muted"
          }`}
        >
          <Filter className="h-3.5 w-3.5" /> All Activities ({combinedLogs.length})
        </button>
        <button
          onClick={() => setActiveTab("login")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
            activeTab === "login"
              ? "bg-primary text-primary-foreground"
              : "bg-muted/60 text-muted-foreground hover:bg-muted"
          }`}
        >
          <LogIn className="h-3.5 w-3.5" /> Login Logs Only
        </button>
        <button
          onClick={() => setActiveTab("admin")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
            activeTab === "admin"
              ? "bg-primary text-primary-foreground"
              : "bg-muted/60 text-muted-foreground hover:bg-muted"
          }`}
        >
          <Shield className="h-3.5 w-3.5" /> Admin Actions
        </button>
      </div>

      {/* Main Activity Table */}
      <DataTable columns={columns} data={filteredLogs} searchPlaceholder="Search activities by user email, IP, device..." />

      {/* JSON Payload Modal */}
      {selectedDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1938]/60 backdrop-blur-[2px] p-4 overlay-enter">
          <div className="w-full max-w-lg rounded-xl border bg-card p-6 dialog-enter shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold flex items-center gap-2">
                <Terminal className="h-4 w-4 text-note" /> Activity Details Payload
              </h3>
              <button
                onClick={() => setSelectedDetails(null)}
                className="text-xs text-muted-foreground hover:text-foreground font-semibold"
              >
                Close
              </button>
            </div>
            <pre className="p-4 rounded-lg bg-muted/60 font-mono text-xs overflow-x-auto border text-foreground">
              {JSON.stringify(selectedDetails, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

