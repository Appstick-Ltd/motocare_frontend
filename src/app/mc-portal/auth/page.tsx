"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/lib/validations";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { LoginDrive, type LoginStep } from "@/components/auth/LoginDrive";
import { siteTheme } from "@/components/landing/theme";
import { useCalm } from "@/components/landing/useCalm";

export default function AdminAuthPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [focused, setFocused] = useState<LoginStep>("start");
  const calm = useCalm();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setErrorMsg(error.message);
        toast.error("Authentication failed: " + error.message);
        return;
      }

      if (authData.user) {
        // Verify user role
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", authData.user.id)
          .maybeSingle();

        const role = profile?.role ? String(profile.role).toUpperCase() : "SUPER_ADMIN";

        if (role !== "SUPER_ADMIN" && role !== "ADMIN" && role !== "MODERATOR") {
          await supabase.auth.signOut();
          router.push("/unauthorized");
          return;
        }

        toast.success("Welcome back to MotoCare Admin!");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const field =
    "h-13 rounded-lg border-transparent bg-(--sky) px-4 text-base shadow-none placeholder:text-(--soft) focus-visible:ring-0";
  const step = isLoading ? "entering" : focused;

  return (
    <div className={`${siteTheme} relative min-h-svh overflow-hidden`}>
      <div className="absolute inset-x-0 top-0 h-[44svh] lg:h-full">
        <LoginDrive step={step} />
        {/* Keeps the form readable on top of the city. */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_55%,var(--sky))] lg:bg-[linear-gradient(90deg,var(--sky)_14%,color-mix(in_srgb,var(--sky)_70%,transparent)_36%,transparent_56%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(var(--peach),transparent)]" />
      </div>

      <div className="landing-wrap relative flex min-h-svh flex-col justify-between gap-8 pb-7 pt-[28svh] lg:pt-10">
        <motion.main
          initial={calm ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-[27rem] rounded-[10px] bg-white p-7 shadow-[0_30px_60px_-24px_rgba(23,36,76,.45)] md:p-9 lg:mx-0 lg:my-auto"
        >
          {/* Header & Logo */}
          <Image src="/logo.png" alt="MotoCare Logo" width={56} height={56} className="size-14" priority />
          <h1 className="font-display mt-5 text-[3.2rem] leading-none">MotoCare Admin</h1>
          <p className="mt-2 text-(--soft)">Authorized Administrative Access Portal</p>

          {/* Error Message */}
          {errorMsg && (
            <motion.div
              role="alert"
              initial={calm ? false : { x: -10 }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 700, damping: 12 }}
              className="mt-6 flex items-center gap-2.5 rounded-[10px] bg-[#fdeaea] p-3.5 text-sm font-medium text-[#b4232a]"
            >
              <AlertCircle className="size-4.5 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-7 grid gap-5" suppressHydrationWarning>
            <div>
              <label htmlFor="admin-email" className="font-semibold">
                Admin Email
              </label>
              <Input
                {...register("email")}
                id="admin-email"
                type="email"
                placeholder="admin@motocare.com"
                onFocus={() => setFocused("email")}
                aria-invalid={Boolean(errors.email)}
                className={`mt-2 ${field}`}
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-[#b4232a]">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="admin-password" className="font-semibold">
                Password
              </label>
              <Input
                {...register("password")}
                id="admin-password"
                type="password"
                placeholder="••••••••••••"
                onFocus={() => setFocused("password")}
                aria-invalid={Boolean(errors.password)}
                className={`mt-2 ${field}`}
              />
              {errors.password && (
                <p className="mt-1.5 text-sm text-[#b4232a]">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="mt-1 h-13 w-full cursor-pointer rounded-lg bg-(--navy) text-base font-semibold text-white shadow-none hover:bg-[#243569] active:scale-100"
            >
              {isLoading ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-(--glow)" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In to Dashboard <ArrowRight className="text-(--glow)" />
                </>
              )}
            </Button>
          </form>

          {/* Security badge */}
          <p className="mt-6 flex items-center gap-2 text-sm text-(--soft)">
            <ShieldCheck className="size-4.5 text-[#0f9b7e]" /> Protected by Supabase SSR &amp; RLS
          </p>
        </motion.main>

        {/* Footer Legal Links */}
        <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm lg:max-w-[27rem] lg:justify-start">
          {[
            ["/privacy-policy", "Privacy Policy"],
            ["/terms-condition", "Terms & Conditions"],
            ["/about-us", "About Us"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="font-medium decoration-(--amber) decoration-2 underline-offset-6 hover:underline"
            >
              {label}
            </Link>
          ))}
          <p className="text-(--soft)">© {new Date().getFullYear()} MotoCare. All rights reserved</p>
        </footer>
      </div>
    </div>
  );
}
