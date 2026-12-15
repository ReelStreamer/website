# ReelStreamer product website

A small, responsive, bilingual product website for ReelStreamer. It is plain HTML, CSS and JavaScript with no backend, build step, analytics, or runtime dependencies. The page itself is stateless and can be served as static files.

## Run locally

Open `index.html` in a browser, or start a static server from this directory:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## GitHub Pages

The site is live at <https://reelstreamer.github.io/website/>. Every push to `main` deploys the static files through GitHub Actions. No app server, API, secrets, or database are needed for the website.

## Content

- Change Dutch and English page copy in `index.html` using `data-nl` and `data-en` attributes.
- Change colors, layout, and responsive rules in `styles.css`.
- Change language switching and the mobile menu in `script.js`.
- Release and documentation links point to the main [ReelStreamer repository](https://github.com/ReelStreamer/ReelStreamer).
