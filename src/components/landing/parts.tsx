"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { ReactNode } from "react";
import { PLAY_URL } from "./content";

export function PlayButton({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-14 items-center justify-center gap-3 rounded-[10px] px-6 font-semibold transition-colors ${
        light
          ? "bg-(--glow) text-(--navy) hover:bg-[#ffc56d]"
          : "bg-(--navy) text-white hover:bg-[#243569]"
      } ${className}`}
    >
      <Play
        aria-hidden
        className={`size-5 ${light ? "fill-(--navy) text-(--navy)" : "fill-(--glow) text-(--glow)"}`}
      />
      Get it on Google Play
    </a>
  );
}

/** Road sign with the kilometre at which something happens. */
export function Sign({
  amber = false,
  children,
}: {
  amber?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={`font-display inline-block rounded-md px-3.5 py-1.5 text-2xl leading-tight ${
        amber ? "bg-(--amber) text-(--navy)" : "bg-(--navy) text-white"
      }`}
    >
      {children}
    </span>
  );
}

export function Phone({ screen, alt }: { screen: string; alt: string }) {
  return (
    <div className="rounded-[2.1rem] bg-[#0f1938] p-2 shadow-[0_30px_60px_-12px_rgba(23,36,76,.45)]">
      <Image
        src={`/images/landing/screen-${screen}.webp`}
        alt={alt}
        width={720}
        height={1558}
        sizes="(max-width: 768px) 52vw, 330px"
        quality={95}
        className="h-auto w-full rounded-[1.65rem]"
      />
    </div>
  );
}
