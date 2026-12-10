// Entry point: zine look (tears, tilts, cut-out titles) + the live bits.
// The NY time-of-day sky (js/sky.js) is off for now; README says how to bring it back.

import { initZine, refit } from "./zine.js";
import { initEmail, initLocal, loadListening, loadReading } from "./widgets.js";

initEmail();
initLocal();
initZine();
document.fonts.ready.then(refit); // type sizes change once the fonts arrive

// Spotify / Goodreads boxes stay hidden until they have something to show.
const show = (box) => {
  box.hidden = false;
  refit();
};
loadListening(show);
loadReading(show);
setInterval(() => document.visibilityState === "visible" && loadListening(show), 60_000);
