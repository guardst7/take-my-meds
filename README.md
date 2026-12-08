# Take My Meds

Take My Meds is an offline-first personal medication and treatment tracker. It is an organizational tool, not a medical decision system. The current **0.0.1 foundation preview** checks the PWA shell, installation, release updates, and synthetic local persistence. Medication tracking is not implemented yet.

## Development

Requires Node.js 22 or newer. Run `npm run build`, then `npm run serve`; open `http://127.0.0.1:4173/take-my-meds/`. Or run `npm start` to build and serve. The local server mounts the app at the same `/take-my-meds/` subpath used by GitHub Pages.

## Privacy and data

The planned app has no account, backend, analytics, advertising, or external medication service. Records will remain in this browser's local storage unless explicitly exported. Browser storage can be cleared or evicted, and app data is origin-specific. Keep a backup when that feature is available. An exported file will contain personal medication information and is not encrypted by this app.

Background alarms cannot be promised when a PWA is closed. Use a phone alarm as a dependable interim reminder.

## License

Licensed under PolyForm Strict License 1.0.0 (SPDX `PolyForm-Strict-1.0.0`). The app is intended for permitted noncommercial use. Source viewing does not grant general rights to modify, redistribute, or commercially exploit it. See [LICENSE](LICENSE). Third-party notices will be documented if dependencies are introduced.

## Project map

See [GETTING_STARTED.md](GETTING_STARTED.md), [HANDOFF.md](HANDOFF.md), and the design documents under `docs/`. GitHub Pages deploys from `main` through `.github/workflows/pages.yml`.
