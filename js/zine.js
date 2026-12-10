// The zine look: torn paper edges, small seeded tilts and nudges, cut-out letter titles,
// and (on wide screens) shrinking the type until everything fits on one screen.
// Seeded, so it comes out the same on every visit.

import { seededRandom } from "./geometry.js";

const SEED = 20261210;
const PHONE = "(max-width: 760px)";

/* ---------- torn edges: a jagged clip-path polygon, set as --tear on each scrap ---------- */
// Jaggedness is in px (so it looks the same on big and small scraps); positions along the edge in %.
function tear(rand) {
  const depth = () => rand.between(0, 1) < 0.3 ? 1.5 : rand.between(4, 9); // some edges look scissor-cut
  const edge = (n, max) => {
    const pts = [];
    for (let i = 0; i <= n; i++) pts.push([(i / n) * 100, rand.between(0, max)]);
    return pts;
  };
  const [top, right, bottom, left] = [depth(), depth(), depth(), depth()];
  const pts = [
    ...edge(28, top).map(([p, d]) => `${p}% ${d}px`),
    ...edge(18, right).map(([p, d]) => `calc(100% - ${d}px) ${p}%`),
    ...edge(28, bottom).map(([p, d]) => `${100 - p}% calc(100% - ${d}px)`),
    ...edge(18, left).map(([p, d]) => `${d}px ${100 - p}%`),
  ];
  return `polygon(${pts.join(",")})`;
}

/* ---------- cut-out titles: each letter on its own little scrap, ransom-note style ---------- */
const FONTS = ["'Special Elite'", "'Archivo Black'", "'Abril Fatface'", "Georgia, serif", "'Courier New', monospace"];
const PAPERS = [
  ["#f4f1e8", "#1b1a18"], // white
  ["#1b1a18", "#f4f1e8"], // black
  ["#e3dcc8", "#1b1a18"], // newsprint
  ["#c9a77b", "#1b1a18"], // kraft
  ["var(--pop)", "#1b1a18"], // the one pop color
];

function cutout(h, rand) {
  const text = h.textContent.trim();
  h.setAttribute("aria-label", text);
  h.replaceChildren(
    ...[...text].map((ch) => {
      const s = document.createElement("span");
      s.setAttribute("aria-hidden", "true");
      if (ch === " ") return (s.className = "gap"), s;
      const [bg, ink] = PAPERS[Math.floor(rand.next() * PAPERS.length)];
      s.textContent = ch;
      s.style.cssText = [
        `font-family:${FONTS[Math.floor(rand.next() * FONTS.length)]}`,
        `background:${bg}`,
        `color:${ink}`,
        `--r:${rand.between(-8, 8).toFixed(1)}deg`,
        `--y:${rand.between(-0.08, 0.08).toFixed(2)}em`,
        `font-size:${rand.between(0.9, 1.15).toFixed(2)}em`,
        `text-transform:${rand.next() < 0.5 ? "uppercase" : "lowercase"}`,
      ].join(";");
      return s;
    }),
  );
}

/* ---------- fit on one screen (wide screens only): shrink the type until nothing scrolls ---------- */
const desk = () => document.querySelector(".desk");

export function refit() {
  const el = desk();
  if (!el) return;
  if (matchMedia(PHONE).matches) return el.style.removeProperty("--fs");
  let fs = Math.min(17, Math.max(11, innerWidth / 88));
  el.style.setProperty("--fs", `${fs}px`);
  while (fs > 10 && el.offsetHeight > innerHeight) { // offsetHeight ignores the tilts
    fs -= 0.5;
    el.style.setProperty("--fs", `${fs}px`);
  }
}

export function initZine() {
  const rand = seededRandom(SEED);
  for (const scrap of document.querySelectorAll(".scrap")) {
    scrap.style.setProperty("--tear", tear(rand));
    scrap.style.setProperty("--rot", `${rand.between(-2.5, 2.5).toFixed(2)}deg`);
    scrap.style.setProperty("--dx", `${rand.between(-0.9, 0.9).toFixed(2)}em`);
    scrap.style.setProperty("--dy", `${rand.between(-0.6, 0.6).toFixed(2)}em`);
    scrap.style.setProperty("--tape-x", `${rand.between(20, 70).toFixed(0)}%`);
    scrap.style.setProperty("--tape-rot", `${rand.between(-12, 12).toFixed(1)}deg`);
  }
  for (const photo of document.querySelectorAll(".photo")) {
    photo.style.setProperty("--rot", `${rand.between(-5, 5).toFixed(1)}deg`);
    photo.style.setProperty("--tape-rot", `${rand.between(-20, 20).toFixed(0)}deg`);
  }
  for (const h of document.querySelectorAll(".cutout")) cutout(h, rand);

  refit();
  let queued = false;
  addEventListener("resize", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => ((queued = false), refit()));
  });
}
