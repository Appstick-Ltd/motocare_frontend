"use client";

import React, { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Toaster } from "sonner";
import NextTopLoader from "nextjs-toploader";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryProvider>
        <NextTopLoader
          color="#eb8d00"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3.5}
          crawl={true}
          showSpinner={true}
          easing="ease"
          speed={200}
          shadow={false}
          zIndex={99999}
        />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </QueryProvider>
    </ThemeProvider>
  );
}

