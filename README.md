# ReelStreamer website

GitHub Pages publishes the static Dutch/English site and Dutch guide on pushes to main. Run locally with `python -m http.server 8000`.

The app repository's Website bijwerken workflow updates its public website-data branch on main pushes and release events. versie.js loads versie.json on page load. When the source revision differs from the bundled snapshot, the guide reads gids.json, loads screenshots from that revision and links to the generated PDF. GitHub caching may delay visibility. The bundled articles, images and PDF remain available if the feed is unreachable. No cross-repository credentials are required.

To retry publication, run Website bijwerken manually in ReelStreamer/ReelStreamer. To change the text or screenshots, edit web/src/views/documentatie there.
