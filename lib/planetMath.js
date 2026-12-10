export const Lerp = (a, b, t) => a + (b - a) * t;

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function sample(stops, p) {
  if (p <= stops[0].p) return stops[0].v;
  const last = stops[stops.length - 1];
  if (p >= last.p) return last.v;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p >= a.p && p <= b.p) {
      const t = clamp((p - a.p) / (b.p - a.p), 0, 1);
      const s = t * t * (3 - 2 * t);
      return Lerp(a.v, b.v, s);
    }
  }
  return last.v;
}

export const STOPS_X = [
  { p: 0, v: 0 },
  { p: 0.32, v: -3.1 },
  { p: 0.64, v: 3.2 },
  { p: 1, v: 0 },
];

export const STOPS_Y = [
  { p: 0, v: -1.8 },
  { p: 0.32, v: 0.35 },
  { p: 0.64, v: 0.25 },
  { p: 1, v: -0.95 },
];

export const STOPS_S = [
  { p: 0, v: 0.72 },
  { p: 0.32, v: 0.96 },
  { p: 0.64, v: 1.24 },
  { p: 1, v: 1.56 },
];

