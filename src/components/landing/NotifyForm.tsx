"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useActionState, useId, useState } from "react";
import { joinWaitlist, type WaitlistResult, type WaitlistTopic } from "@/lib/waitlist/actions";
import { EMAIL } from "./content";

const TOPICS: Record<
  WaitlistTopic,
  { label: string; button: string; note: string; done: string }
> = {
  iphone: {
    label: "The iPhone app is coming soon",
    button: "Tell me",
    note: "One email when it is on the App Store, nothing else.",
    done: "Thank you. We will write to you once, when MotoCare is on the App Store.",
  },
  moto_ai: {
    label: "Rather wait for Moto AI?",
    button: "Tell me",
    note: "One email when it is out, nothing else.",
    done: "Thank you. We will write to you once, when Moto AI is out.",
  },
  service_tips: {
    label: "Service tips by email",
    button: "Subscribe",
    note: "You can stop them at any time.",
    done: "Thank you. Our next service tips will come to your inbox.",
  },
};

/** Takes an email address for one of the messages in TOPICS. */
export function NotifyForm({
  topic,
  dark = false,
  className = "",
}: {
  topic: WaitlistTopic;
  /** For dark backgrounds. */
  dark?: boolean;
  className?: string;
}) {
  const { label, button, note, done } = TOPICS[topic];
  const id = useId();
  const [email, setEmail] = useState("");
  const [result, submit, pending] = useActionState(
    async (_: WaitlistResult | null, form: FormData): Promise<WaitlistResult> => {
      try {
        return await joinWaitlist(topic, form);
      } catch {
        // Offline, or the page was open while a new version went live.
        return "failed";
      }
    },
    null,
  );
  const quiet = dark ? "text-(--dim)" : "text-(--soft)";

  if (result === "joined")
    return (
      <p
        // The button that had the focus is gone.
        ref={(message) => message?.focus()}
        tabIndex={-1}
        className={`flex gap-3 rounded-[10px] px-4 py-3.5 font-medium leading-relaxed outline-none ${
          dark ? "bg-[#1b2850] text-white" : "bg-white text-(--navy)"
        } ${className}`}
      >
        <Check aria-hidden className={`mt-0.5 size-5 shrink-0 ${dark ? "text-(--glow)" : "text-[#0b7d65]"}`} />
        {done}
      </p>
    );

  const byEmail = `mailto:${EMAIL}?subject=${encodeURIComponent(label)}&body=${encodeURIComponent(
    `Please write to ${email.trim()}`,
  )}`;
  return (
    <form action={submit} className={className}>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div
        className={`mt-3 flex rounded-[10px] p-1.5 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-(--amber) ${
          dark ? "bg-[#1b2850]" : "bg-white"
        }`}
      >
        <input
          id={id}
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-describedby={`${id}-note`}
          className={`min-w-0 flex-1 bg-transparent px-3 outline-none! ${
            dark ? "text-white placeholder:text-(--dim)" : "text-(--navy) placeholder:text-(--soft)"
          }`}
          suppressHydrationWarning
        />
        <button
          type="submit"
          disabled={pending}
          className={`h-11 min-w-22 cursor-pointer rounded-md px-4 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-60 ${
            dark
              ? "bg-(--glow) text-(--navy) hover:bg-[#ffc56d]"
              : "bg-(--navy) text-white hover:bg-[#243569]"
          }`}
        >
          {pending ? "Saving…" : button}
        </button>
      </div>
      <input
        name="leave_empty"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute size-px opacity-0"
      />
      <p id={`${id}-note`} aria-live="polite" className={`mt-2.5 text-sm leading-relaxed ${quiet}`}>
        {result === "invalid" ? (
          "That does not look like an email address. Please check it and try again."
        ) : result === "failed" ? (
          <>
            We could not save it just now. You can{" "}
            <a href={byEmail} className="underline underline-offset-4">
              send it to us by email
            </a>{" "}
            instead.
          </>
        ) : (
          <>
            {note}{" "}
            <Link href="/privacy-policy" className="underline underline-offset-4">
              Privacy policy
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
