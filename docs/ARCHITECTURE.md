# Architecture

Take My Meds is a static, offline-first PWA built from HTML, CSS, and JavaScript ES modules. IndexedDB stores all personal records. Existing Node tooling produces a complete release and precache; GitHub Pages hosts it beneath `/take-my-meds/`.

There is no backend, account, cloud store, analytics, tracking, advertising, or external medication service. The foundation marker is kept in its separate database. Application data uses `take-my-meds-data` and is never cleared by a PWA update.

## Runtime modules

- `database.js`: schema v1, object stores, indexes, and opening the database.
- `domain.js`: field and relationship validation, decimal arithmetic, revision selection, and backup validation.
- `schedule.js`: local-zone conversion, occurrence generation, DST resolution, and occurrence keys.
- `operations.js`: transaction-only profile, treatment, administration, correction, skip, and archive writes.
- `backup.js`: consistent export and atomic full replacement restore.
- `app.js`: UI rendering and interactions; all writes go through operations.
- `sw.template.js`: existing install, offline, cache update, and explicit activation lifecycle.

The build discovers source assets recursively, rewrites module URLs with the release hash, and precaches all runtime modules. IndexedDB lifetime is independent from service-worker cache lifetime.

## Data boundaries

Scheduled occurrences are derived views, never stored as administrations. Actual records are append-correctable through audit snapshots. Tests use synthetic data only. User input is escaped before insertion into HTML; no personal data is transmitted.
