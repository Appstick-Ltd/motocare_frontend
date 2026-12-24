"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Profile } from "@/types/database.types";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDate, formatDateTime } from "@/lib/utils";
import { UserCheck, ChevronRight, ArrowRight, Globe } from "lucide-react";
import { UserDetailsModal } from "@/components/users/UserDetailsModal";

interface RecentActivityTableProps {
  recentUsers: Profile[];
}

export function RecentActivityTable({ recentUsers }: RecentActivityTableProps) {
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);

  return (
    <>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between bg-muted">
          <div>
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
              <UserCheck className="h-4.5 w-4.5 text-brand" /> Recent User Activity &amp; Onboarding
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 font-normal">
              Real-time user actions, registrations, and account status
            </p>
          </div>
          <Link
            href="/users"
            className="text-xs font-bold text-brand hover:text-brand flex items-center gap-1 transition-colors"
          >
            View All Users <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div>
          {recentUsers && recentUsers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted text-[11px] font-bold text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-6 py-3.5">User</th>
                    <th className="px-6 py-3.5">Activity</th>
                    <th className="px-6 py-3.5">Last Active (Country &amp; Time)</th>
                    <th className="px-6 py-3.5">Registered Date</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentUsers.map((u: Profile) => (
                    <tr key={u.id} className="hover:bg-muted transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8.5 w-8.5 rounded-full flex items-center justify-center text-primary-foreground font-bold text-xs ring-1 ring-brand/25 bg-primary">
                            {(u.full_name || u.email || "U").slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-xs text-foreground">
                              {u.full_name || "Unnamed User"}
                            </p>
                            <p className="text-[12px] text-muted-foreground">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">
                          Account Created &amp; Profile Setup
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {u.last_active_country || u.last_active_at ? (
                          <div className="flex items-center gap-2">
                            <div className="h-7 w-7 rounded-lg bg-note-soft border border-note/25 flex items-center justify-center shrink-0">
                              <Globe className="h-3.5 w-3.5 text-note" />
                            </div>
                            <div>
                              <span className="font-bold text-xs text-foreground block">
                                {u.last_active_country || "Unknown Country"}
                              </span>
                              <span className="text-[11px] text-good tabular-nums block">
                                {u.last_active_at ? formatDateTime(u.last_active_at) : "N/A"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground tabular-nums text-[12px] pl-2">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 tabular-nums text-[12px] text-muted-foreground">
                        {formatDate(u.created_at)}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={u.status || "active"} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedUser(u)}
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand hover:text-brand hover:underline cursor-pointer"
                        >
                          Details <ChevronRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-muted-foreground">
              No user activity recorded yet.
            </div>
          )}
        </div>
      </div>

      {/* Reusable User Details Modal */}
      <UserDetailsModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </>
  );
}
