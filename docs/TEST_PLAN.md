# Acceptance test plan

Use deterministic synthetic fixtures only. Verify an affected layer plus its integration; a build alone does not establish functional completion.

## Database and records

- Create default and additional profiles; create one medication used by two treatments and verify the product is not duplicated.
- Create multiple fixed-time rows, record multiple actual events, and confirm counts and linked keys.
- Reject invalid profile/product/revision/schedule relationships; cross-profile write; duplicate submission; duplicate active occurrence.
- Force a multi-store operation failure and verify atomic rollback.
- Record retroactively; correct and void while preserving audit snapshots; verify voided events do not count in scheduling or comparisons.
- Revise schedules/instructions and confirm old events retain their revision context.
- Verify skip is distinct from administration and confirmed retraction is atomic.

## Scheduling and restrictions

- Multiple daily times and selected weekdays; start/end inclusivity; revision cutover and historical revision application.
- Fixed time unaffected by late use; elapsed intervals across midnight; actual interval recalculation after use/correction/void and across revision cutover; as-needed has no automatic occurrence.
- Spring DST gap and fall DST fold; configured zone differing from device zone; zone-local Today boundaries.
- Minimum interval with retrospective times; exact decimal max quantity; rolling-hour and calendar-day windows; incompatible units/incomplete data; warning remains informational.

## Backup, UI, and PWA integration

- Export/restore round trip; unsupported schema, invalid relationships, duplicate keys, and schedule conflicts rejected; failed restore preserves prior DB.
- Browser flow: add, display plan, record actual event, view/correct history, revise schedule without changing prior history, switch profiles without leakage, reload for persistence.
- Verify mobile-width accessibility and labels, safe text rendering, foreground updates/reminders, offline startup after initial cache, no data transmission, and service-worker update preserving IndexedDB.
- Verify every runtime module appears in generated release precache.

Record exact commands, outcomes, and any physical-device-only checks in `HANDOFF.md`.
