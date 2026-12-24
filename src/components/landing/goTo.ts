import { animate } from "framer-motion";

/** The scroll through the city; Journey puts this id on it. */
export const DRIVE_ID = "drive";

let stop = () => {};

/** Scrolls at our own pace. The browser's smooth scroll takes half a second,
 * which is too fast for the camera to follow without shaking. */
function glide(to: number) {
  const run = animate(window.scrollY, to, {
    duration: 1.8,
    ease: [0.45, 0, 0.2, 1],
    onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
    onComplete: () => stop(),
  });
  // The visitor's own scrolling always wins.
  const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const cancel = () => stop();
  for (const type of inputs) window.addEventListener(type, cancel, { passive: true });
  stop = () => {
    stop = () => {};
    run.stop();
    for (const type of inputs) window.removeEventListener(type, cancel);
  };
}

/** Fades out, moves and fades in, instead of racing through the whole city. */
function cut(to: number) {
  const main = document.querySelector("main")!;
  const now = Number(getComputedStyle(main).opacity);
  const out = main.animate({ opacity: [now, 0] }, { duration: 180, fill: "forwards" });
  let timer = 0;
  stop = () => {
    stop = () => {};
    clearTimeout(timer);
    out.cancel();
  };
  out.onfinish = () => {
    window.scrollTo({ top: to, behavior: "instant" });
    // Time for the city to draw its new position.
    timer = window.setTimeout(() => {
      main.animate({ opacity: [0, 1] }, { duration: 320, easing: "ease-out" });
      stop();
    }, 80);
  };
}

/** Keeps "#features" and the like out of the address bar. */
export function hideHash() {
  const { pathname, search, hash } = window.location;
  if (hash) window.history.replaceState(null, "", pathname + search);
}

/** Takes a link to a section of this page there; leaves other links alone. */
export function goTo(event: React.MouseEvent, href: string) {
  const target = href.startsWith("#") && document.getElementById(href.slice(1));
  if (!target) return;
  event.preventDefault();
  stop();
  hideHash();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.scrollIntoView({ behavior: "instant" });
    return;
  }

  const from = window.scrollY;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const to = Math.min(
    from + target.getBoundingClientRect().top - margin,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const drive = document.getElementById(DRIVE_ID)?.offsetHeight ?? 0;
  const driven = Math.min(drive, Math.max(from, to)) - Math.min(drive, from, to);
  if (driven > window.innerHeight * 1.6) cut(to);
  else if (driven > 0) glide(to);
  else window.scrollTo({ top: to, behavior: "smooth" });
}
