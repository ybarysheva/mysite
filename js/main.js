// Entry point: the live bits (email copy, NYC time + weather, last played, currently reading).
// The NY time-of-day sky (js/sky.js) is off for now; README says how to bring it back.

import { initEmail, initLocal, loadListening, loadReading } from "./widgets.js";

initEmail();
initLocal();

// Spotify / Goodreads blocks stay hidden until they have something to show.
const show = (box) => (box.hidden = false);
loadListening(show);
loadReading(show);
setInterval(() => document.visibilityState === "visible" && loadListening(show), 60_000);
