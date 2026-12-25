"use client";

import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { City } from "./cityScene";
import { MOMENTS } from "./content";
import { DRIVE_ID, goTo } from "./goTo";
import { HOLD, STOPS, kmAt } from "./trip";
import { Odometer, reading } from "./Odometer";
import { Phone, PlayButton, Sign } from "./parts";
import { useCalm } from "./useCalm";
import styles from "./landing.module.css";

const HEADLINE = ["Know what", "every kilometre", "costs you"];

/** Enters with CSS, so the text shows before the scripts have loaded. */
function Hero({ still = false }: { still?: boolean }) {
  return (
    <>
      <h1 className="font-display text-[clamp(3.6rem,min(7.4vw,12.5svh),7rem)] [@media(max-height:820px)]:text-[clamp(2.6rem,min(9.5svh,13.5vw),5rem)] leading-[0.98] tracking-[-0.01em] text-(--navy)">
        {HEADLINE.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span
              className={`block ${still ? "" : styles.rise}`}
              style={{ animationDelay: `${0.08 * i}s` }}
            >
              {line}
            </span>
          </span>
        ))}
      </h1>
      <div className={still ? "" : styles.appear}>
        <p className="mt-5 max-w-[31rem] text-base leading-relaxed text-(--soft) md:text-lg">
          MotoCare is a logbook for whatever you drive. Note each fill-up and
          service, and it works out your mileage, your cost per kilometre and
          when the next service is due.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:max-xl:flex-col md:max-xl:items-start">
          <PlayButton />
          <p className="text-[0.95rem] font-medium text-(--ink) max-md:[@media(max-height:660px)]:hidden">
            iPhone app coming soon.{" "}
            <a
              href="#iphone"
              onClick={(event) => goTo(event, "#iphone")}
              className="underline decoration-(--amber) decoration-2 underline-offset-4"
            >
              Tell me when
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

function MomentText({ index }: { index: number }) {
  const { sign, title, text } = MOMENTS[index];
  return (
    <>
      <Sign amber={index === MOMENTS.length - 1}>{sign}</Sign>
      <h2 className="font-display mt-4 text-[clamp(2.6rem,min(5vw,9svh),4.6rem)] leading-[0.98] tracking-[-0.01em] text-balance text-(--navy)">
        {title}
      </h2>
      <p className="mt-3 max-w-[27rem] text-base leading-relaxed text-(--ink) md:mt-4 md:text-lg">
        {text}
      </p>
    </>
  );
}

