import React from "react";

export default function DashboardLoading() {
  return (
    <div className="space-y-6 motion-safe:animate-pulse" role="status">
      <span className="sr-only">Loading</span>
      {/* Top Header / Action Skeleton */}
      <div className="flex flex-col justify-between gap-4 pb-2 sm:flex-row sm:items-center">
        <div className="space-y-2.5">
          <div className="h-10 w-72 rounded-lg bg-card" />
          <div className="h-4 w-80 rounded-md bg-card" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-28 rounded-lg bg-card" />
          <div className="h-10 w-36 rounded-lg bg-card" />
        </div>
      </div>

      {/* Metric Cards Skeleton Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-card p-5">
            <div className="space-y-2.5">
              <div className="h-3.5 w-24 rounded-md bg-muted" />
              <div className="h-8 w-20 rounded-md bg-secondary" />
            </div>
            <div className="h-10 w-10 rounded-lg bg-brand-soft" />
          </div>
        ))}
      </div>

      {/* Search & Filter Bar Skeleton */}
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="h-10 w-full rounded-lg bg-card sm:w-80" />
        <div className="h-5 w-40 rounded-md bg-card" />
      </div>

      {/* Table Skeleton */}
      <div className="rounded-lg bg-card p-6">
        <div className="mb-4 h-5 w-full rounded-md bg-muted" />
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-0">
            <div className="flex w-1/3 items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-lg bg-muted" />
              <div className="w-full space-y-2">
                <div className="h-4 w-3/4 rounded-md bg-muted" />
                <div className="h-3 w-1/2 rounded-md bg-muted" />
              </div>
            </div>
            <div className="h-6 w-24 rounded-md bg-muted" />
            <div className="hidden h-4 w-32 rounded-md bg-muted md:block" />
            <div className="h-8 w-24 rounded-lg bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
