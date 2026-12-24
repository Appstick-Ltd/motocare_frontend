/**
 * The trip down the page, shared by the 3D scene, the odometer and the text.
 * `at` is the scroll position (0..1) of a stop and `km` what the odometer
 * shows there.
 */
export const HOLD = 0.055;

export const STOPS = [
  { at: 0.25, km: 24850 },
  { at: 0.47, km: 25100 },
  { at: 0.69, km: 25162 },
  { at: 0.92, km: 25480 },
] as const;

const START = { at: 0, km: 24838 };

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Where the trip is at scroll position `p`: 0 at the start, 1..4 at the stops,
 * and in between while driving. The car stands still for a while at each stop.
 */
export function legAt(p: number): number {
  let from = START.at + 0.02;
  for (let i = 0; i < STOPS.length; i++) {
    const to = STOPS[i].at - HOLD;
    if (p <= from) return i;
    if (p < to) return i + ease((p - from) / (to - from));
    from = STOPS[i].at + HOLD;
  }
  return STOPS.length;
}

/** Odometer reading at scroll position `p`. */
export function kmAt(p: number): number {
  const leg = legAt(p);
  const i = Math.min(Math.floor(leg), STOPS.length - 1);
  const from = i === 0 ? START.km : STOPS[i - 1].km;
  return from + (STOPS[i].km - from) * (leg - i);
}