/** Text and phone of one stop; they come and go as the car does. */
function Moment({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const { at } = STOPS[index];
  const last = index === STOPS.length - 1;
  // Ranges always span 0..1: scroll-linked animations run in the browser, which
  // would otherwise fill the ends with values of its own.
  const come = [0, at - HOLD - 0.05, at - HOLD];
  const range = last ? [...come, 1] : [...come, at + HOLD, at + HOLD + 0.04, 1];
  const through = <T,>(before: T, here: T, after: T, leaving = here) =>
    last ? [before, before, here, here] : [before, before, here, leaving, after, after];
  const opacity = useTransform(progress, range, through(0, 1, 0));
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  const y = useTransform(progress, range, through(40, 0, -40));
  const phoneX = useTransform(progress, range, through("70%", "0%", "45%"));
  // Faces the visitor at the stop: turned even a little, its small text blurs.
  const phoneTurn = useTransform(progress, range, through(-46, 0, 24));
  return (
    <motion.article className="absolute inset-0" style={{ opacity, visibility }}>
      <div className="landing-wrap relative h-full">
        <motion.div
          className="absolute inset-x-5 top-24 md:inset-x-8 md:top-1/2 md:max-w-[33rem] md:-translate-y-[58%]"
          style={{ y }}
        >
          <MomentText index={index} />
        </motion.div>
        <div className="absolute -bottom-[14svh] right-2 w-[min(52vw,15rem)] [perspective:1200px] md:bottom-auto md:right-8 md:top-[max(6rem,calc(50svh-21rem))] md:w-[clamp(17rem,42svh,21rem)]">
          <motion.div style={{ x: phoneX, rotateY: phoneTurn }}>
            <Phone screen={MOMENTS[index].screen} alt={MOMENTS[index].alt} />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

function hasWebGl() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/** The drive through the city, moved by the scroll position. */
function Drive({ onFail }: { onFail: () => void }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const city = useRef<City | null>(null);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const km = useTransform(scrollYProgress, kmAt);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.04, 0.11, 1], [1, 1, 0, 0]);
  const heroVisibility = useTransform(heroOpacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  const heroY = useTransform(scrollYProgress, [0, 0.02, 0.11, 1], [0, 0, -70, -70]);

  useMotionValueEvent(scrollYProgress, "change", (p) => city.current?.setProgress(p));

  useEffect(() => {
    const target = canvas.current!;
    let gone = false;
    let observer: IntersectionObserver | undefined;
    import("./cityScene")
      .then(({ createCity }) => {
        if (gone) return;
        const scene = createCity(target, { onReady: () => setReady(true) });
        city.current = scene;
        scene.setProgress(scrollYProgress.get());
        observer = new IntersectionObserver(([entry]) =>
          scene.setVisible(entry.isIntersecting),
        );
        observer.observe(section.current!);
      })
      .catch(() => !gone && onFail());
    return () => {
      gone = true;
      observer?.disconnect();
      city.current?.dispose();
      city.current = null;
    };
  }, [onFail, scrollYProgress]);

  return (
    <section
      ref={section}
      id={DRIVE_ID}
      aria-label="A month with MotoCare"
      className="relative h-[620svh]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        city.current?.setPointer(
          (e.clientX / window.innerWidth) * 2 - 1,
          (e.clientY / window.innerHeight) * 2 - 1,
        );
      }}
    >
      {/* The first stop: 25% of the way that can be scrolled. */}
      <span id="features" className="absolute top-[130svh]" />
      <div className="sticky top-0 h-svh overflow-hidden bg-(--sky)">
        <canvas
          ref={canvas}
          aria-hidden
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* Keeps the text readable on top of the city. */}
        <div className="absolute inset-0 bg-[linear-gradient(var(--sky)_26%,transparent_58%)] opacity-95 md:bg-[linear-gradient(90deg,var(--sky)_12%,color-mix(in_srgb,var(--sky)_82%,transparent)_34%,transparent_56%)]" />
        <div className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(var(--peach),transparent)]" />

        <motion.div
          className="absolute inset-0"
          style={{ opacity: heroOpacity, y: heroY, visibility: heroVisibility }}
        >
          <div className="landing-wrap relative flex h-full flex-col justify-start pt-24 md:pt-32 lg:justify-center lg:pb-24 lg:pt-16 [@media(max-height:820px)]:pt-20">
            <div className="relative">
              {/* Keeps the city out of the text, however tall that gets. */}
              <div className="absolute -inset-x-8 -bottom-20 -top-40 bg-[linear-gradient(0deg,transparent,var(--sky)_7rem)] opacity-90 lg:hidden" />
              <div className="relative">
                <Hero />
              </div>
            </div>
          </div>
        </motion.div>
        {MOMENTS.map((moment, i) => (
          <Moment key={moment.screen} index={i} progress={scrollYProgress} />
        ))}

        <div className="absolute inset-x-0 bottom-5 md:bottom-8">
          <div className="landing-wrap text-(--navy)">
            <div className="w-fit rounded-[10px] bg-white/85 px-2.5 pb-2 pt-2.5 backdrop-blur md:px-3.5 md:pb-2.5 md:pt-3.5">
              <Odometer
                value={km}
                label={reading(STOPS[0].km)}
                className="text-[1.5rem] md:text-[2.3rem] [@media(max-height:820px)]:text-[1.5rem]"
              />
              <p className="mt-1.5 text-xs text-(--soft) md:text-sm">Toyota Camry, sample</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The same content without movement, for reduced motion or without WebGL. */
function Stills() {
  return (
    <section id="features" className="bg-(--sky)">
      <div className="relative">
        <Image
          src="/images/landing/city-start.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right-bottom"
        />
        <div className="absolute inset-0 bg-[linear-gradient(var(--sky)_40%,transparent)] md:bg-[linear-gradient(90deg,var(--sky)_25%,transparent_65%)]" />
        <div className="landing-wrap relative pb-80 pt-28 md:pb-44 md:pt-40">
          <Hero still />
        </div>
      </div>
      <div className="landing-wrap grid gap-20 py-24">
        {MOMENTS.map((moment, i) => (
          <article key={moment.screen} className="grid items-center gap-10 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <MomentText index={i} />
            </div>
            <div className="mx-auto w-64">
              <Phone screen={moment.screen} alt={moment.alt} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  const calm = useCalm();
  const [failed, setFailed] = useState(false);
  const [fail] = useState(() => () => setFailed(true));
  useEffect(() => {
    if (!hasWebGl()) fail();
  }, [fail]);
  return calm || failed ? <Stills /> : <Drive onFail={fail} />;
}
