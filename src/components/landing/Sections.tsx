"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  COSTS,
  COST_DISTANCE,
  GUIDES,
  LOGBOOK,
  PLANS,
  PLAY,
  PLAY_URL,
  REVIEW,
  STEPS,
  VEHICLES,
  money,
  number,
} from "./content";
import { NotifyForm } from "./NotifyForm";
import { Counter, PlayButton, PlayRating, Stars } from "./parts";
import { useCalm } from "./useCalm";

const EASE = [0.16, 1, 0.3, 1] as const;
const HEADING =
  "font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.01em] text-balance";

/** Counts up to `amount` when it comes into view. */
function Amount({ amount, className = "" }: { amount: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const calm = useCalm();
  useEffect(() => {
    if (!seen || calm) return;
    const controls = animate(0, amount, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = money(v);
      },
    });
    return () => controls.stop();
  }, [seen, amount, calm]);
  return (
    <span ref={ref} className={`font-display tabular-nums ${className}`}>
      {money(amount)}
    </span>
  );
}

export function Costs() {
  const total = COSTS.reduce((sum, c) => sum + c.amount, 0);
  const bar = useRef<HTMLDivElement>(null);
  const seen = useInView(bar, { once: true, amount: 0.5 });
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="landing-wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className={HEADING}>What {number(COST_DISTANCE)} km really cost</h2>
          <Amount amount={total} className="text-[clamp(2.7rem,5vw,4.5rem)] leading-none" />
        </div>
        <p className="mt-3 text-base text-(--soft) md:text-lg">
          {money(total / COST_DISTANCE)} for every kilometre. Sample figures
          from one Toyota Camry.
        </p>
        {/* Watched from outside: a clipped bar would never count as visible. */}
        <div ref={bar} aria-hidden className="mt-12 h-20 md:h-30">
          <motion.div
            className="flex h-full gap-1"
            initial={{ clipPath: "inset(0 100% 0 0 round 6px)" }}
            animate={seen ? { clipPath: "inset(0 0% 0 0 round 6px)" } : undefined}
            transition={{ duration: 1.3, ease: EASE }}
          >
            {COSTS.map(({ label, amount, colour }) => (
              <span key={label} style={{ flexGrow: amount, background: colour }} />
            ))}
          </motion.div>
        </div>
        <dl className="mt-7 grid gap-x-1 gap-y-4 sm:grid-cols-4">
          {COSTS.map(({ label, amount, colour }) => (
            <div key={label} className="flex items-baseline gap-3 sm:block">
              <dt className="flex min-w-32 items-center gap-2.5 font-semibold">
                <span className="size-3.5 rounded-[3px]" style={{ background: colour }} />
                {label}
              </dt>
              <dd className="font-display text-3xl sm:mt-1">{money(amount)}</dd>
              <dd className="ml-auto text-(--soft)">{Math.round((amount / total) * 100)}%</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Vehicles() {
  const [selected, setSelected] = useState(1);
  const vehicle = VEHICLES[selected];
  return (
    <section id="vehicles" className="scroll-mt-16 overflow-hidden py-20 md:py-28">
      <div className="landing-wrap grid items-center gap-x-10 md:grid-cols-[auto_1fr]">
        <div className="contents md:block">
          <h2 className="font-display order-1 text-4xl text-(--soft) md:mb-5">
            What do you drive?
          </h2>
          <ul className="order-3 mt-4 grid grid-cols-2 gap-x-6 md:block">
            {VEHICLES.map(({ id, name }, i) => (
              <li key={id} className="relative">
                {i === selected && (
                  <motion.span
                    layoutId="picked-vehicle"
                    className="absolute -left-5 bottom-[18%] top-[18%] hidden w-2 rounded bg-(--amber) md:block"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <button
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`font-display cursor-pointer text-left text-[clamp(3rem,6vw,5.5rem)] leading-[1.04] tracking-[-0.01em] transition-colors ${
                    i === selected ? "text-(--navy)" : "text-[#75809c] hover:text-(--ink)"
                  }`}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-2" aria-live="polite">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
            <AnimatePresence initial={false}>
              <motion.div
                key={vehicle.id}
                className="absolute inset-0"
                initial={{ x: "85%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-85%", opacity: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <Image
                  src={`/images/landing/vehicle-${vehicle.id}.webp`}
                  alt={vehicle.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 48rem"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mx-auto max-w-md text-center text-(--ink) md:text-lg">
            {vehicle.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServiceHistory() {
  const total = LOGBOOK.reduce((sum, row) => sum + row.cost, 0);
  const cell = "border-t border-(--line) py-5";
  return (
    <section
      id="service-history"
      className="scroll-mt-16 bg-[linear-gradient(100deg,#0f1938,#26376b)] py-20 text-white md:py-28"
    >
      <div className="landing-wrap grid items-center gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <div>
          <h2 className={HEADING}>A service history a buyer can read</h2>
          <p className="mt-6 text-base leading-relaxed text-[#c9d1e6] md:text-lg">
            Every part, bill and oil change goes into one logbook with its date and
            odometer reading. When you sell, the whole record is there to show.
          </p>
          <p className="mt-5 text-base leading-relaxed text-[#c9d1e6] md:text-lg">
            Registration, road tax, insurance and inspection papers can be kept with
            it, with a reminder before each one expires.
          </p>
        </div>
        <motion.div
          className="origin-top-left rounded-[10px] bg-white p-5 text-(--navy) md:p-9"
          initial={{ rotate: 2.5, y: 50 }}
          whileInView={{ rotate: 0, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="flex items-baseline justify-between gap-4 pb-5">
            <h3 className="text-lg font-bold md:text-2xl">Toyota Camry</h3>
            <span className="text-sm text-(--soft)">Sample logbook</span>
          </div>
          <table className="w-full border-collapse text-left">
            <thead className="max-md:sr-only">
              <tr className="text-sm text-(--soft)">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Odometer</th>
                <th className="pb-3 font-medium">Work done</th>
                <th className="pb-3 text-right font-medium">Cost</th>
              </tr>
            </thead>
            <tbody>
              {LOGBOOK.map(({ date, km, work, cost }) => (
                <tr key={km}>
                  <td className={`${cell} text-(--soft) max-md:hidden`}>{date}</td>
                  <td className={`${cell} font-display text-xl max-md:hidden`}>
                    {number(km)} km
                  </td>
                  <td className={`${cell} font-semibold`}>
                    {work}
                    <span className="mt-1 block text-sm font-normal text-(--soft) md:hidden">
                      {number(km)} km on {date}
                    </span>
                  </td>
                  <td className={`${cell} font-display text-right text-xl`}>{money(cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="flex flex-wrap items-baseline gap-x-6 gap-y-1 rounded-md bg-[#fff1de] px-4 py-3.5 font-semibold text-[#7a4500]">
            Due now
            <span className="font-display text-xl">24,850 km</span>
            Engine oil change
          </p>
          <div className="flex items-center justify-between pt-6">
            <span className="text-(--soft)">Total for four services</span>
            <Amount amount={total} className="text-4xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Review() {
  return (
    <section aria-label="Rating on Google Play" className="bg-white py-20 md:py-28">
      <div className="landing-wrap grid items-center gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <div>
          <Counter dark value={PLAY.rating} className="text-[clamp(6.5rem,13vw,11rem)]" />
          <Stars className="mt-7 text-3xl" />
          <p className="mt-3 text-base text-balance text-(--soft) md:text-lg">
            {PLAY.reviews} reviews and {PLAY.downloads} downloads on Google Play
          </p>
        </div>
        <figure>
          <blockquote className={HEADING}>“{REVIEW.text}”</blockquote>
          <figcaption className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base text-(--soft) md:text-lg">
            {REVIEW.author}, on Google Play
            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-(--navy) underline decoration-(--amber) decoration-2 underline-offset-8"
            >
              Read the reviews
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how-it-works" className="scroll-mt-16 py-20 md:py-28">
      <div className="landing-wrap grid gap-12 md:grid-cols-[1fr_1.45fr] md:gap-20">
        <div>
          <h2 className={HEADING}>Set up in four steps</h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-(--soft) md:text-lg">
            You need your current odometer reading. Nothing else to prepare.
          </p>
        </div>
        <ol>
          {STEPS.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex gap-7 border-(--line) py-7 first:pt-0 not-first:border-t md:gap-12"
            >
              <span className="font-display w-9 text-6xl leading-[0.85] text-(--amber) md:text-7xl md:leading-[0.85]" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold md:text-2xl">{title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-(--soft)">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The price board of a filling station. */
export function Price() {
  return (
    <section id="price" className="scroll-mt-16 overflow-hidden bg-(--deep) pt-20 text-white md:pt-28">
      <div className="landing-wrap grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:self-center lg:pb-28">
          <h2 className={HEADING}>What MotoCare costs</h2>
          <p className="mt-6 max-w-[32rem] text-base leading-relaxed text-[#c9d1e6] md:text-lg">
            Every feature is in the free app. It shows ads, such as one before you add
            another entry. Premium is the same app without them.
          </p>
          <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-[#c9d1e6] md:text-lg">
            These are the prices in the United States. In the app you see yours in your own
            currency before you pay, and you can cancel at any time on Google Play.
          </p>
          <PlayButton light className="mt-8" />
        </div>
        <div className="mx-auto w-full max-w-[36rem]">
          <div className="overflow-hidden rounded-[10px] bg-white text-(--navy)">
            <p className="font-display flex items-center gap-3 bg-(--glow) px-5 py-3.5 text-3xl md:px-8">
              <Image src="/logo.png" alt="" width={44} height={44} className="size-10 rounded-full bg-white p-0.5" />
              MotoCare
            </p>
            <dl>
              {PLANS.map(({ name, text, price }) => (
                <div
                  key={price}
                  className="flex items-center justify-between gap-4 border-(--line) px-5 py-5 not-first:border-t md:px-8 md:py-6"
                >
                  <dt>
                    <span className="font-display block text-3xl leading-tight md:text-4xl">{name}</span>
                    <span className="text-(--soft)">{text}</span>
                  </dt>
                  <dd className="flex items-center gap-2 text-[2.5rem] md:text-[3.4rem]">
                    <span className="font-display text-[0.7em]">$</span>
                    <Counter dark value={price.toFixed(2)} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div aria-hidden className="mx-[14%] flex h-16 justify-between md:h-28">
            <span className="w-4 bg-[linear-gradient(90deg,#1b2850,#3d4d80_45%,#1b2850)] md:w-5" />
            <span className="w-4 bg-[linear-gradient(90deg,#1b2850,#3d4d80_45%,#1b2850)] md:w-5" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Guides() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="landing-wrap grid gap-10 md:grid-cols-[1fr_1.45fr] md:gap-20">
        <div>
          <h2 className={HEADING}>Guides for bike and car owners</h2>
          <Link
            href="/blog"
            className="mt-7 inline-flex h-13 items-center rounded-[10px] bg-[#e3e8f2] px-6 font-semibold transition-colors hover:bg-[#d5dcea]"
          >
            Read all guides
          </Link>
        </div>
        <ul>
          {GUIDES.map(({ href, label }) => (
            <li key={href} className="border-(--line) not-first:border-t">
              <Link
                href={href}
                className="block py-7 text-lg font-semibold decoration-(--amber) decoration-2 underline-offset-8 hover:underline md:text-2xl"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Download() {
  const section = useRef<HTMLElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-7%", "7%"]);
  return (
    <section ref={section} id="download" className="relative overflow-hidden bg-[#f9e6cb]">
      <motion.div className="absolute -inset-y-[8%] inset-x-0 max-md:top-auto max-md:h-[31rem]" style={{ y }}>
        <Image
          src="/images/landing/city-end.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[72%_12%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_15rem,#f9e6cb_22rem)] md:bg-[linear-gradient(90deg,#f9e6cb_22%,transparent_62%)]" />
      <div className="landing-wrap relative pb-[23rem] pt-20 md:py-40">
        <h2 className="font-display text-[clamp(3.4rem,7.4vw,7rem)] leading-[0.98] tracking-[-0.01em]">
          Start from
          <br />
          today’s reading
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-(--ink) md:text-lg">
          Free to use, with an optional Premium. Your logbook is backed up, so it
          follows you to a new phone.
        </p>
        <PlayButton className="mt-7" />
        <PlayRating className="mt-4" />
        <div id="iphone" className="mt-10 max-w-md scroll-mt-28">
          <NotifyForm topic="iphone" />
        </div>
      </div>
    </section>
  );
}
