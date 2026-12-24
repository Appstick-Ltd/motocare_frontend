"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Car,
  CreditCard,
  Bell,
  FileText,
  Settings,
  ChevronDown,
  ShieldCheck,
  Menu,
  X,
  Headphones,
} from "lucide-react";

interface NavItem {
  title: string;
  href?: string;
  icon: React.ElementType;
  badge?: string;
  children?: { title: string; href: string }[];
}

const navItems: { group: string; items: NavItem[] }[] = [
  {
    group: "Main",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    group: "User & Fleet Management",
    items: [
      {
        title: "Users / Customers",
        href: "/users",
        icon: Users,
      },
      {
        title: "Vehicles / Fleet",
        href: "/vehicles",
        icon: Car,
      },
    ],
  },
  {
    group: "Billing & Memberships",
    items: [
      {
        title: "Subscriptions & Pricing",
        href: "/subscriptions/plans",
        icon: CreditCard,
        children: [
          { title: "Subscription Pricing", href: "/subscriptions/plans" },
          { title: "Payment History", href: "/payments" },
        ],
      },
    ],
  },
  {
    group: "Communications & Content",
    items: [
      {
        title: "Notifications",
        href: "/notifications",
        icon: Bell,
      },
      {
        title: "Help & Support",
        href: "/support",
        icon: Headphones,
      },
      {
        title: "Content Pages",
        href: "/content/privacy-policy",
        icon: FileText,
        children: [
          { title: "Privacy Policy", href: "/content/privacy-policy" },
          { title: "Terms & Conditions", href: "/content/terms" },
          { title: "About Us", href: "/content/about" },
        ],
      },
    ],
  },
  {
    group: "System & Settings",
    items: [
      {
        title: "App Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  // Only matters on small screens, where the menu slides in over the page.
  const [isShown, setIsShown] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({
    "Users / Customers": false,
    "Vehicles / Products": false,
    "Subscriptions & Pricing": true,
    "Content Pages": false,
  });

  const toggleSubmenu = (title: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const row =
    "relative flex w-full cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsShown(true)}
        aria-label="Open menu"
        className="fixed left-4 top-3.5 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-lg bg-card lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>
      {isShown && (
        <div
          onClick={() => setIsShown(false)}
          className="overlay-enter fixed inset-0 z-40 bg-[#0f1938]/60 lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen w-68 shrink-0 select-none flex-col bg-rail text-[#c9d1e6] transition-[translate,visibility] duration-300 lg:visible lg:relative lg:z-20 lg:translate-x-0",
          isShown ? "visible translate-x-0" : "invisible -translate-x-full",
          className
        )}
      >
        {/* Brand Header */}
        <div className="flex h-18 shrink-0 items-center gap-3 px-5">
          <span className="h-10 w-10 shrink-0 rounded-full bg-white p-0.5">
            <Image src="/logo.png" alt="MotoCare Logo" width={40} height={40} className="h-full w-full object-contain" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="flex items-center gap-2 text-base font-bold text-white">
              MotoCare
              <span className="rounded-sm bg-[#ffb84d] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-[#17244c]">
                Admin
              </span>
            </h1>
            <p className="truncate text-[12px] text-[#a6b0cc]">Fleet &amp; Maintenance OS</p>
          </div>
          <button
            type="button"
            onClick={() => setIsShown(false)}
            aria-label="Close menu"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg hover:bg-rail-raised lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin" className="flex-1 space-y-6 overflow-y-auto px-3.5 py-5">
          {navItems.map((group) => (
            <div key={group.group}>
              <h2 className="px-3.5 text-[12px] font-medium text-[#8f9cc4]">{group.group}</h2>

              <div className="mt-2 space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const hasChildren = Boolean(item.children?.length);
                  const isOpen = Boolean(openSubmenus[item.title]);
                  const isActive = item.href
                    ? pathname === item.href || pathname.startsWith(item.href + "/")
                    : false;
                  const content = (
                    <>
                      {/* Drives from the last page to the new one. */}
                      {isActive && (
                        <motion.span
                          layoutId="admin-page"
                          className="absolute inset-0 rounded-lg bg-[#ffb84d]"
                          transition={{ type: "spring", stiffness: 420, damping: 38 }}
                        />
                      )}
                      <Icon className="relative h-4.5 w-4.5 shrink-0" />
                      <span className="relative flex-1">{item.title}</span>
                    </>
                  );
                  const rowClass = cn(
                    row,
                    isActive
                      ? "font-semibold text-[#17244c]"
                      : "hover:bg-rail-raised hover:text-white"
                  );

                  return (
                    <div key={item.title}>
                      {hasChildren ? (
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleSubmenu(item.title)}
                          className={rowClass}
                        >
                          {content}
                          <ChevronDown
                            className={cn(
                              "relative h-4 w-4 transition-transform duration-300",
                              !isOpen && "-rotate-90"
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href || "#"}
                          onClick={() => setIsShown(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={rowClass}
                        >
                          {content}
                          {item.badge && (
                            <span className="relative rounded-sm bg-rail-raised px-2 py-0.5 text-[11px] font-semibold text-[#ffb84d]">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )}

                      {/* Submenu links */}
                      <AnimatePresence initial={false}>
                        {hasChildren && isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="ml-5.5 mt-1 space-y-0.5 border-l border-[#33457c] pl-3">
                              {item.children?.map((child) => {
                                const isChildActive = pathname === child.href;
                                return (
                                  <Link
                                    key={child.title}
                                    href={child.href}
                                    onClick={() => setIsShown(false)}
                                    aria-current={isChildActive ? "page" : undefined}
                                    className={cn(
                                      "block rounded-md px-3 py-2 text-[13px] transition-colors",
                                      isChildActive
                                        ? "bg-rail-raised font-semibold text-[#ffb84d]"
                                        : "text-[#a6b0cc] hover:bg-rail-raised hover:text-white"
                                    )}
                                  >
                                    {child.title}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer / System Security Indicator */}
        <div className="flex items-center gap-3 border-t border-[#26376b] px-6 py-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#4fd1b0]" />
          <div className="text-[12px]">
            <p className="font-semibold text-white">RLS Protected</p>
            <p className="text-[#a6b0cc]">Supabase TLS Server Session</p>
          </div>
        </div>
      </aside>
    </>
  );
}
