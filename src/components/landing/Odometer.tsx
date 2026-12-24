"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { number } from "./content";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/**
 * How far a drum has turned, in digits. As in a real odometer it only moves
 * while the drum to its right goes from 9 to 0.
 */
function turned(value: number, place: number) {
  if (place < 0) return (value * 10) % 10;
  const unit = 10 ** place;
  const digits = value / unit;
  const start = 1 - 0.1 / unit;
  return (
    (Math.floor(digits) % 10) + Math.max(0, ((digits % 1) - start) / (1 - start))
  );
}

function Drum({
  value,
  place,
}: {
  value: MotionValue<number>;
  place: number;
}) {
  const y = useTransform(value, (v) => `${(-turned(v, place) / 11) * 100}%`);
  const tenths = place < 0;
  return (
    <span
      className={`relative block h-[1.24em] w-[0.72em] overflow-hidden rounded-[0.12em] ${
        tenths
          ? "bg-[linear-gradient(#a85f00,#ffb02e_50%,#a85f00)] text-(--navy)"
          : "bg-[linear-gradient(#0a1128,#2e4078_50%,#0a1128)] text-white"
      }`}
    >
      <motion.span className="absolute inset-x-0 top-0 block" style={{ y }}>
        {DIGITS.map((digit, i) => (
          <span key={i} className="block h-[1.24em] text-center leading-[1.24em]">
            {digit}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Mechanical counter; size it with the font size. */
export function Odometer({
  value,
  label,
  className = "",
}: {
  value: MotionValue<number>;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-end gap-2 ${className}`} role="img" aria-label={label}>
      <span className="font-display flex gap-[0.07em]" aria-hidden>
        {[4, 3, 2, 1, 0, -1].map((place) => (
          <Drum key={place} value={value} place={place} />
        ))}
      </span>
      <span className="font-display text-[0.6em]" aria-hidden>
        km
      </span>
    </div>
  );
}

export const reading = (km: number) => `Odometer at ${number(km)} km`;
