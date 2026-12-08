# Implementation sequence

1. Replace insufficient design notes with the approved schema, schedule semantics, screen behavior, architecture, and acceptance plan.
2. Implement schema v1 and transaction-only operations with logical foreign-key and uniqueness checks.
3. Implement exact decimal rules, schedule generation, revision/date applicability, and informational restriction comparisons.
4. Implement default/additional profiles and medication/activity management with immutable treatment revisions.
5. Implement actual use capture, retrospective records, history, correction/void audit, and skip/retraction.
6. Complete Today, Medications, History, Settings, responsive/accessibility states, and foreground reminders.
7. Implement versioned backup export and validated atomic full replacement restore.
8. Verify domain, IndexedDB, browser workflows, offline, and release-cache integration with synthetic records.
9. Update handoff, release as 0.1.0, run release build, commit to `main`, and push for the existing Pages workflow.

Do not add OCR, cloud sync, external medication catalogues, interaction analysis, or backend reminders. Preserve the verified static PWA and do not add framework, ORM, or other dependency where browser-native features suffice.
