"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const entrySchema = z.object({
  topic: z.enum(["iphone", "moto_ai", "service_tips"]),
  email: z.string().trim().toLowerCase().max(254).email(),
});

export type WaitlistTopic = z.infer<typeof entrySchema>["topic"];
export type WaitlistResult = "joined" | "invalid" | "failed";

/** More new addresses than this in a minute can only come from a script. */
const MOST_PER_MINUTE = 30;

/**
 * Keeps an email address for the message its owner asked for. Anyone can call
 * this, so it does not tell whether an address was on the list already.
 */
export async function joinWaitlist(
  topic: WaitlistTopic,
  form: FormData,
): Promise<WaitlistResult> {
  // Hidden from people; scripts fill in every field.
  if (form.get("leave_empty")) return "joined";

  const entry = entrySchema.safeParse({ topic, email: form.get("email") });
  if (!entry.success) return "invalid";

  const waitlist = () => createAdminClient().from("waitlist");
  const { count, error: countError } = await waitlist()
    .select("id", { count: "exact", head: true })
    .gte("created_at", new Date(Date.now() - 60_000).toISOString());
  if (countError || (count ?? 0) >= MOST_PER_MINUTE) {
    console.error("Waitlist is closed for now:", countError?.message ?? `${count} in a minute`);
    return "failed";
  }

  const { error } = await waitlist().upsert(entry.data, {
    onConflict: "email,topic",
    ignoreDuplicates: true,
  });
  if (error) console.error("Waitlist entry was not saved:", error.message);
  return error ? "failed" : "joined";
}
