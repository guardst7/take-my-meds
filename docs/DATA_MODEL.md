# Data model direction

Use an explicitly versioned IndexedDB schema with stable IDs and relationships for profiles, medication/treatment definitions and revisions, schedules, planned occurrences, actual administration events, corrections/voids, skipped records, and preferences. Apply explicit migrations without deleting records. Use transactions and idempotency keys to avoid partial writes and accidental duplicate submissions.

Historical events preserve the medication instructions and schedule context that applied then. Actual events are immutable; corrections and voids are additional linked records. Medication tracking database must remain separate from the temporary Gate 0 marker database.
