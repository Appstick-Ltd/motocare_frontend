"use client";

import React from "react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ADMIN_AUTH_PATH } from "@/lib/auth/constants";
import { Sun, Moon, Bell, Search, LogOut, Shield } from "lucide-react";

interface HeaderProps {
  userEmail?: string;
  userName?: string;
  userRole?: string;
}

export function Header({
  userEmail = "admin@motocare.com",
  userName = "Super Admin",
  userRole = "SUPER_ADMIN",
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push(ADMIN_AUTH_PATH);
  };

  const iconButton = "h-10 w-10 text-foreground/80 hover:bg-card hover:text-foreground";

  return (
    <header className="z-20 flex h-18 shrink-0 items-center justify-between gap-4 pl-18 pr-5 sm:pr-7 md:pr-8 lg:pl-8">
      {/* Search Input Bar */}
      <div className="relative flex w-full max-w-md items-center">
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search users, vehicles, fleet telemetry, billing..."
          className="h-11 w-full rounded-lg bg-card pl-10 pr-14 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
        />
        <kbd className="absolute right-3 hidden h-6 items-center rounded-sm bg-muted px-1.5 font-sans text-[12px] font-semibold text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5">
        {/* System Status Pill */}
        <div className="mr-2 hidden items-center gap-2 whitespace-nowrap text-sm font-medium text-good xl:flex">
          <span className="h-2 w-2 rounded-full bg-good-solid" />
          <span>PostgreSQL Live</span>
        </div>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={iconButton}
          aria-label="Toggle Theme"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100" />
        </Button>

        {/* Notification Bell */}
        <Button variant="ghost" size="icon" className={`relative ${iconButton}`}>
          <Bell className="h-4 w-4" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand-solid" />
        </Button>

        {/* Admin Profile & Logout */}
        <div className="ml-2 flex cursor-pointer items-center gap-3 rounded-lg p-1 pr-3 transition-colors hover:bg-card">
          <div
            className="font-heading flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground"
            suppressHydrationWarning
          >
            {userName ? userName.slice(0, 2).toUpperCase() : "SA"}
          </div>
          <div className="hidden text-left text-sm lg:block">
            <p className="whitespace-nowrap font-semibold leading-tight">{userName}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] text-muted-foreground">
              <Shield className="h-3 w-3" /> {userRole}
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="h-10 w-10 text-foreground/80 hover:bg-bad-soft hover:text-bad"
          title="Sign Out"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
