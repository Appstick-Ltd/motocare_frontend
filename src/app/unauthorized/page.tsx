import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteFonts } from "@/components/landing/theme";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { ADMIN_AUTH_PATH } from "@/lib/auth/constants";

export default function UnauthorizedPage() {
  return (
    <div className={`${siteFonts} min-h-screen w-full flex items-center justify-center bg-background p-4 text-foreground`}>
      <div className="max-w-md w-full text-center space-y-6 page-enter rounded-2xl bg-card p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-bad-soft text-bad">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="page-title">Access Denied</h1>
          <p className="text-sm text-muted-foreground">
            You do not have administrative privileges to access the MotoCare Super Admin Panel.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-muted text-xs text-muted-foreground text-left space-y-1">
          <p className="font-semibold text-foreground">Why am I seeing this?</p>
          <p>
            Your account is authenticated but lacks a valid administrative role (<code className="text-note">SUPER_ADMIN</code>, <code className="text-note">ADMIN</code>, or <code className="text-note">MODERATOR</code>).
          </p>
        </div>

        <div className="pt-2 flex justify-center">
          <Link href={ADMIN_AUTH_PATH}>
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Return to Admin Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
