# mysite

Yana's personal site. **Unstyled for now** (no CSS): just the content, one `<section>` per
category (about, work, side projects, writing, art), while a new look gets designed. Plain
HTML/JS, no build step. Planned-but-not-built ideas: [`IDEAS.md`](IDEAS.md).

## Files
| | |
|---|---|
| `index.html` | All the content. |
| `js/main.js` | Starts the live bits. |
| `js/widgets.js` | Email copy, NYC time + weather, last played, currently reading. |
| `js/sky.js` | **Off for now.** The old time-of-day sky (see below). |
| `api/now-playing.js` | Vercel function: Spotify last played / listening now. |
| `api/reading.js` | Vercel function: Goodreads currently-reading shelf. |
| `tests/` | `npm test` (no network needed). |

## Editing content
Everything is in `index.html`. Links and projects are `<li>` items in each section's list; art pics
are `<img>`s wrapped in Instagram links (profile for now; swap in each post's link). Elements with
`js-…` classes are filled in by `js/widgets.js`, so keep those class names.

Earlier looks, if anything is worth borrowing: zine scraps at commit `8c49851`, the clusters + sky
version at `6ed2440`.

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
