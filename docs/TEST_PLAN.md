# Test plan

Gate 0: build; serve at `/take-my-meds/`; validate manifest/icons; service worker registration; fresh and offline navigation; marker persistence across reload and update; incomplete update rollback; unrelated cache preservation; explicit update activation. Physical installation is verified only by owner on device.

Medication features: synthetic data only. Focus tests on schedule boundaries/time zones, actual-vs-planned separation, exact quantities, immutable correction chain, duplicate prevention, schema migration, backup validation and atomic restore, offline persistence, safe text rendering, and no network transmission. Run focused checks proportionate to each change; record actual results in HANDOFF.md.
