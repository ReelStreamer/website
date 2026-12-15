# ReelStreamer product website

A small, responsive, bilingual product website for ReelStreamer. It is plain HTML, CSS and JavaScript with no backend, build step, analytics, or runtime dependencies. The page itself is stateless and can be served as static files.

## Run locally

Open `index.html` in a browser, or start a static server from this directory:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## GitHub Pages

The included GitHub Actions workflow publishes the site from the `main` branch to GitHub Pages. No server, API, secrets, or database are needed. Enable Pages in the repository settings and select **GitHub Actions** as the build and deployment source.

## Content

- Change Dutch and English page copy in `index.html` using `data-nl` and `data-en` attributes.
- Change colors, layout, and responsive rules in `styles.css`.
- Change language switching and the mobile menu in `script.js`.
- Release and documentation links point to the main [ReelStreamer repository](https://github.com/ReelStreamer/ReelStreamer).
