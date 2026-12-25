"use client";

import Image from "next/image";
import { Play, Star } from "lucide-react";
import type { ReactNode } from "react";
import { PLAY, PLAY_URL } from "./content";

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

const FIVE_STARS = Array.from({ length: 5 }, (_, i) => (
  <Star key={i} className="size-[1em] shrink-0 fill-current" />
));

/** Five stars, filled as far as the rating on Google Play goes. */
export function Stars({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex text-[#c3cbdb] ${className}`}>
      {FIVE_STARS}
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden text-(--amber)"
        style={{ width: `${Number(PLAY.rating) * 20}%` }}
      >
        {FIVE_STARS}
      </span>
    </span>
  );
}

/** Belongs next to a PlayButton, which says where the reviews are. */
export function PlayRating({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-[0.95rem] font-medium ${className}`}>
      <Stars className="text-lg" />
      {PLAY.rating} from {PLAY.reviews} reviews
    </p>
  );
}

/** A figure on the drums of a counter, as in the app. */
export function Counter({
  value,
  dark = false,
  className = "",
}: {
  value: string;
  /** Dark drums, amber behind the point as on an odometer. */
  dark?: boolean;
  className?: string;
}) {
  const point = value.indexOf(".");
  return (
    <span className={`font-display flex gap-1 leading-none ${className}`}>
      <span className="sr-only">{value}</span>
      {[...value].map((digit, i) =>
        i === point ? (
          <span key={i} aria-hidden className="self-end">
            .
          </span>
        ) : (
          <span
            key={i}
            aria-hidden
            className={`grid h-[1.24em] w-[0.72em] place-items-center rounded-[0.12em] ${
              !dark
                ? "bg-[linear-gradient(#dfe5f1,#fff_50%,#dfe5f1)] text-(--navy)"
                : i > point
                  ? "bg-[linear-gradient(#a85f00,#ffb02e_50%,#a85f00)] text-(--navy)"
                  : "bg-[linear-gradient(#0a1128,#2e4078_50%,#0a1128)] text-white"
            }`}
          >
            {digit}
          </span>
        ),
      )}
    </span>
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
