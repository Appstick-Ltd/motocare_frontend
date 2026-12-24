"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { AI_QUESTIONS } from "./content";
import { goTo } from "./goTo";
import styles from "./landing.module.css";
import { PlayButton, Sign } from "./parts";

const SECTION = "#moto-ai";

/** Two drums of an odometer that run through their digits and stop at "AI". */
function AiDrums({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`font-display flex gap-[0.05em] ${className}`}>
      {["A", "I"].map((letter, i) => {
        const faces = [..."0123456789".repeat(i + 1), letter];
        return (
          <span
            key={letter}
            className={`block h-[1.24em] w-[0.74em] overflow-hidden rounded-[0.12em] ${
              i
                ? "bg-[linear-gradient(#a85f00,#ffb02e_50%,#a85f00)] text-(--navy)"
                : "bg-[linear-gradient(#0a1128,#34488a_50%,#0a1128)] text-white"
            }`}
          >
            <span
              className={`block ${styles.roll}`}
              style={{ transform: `translateY(${(1 / faces.length - 1) * 100}%)` }}
            >
              {faces.map((face, j) => (
                <span key={j} className="block h-[1.24em] text-center leading-[1.24em]">
                  {face}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** The news above the headline of the page; leads to the section below. */
export function AiNotice() {
  return (
    <a
      href={SECTION}
      onClick={(e) => goTo(e, SECTION)}
      className="flex w-fit items-center gap-3 rounded-[10px] bg-white py-2 pl-2 pr-4 shadow-[0_10px_30px_-12px_rgba(23,36,76,.5)] transition-transform hover:-translate-y-0.5"
    >
      <AiDrums className="text-[1.45rem]" />
      <span className="text-[0.95rem] leading-tight">
        <strong className="font-semibold">Moto AI</strong> is coming very soon
      </span>
      <span aria-hidden className={`size-2.5 rounded-full bg-(--amber) ${styles.signal}`} />
    </a>
  );
}

const at = (angle: number, radius: number) => {
  const a = (angle * Math.PI) / 180;
  // Rounded, so that the server and the browser write the same number.
  return `${(280 + Math.cos(a) * radius).toFixed(1)} ${(280 + Math.sin(a) * radius).toFixed(1)}`;
};
const START = 150;
const SWEEP = 240;
const DIAL = `M${at(START, 256)}A256 256 0 1 1 ${at(START + SWEEP, 256)}`;
const TICKS = Array.from({ length: 49 }, (_, i) => {
  const angle = START + (SWEEP / 48) * i;
  return `M${at(angle, 236)}L${at(angle, i % 6 ? 224 : 210)}`;
}).join("");
const NEEDLE = `M${at(START + SWEEP, 168)}L${at(START + SWEEP, 240)}`;

function Instrument() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]" aria-hidden>
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(rgba(255,184,77,.34),transparent_68%)]" />
      <svg viewBox="0 0 560 420" fill="none" className="relative block w-full">
        <path d={DIAL} stroke="#26376b" strokeWidth="12" strokeLinecap="round" />
        <path
          d={DIAL}
          pathLength={1}
          className={styles.dial}
          stroke="#ffb84d"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path d={TICKS} stroke="#8f9cc4" strokeWidth="3" />
        <path
          d={NEEDLE}
          className={styles.needle}
          stroke="#ff5a4a"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-x-0 top-[66.7%] flex -translate-y-1/2 justify-center text-[clamp(5.5rem,25vw,9.5rem)] leading-none">
        <AiDrums className="rounded-[0.16em] bg-[#060b1c] p-[0.06em] shadow-[0_0_0_2px_#33457c]" />
      </div>
    </div>
  );
}

export function MotoAi() {
  const instrument = useRef<HTMLDivElement>(null);
  const awake = useInView(instrument, { once: true, amount: 0.5 });
  const [asked, setAsked] = useState(0);
  const { question, answer } = AI_QUESTIONS[asked];
  return (
    <section
      id={SECTION.slice(1)}
      className="scroll-mt-16 overflow-hidden bg-(--deep) py-20 text-white md:py-28"
    >
      <div className="landing-wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Sign amber>Coming very soon</Sign>
          <h2 className="font-display mt-5 text-[clamp(3.2rem,6.4vw,6rem)] leading-[0.98] tracking-[-0.01em] text-balance">
            The next update brings Moto AI
          </h2>
          <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-[#c9d1e6] md:text-lg">
            Your personal vehicle assistant. Ask in plain words, and it answers from your own
            records: mileage, expenses, service history and documents.
          </p>
          <h3 className="mt-9 font-semibold">Ask it something</h3>
          <ul className="mt-3.5 grid justify-items-start gap-2.5">
            {AI_QUESTIONS.map((item, i) => (
              <li key={item.question}>
                <button
                  type="button"
                  aria-pressed={i === asked}
                  onClick={() => setAsked(i)}
                  className="cursor-pointer rounded-[10px] bg-[#1b2850] px-4.5 py-3 text-left font-medium transition-colors hover:bg-[#26376b] aria-pressed:bg-(--glow) aria-pressed:text-(--navy)"
                >
                  {item.question}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div ref={instrument} className={awake ? "" : styles.asleep}>
          <Instrument />
          <div className="relative mx-auto -mt-2 max-w-[30rem] rounded-[10px] bg-white p-5 text-(--navy) md:p-6">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold">Moto AI</span>
              <span className="text-(--soft)">Sample answer, Toyota Camry</span>
            </div>
            <div className="mt-4 min-h-[11.5rem] md:min-h-[10rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={asked}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid gap-3"
                >
                  <p className="justify-self-end rounded-[10px] rounded-br-none bg-(--navy) px-4 py-2.5 text-white">
                    {question}
                  </p>
                  <p className="max-w-[92%] rounded-[10px] rounded-bl-none bg-(--sky) px-4 py-3 leading-relaxed">
                    {answer}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-2">
          <PlayButton light />
          <span className="text-[#c9d1e6]">Install MotoCare now and get Moto AI with the update.</span>
        </div>
      </div>
    </section>
  );
}
