// Randomness helper used by the zine layout.

/** Deterministic random numbers, so the layout comes out the same every visit. */
export function seededRandom(seed) {
  let s = seed >>> 0;
  const next = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  return { next, between: (a, b) => a + next() * (b - a) };
}
