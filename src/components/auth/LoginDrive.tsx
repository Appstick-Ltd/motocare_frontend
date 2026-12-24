"use client";

import { animate, useMotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { City } from "@/components/landing/cityScene";
import { useCalm } from "@/components/landing/useCalm";

/** Where the car waits: at home, at the pump, at the garage, on the way in. */
const STOPS = { start: 0, email: 0.25, password: 0.47, entering: 0.69 };
export type LoginStep = keyof typeof STOPS;

/** The city of the landing page behind the login; the car follows the form. */
export function LoginDrive({ step }: { step: LoginStep }) {
  const calm = useCalm();
  const canvas = useRef<HTMLCanvasElement>(null);
  const city = useRef<City | null>(null);
  const place = useMotionValue(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (calm) return;
    let gone = false;
    import("@/components/landing/cityScene")
      .then(({ createCity }) => {
        if (gone || !canvas.current) return;
        city.current = createCity(canvas.current, { onReady: () => setReady(true) });
        city.current.setProgress(place.get());
      })
      // Without WebGL the picture below stays.
      .catch(() => {});
    return () => {
      gone = true;
      city.current?.dispose();
      city.current = null;
    };
  }, [calm, place]);

  useEffect(() => {
    const drive = animate(place, STOPS[step], {
      duration: 2.2,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: (p) => city.current?.setProgress(p),
    });
    return () => drive.stop();
  }, [step, place]);

  return (
    <div aria-hidden className="absolute inset-0">
      <Image
        src="/images/landing/city-start.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-right-bottom"
      />
      {!calm && (
        <canvas
          ref={canvas}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
