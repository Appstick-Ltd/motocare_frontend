import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteFonts } from "@/components/landing/theme";
import { FileQuestion, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className={`${siteFonts} min-h-screen w-full flex items-center justify-center bg-background p-4 text-foreground`}>
      <div className="max-w-md w-full text-center space-y-6 page-enter rounded-2xl bg-card p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <FileQuestion className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="page-title">404 - Page Not Found</h1>
          <p className="text-sm text-muted-foreground">
            The page you are looking for does not exist, has been removed, or is temporarily unavailable.
          </p>
        </div>

        <div className="pt-2 flex justify-center">
          <Link href="/">
            <Button
              variant="default"
              className="gap-2 font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

