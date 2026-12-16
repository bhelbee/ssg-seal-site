# SSG Seal site

Shelby's personal site: shareable resource lists (board prep, cyber), daily puzzles, and SSG Seal the mascot.

Plain HTML, CSS and JavaScript. No build step, no database, no logins.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home: SSG Seal, what the site is, links to everything |
| `/board/` | Board prep resource list (printable, has a QR code) |
| `/cyber/` | Getting into cyber resource list (printable, has a QR code) |
| `/about/` | About the site |
| `/play/bridge/` | Bridge, the daily word puzzle |

## Hosting

Served by Cloudflare Pages straight from this repo (build command: none, output directory: `/`).
`_headers` sets security headers. `404.html` is the not-found page.

## Common updates

- **Add or change a resource:** edit `board/index.html` or `cyber/index.html`. The pages are generated from `tools/build.py`; edit there and run `python3 tools/build.py .` to keep them in sync.
- **Add Bridge puzzles:** add rows to `play/bridge/bridges.js`.
- **QR codes:** after the domain is live, run `python3 tools/make-qr.py yourdomain.com`.

## Coming next

Decoded (daily cryptogram) and Hot Seat (timed board questions).
