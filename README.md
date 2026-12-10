# mysite

Yana's personal site, zine style: each category is a torn paper scrap (different papers, tape,
cut-out letter titles) on a photocopy-grey table. Desktop: a collage that fits one screen. Phones:
one column, scraps a bit tilted and nudged. Plain HTML/CSS/JS, no build step. Planned-but-not-built
ideas: [`IDEAS.md`](IDEAS.md).

## Files
| | |
|---|---|
| `index.html` | All the content. |
| `styles.css` | Look and feel (pop color + papers at the top, then one section per part). |
| `js/main.js` | Starts everything. |
| `js/zine.js` | Torn edges, tilts, cut-out titles, shrinking the type to fit one screen. |
| `js/geometry.js` | Seeded random numbers (same look every visit). |
| `js/widgets.js` | Email copy, NYC time + weather, last played, currently reading. |
| `js/sky.js` | **Off for now.** The old time-of-day sky (see below). |
| `api/now-playing.js` | Vercel function: Spotify last played / listening now. |
| `api/reading.js` | Vercel function: Goodreads currently-reading shelf. |
| `tests/` | `npm test` (no network needed). |

## Editing content
Each category is one `<article class="scrap scrap--work">`. Its title is `<h2 class="cutout">`
(the letters get cut out automatically).
- **New link:** add an `<a>` inside the scrap's `<p class="links">`.
- **Project / writing piece:** copy an `<li>` in `<ul class="entries">` (link + one sentence).
- **Art:** each pic is an `<a class="photo">` with an `<img>` inside `.photos` (link is the
  Instagram profile for now; swap in each post's link).
- **New category:** add an `<article class="scrap scrap--…">`, give it a paper (`--paper`) and a
  spot in `grid-template-areas` in `styles.css`.
- **Different random look:** change `SEED` in `js/zine.js`.

## Sky (off for now: `js/sky.js`)
The old background followed the real sky over New York (sun color, light/dark, stars, the moon).
To bring it back: load `js/sky.js` in `<head>` again, add `<div class="sky"></div>` to the body, and
restore the sky + light/dark CSS from `git show 6ed2440:styles.css`. Weather already calls
`window.sky?.setClouds`, so clouds work again once it's loaded.

## Live bits (`js/widgets.js`)
- **Email:** stored reversed in the HTML and only assembled on hover/click; clicking copies it.
- **Time + weather:** New York, from Open-Meteo (no key). Change `PLACE` to move it.
- **Last played** (Spotify, `api/now-playing.js`): needs `SPOTIFY_CLIENT_ID`,
  `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` in Vercel (Spotify Premium required). To redo the
  token: `git checkout 6e90606 -- api/spotify-setup.js`, deploy, open `/api/spotify-setup`, copy the
  token into Vercel, redeploy, delete the page again.
- **Currently reading** (Goodreads, `api/reading.js`): reads her shelf (member 4844438);
  `/api/reading?debug=1` shows what Goodreads returned.
- Each hides itself if its service doesn't answer.

## Run locally
```bash
python3 -m http.server 8000
```
then open http://localhost:8000 (the `/api` boxes need Vercel, so they stay hidden locally).

## Deploy
Vercel, no framework, no build command.
