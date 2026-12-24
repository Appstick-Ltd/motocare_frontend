"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0 || pathname === "/dashboard") {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
        <Home className="h-4 w-4 text-brand" />
        <span className="font-semibold text-foreground">Dashboard Overview</span>
      </div>
    );
  }

  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-2 capitalize">
      <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
        <Home className="h-4 w-4 text-brand" />
        <span>Dashboard</span>
      </Link>
      {segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        const isLast = index === segments.length - 1;

        return (
          <React.Fragment key={href}>
            <ChevronRight className="h-3.5 w-3.5" />
            {isLast ? (
              <span className="font-semibold text-foreground">{segment.replace("-", " ")}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors">
                {segment.replace("-", " ")}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
