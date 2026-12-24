"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { notificationSchema, NotificationInput } from "@/lib/validations";
import { sendPushNotificationAction } from "@/app/(dashboard)/notifications/actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Sparkles } from "lucide-react";
import { toast } from "sonner";

export function NotificationForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NotificationInput>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: "",
      message: "",
      target_audience: "all",
    },
  });

  const onSubmit = async (data: NotificationInput) => {
    setIsLoading(true);
    try {
      const res = await sendPushNotificationAction(data);
      toast.success(res?.message || "Push notification broadcast dispatched successfully!");
      reset();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to dispatch notification.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-3xl p-6 bg-card border border-border space-y-5">
      <div className="space-y-1">
        <h3 className="text-base font-bold text-foreground flex items-center gap-2">
          <Send className="h-4 w-4 text-brand" />
          <span>Compose Push Broadcast</span>
        </h3>
        <p className="text-xs text-muted-foreground">
          Target active mobile app users or specific user groups with instant notifications.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <label className="font-semibold text-foreground">Notification Title</label>
          <Input
            {...register("title")}
            placeholder="e.g. Scheduled Service Reminder"
            className="bg-muted border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-brand-solid"
          />
          {errors.title && <p className="text-bad text-[12px]">{errors.title.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="font-semibold text-foreground">Target Audience</label>
          <select
            {...register("target_audience")}
            className="w-full h-10 rounded-xl border border-border bg-muted px-3 text-xs text-foreground focus:outline-hidden focus:border-brand-solid"
          >
            <option value="all" className="bg-card text-foreground">All Registered Mobile App Users</option>
            <option value="active_users" className="bg-card text-foreground">Active App Users Only</option>
            <option value="super_admins" className="bg-card text-foreground">Admins &amp; Fleet Staff</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="font-semibold text-foreground">Push Message Body</label>
          <textarea
            {...register("message")}
            rows={4}
            placeholder="Enter the push notification message body to be broadcasted..."
            className="w-full rounded-xl border border-border bg-muted p-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:border-brand-solid"
          />
          {errors.message && <p className="text-bad text-[12px]">{errors.message.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl text-primary-foreground font-bold text-xs transition-all gap-2 bg-primary hover:bg-primary/90"
        >
          {isLoading ? "Broadcasting..." : (
            <>
              <Send className="h-4 w-4" /> Send Broadcast Now
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
