# Data model — schema v1

Database `take-my-meds-data` starts at schema version 1. The foundation marker remains in its separate database. Entity IDs are UUID strings; instants are UTC epoch milliseconds; dates are `YYYY-MM-DD`; wall times are `HH:mm`; time zones are IANA IDs; positive decimal quantities are canonical strings. Optional values are null unless omitted for a sparse index.

## Stores and keys

| Store / key | Fields and indexes | Relationships and constraints |
|---|---|---|
| `persons` / `personId` | `displayName`, `createdAt`, `updatedAt`, `isArchived`; nonunique `displayName` | Person 1:N treatments. Create `Myself` when empty; the owner can rename any profile without changing its ID or linked history. Archive preserves history. |
| `medications` / `medicationId` | nonempty `name`, optional `strength` and `dosageForm`, `createdAt`, `isArchived`; nonunique `name` | Shared product definitions. Strength/form do not imply dose. Substantive identity edits create a new definition. |
| `treatments` / `treatmentId` | `personId`, `kind` (`medication` / `activity`), `medicationId`, `activityName`, `createdAt`; indexes `personId`, `medicationId`, `[personId, medicationId]` | Required logical person FK. Medication requires medication FK and null activity; activity requires null medication and nonempty activity name. Never move a treatment between people. |
| `treatmentRevisions` / `revisionId` | `treatmentId`, positive `revisionNumber`, `effectiveFrom`, `isActive`, `quantity`, `quantityUnit`, `originalInstructions`, `notes`, optional `pharmacyName`, `prescriptionNumber`, `pharmacyPhone`, `startDate`, `endDate`, `timeZone`, `minimumIntervalMinutes`, `maximumQuantity`, `maximumQuantityUnit`, `limitPeriodType`, `limitPeriodHours`, `createdAt`; indexes `treatmentId`, unique `[treatmentId, revisionNumber]`, unique `[treatmentId, effectiveFrom]` | Immutable revision. Pharmacy references belong to this person's treatment, not the shared medication product, and are included in backups. Latest effective version applies at an instant. Edits add a revision and its complete schedule set, which may be empty. |
| `schedules` / `scheduleId` | `revisionId`, `type` (`fixedTime`, `fixedInterval`, `actualInterval`, `asNeeded`), `wallClockTime`, `daysOfWeek`, `intervalMinutes`, `anchorTime`, `createdAt`; indexes `revisionId`, `[revisionId, wallClockTime]` | Revision 0:N schedules. An empty set means directions are saved without a reminder schedule; it is distinct from `asNeeded`. Fixed times may have multiple rows; other types use one. Do not mix types or overlapping time/day occurrences. |
| `administrations` / `administrationId` | `revisionId`, `actualTime`, `actualTimeZone`, `actualOffsetMinutes`, `recordedAt`, `updatedAt`, `actualQuantity`, `quantityUnit`, `notes`, optional `scheduleId`, `plannedTime`, `occurrenceKey`, sparse `activeOccurrenceKey`, `status`, `correctionCount`, `submissionId`; indexes `revisionId`, `actualTime`, `[revisionId, actualTime]`, unique `submissionId`, unique sparse `activeOccurrenceKey` | Actual use only. Required revision FK. Optional schedule must belong to the revision; key is `${scheduleId}:${plannedTime}`. Medication requires positive actual quantity and unit; activity may omit them. Voids omit `activeOccurrenceKey`. |
| `administrationAudit` / `auditId` | `administrationId`, `operation` (`correction` / `void`), `changedAt`, `reason`, full `previousValues` and `newValues`; indexes `administrationId`, `[administrationId, changedAt]` | Append-only audit; each correction or void snapshot and update commit atomically. |
| `skippedOccurrences` / `skipId` | `scheduleId`, `plannedTime`, `occurrenceKey`, `recordedAt`, `reason`, `isRetracted`, `retractedAt`, sparse `activeOccurrenceKey`; indexes `scheduleId`, `plannedTime`, unique sparse `activeOccurrenceKey` | Skip is not administration. It cannot coexist with an active linked administration. Confirmed later use retracts the skip and creates administration atomically. |
| `preferences` / `key` | `value` | Validated settings only; no medication/event data. |

## Relationships

Person 1:N Treatment; Medication 1:N Treatment (or activity with no medication); Treatment 1:N Revision; Revision 1:N Schedule and Administration; Administration 1:N Audit; Schedule 1:N SkippedOccurrence.

## Transaction boundaries

- Create treatment: validate person/product; add a new product if needed, treatment, initial revision, and selected schedule set atomically. The schedule set may be empty.
- Revise treatment: deactivate prior active revision and add new revision plus its full schedules atomically; preserve all prior schedules and history.
- Record administration: validate treatment/person, time context, schedule/occurrence and submission; after confirmation, retract a matching skip and add administration atomically. Unique indexes prevent duplicate submissions and linked events.
- Correct/void: validate allowed fields, append full before/after snapshots, and update event atomically. Void removes sparse active-occurrence key.
- Skip: validate schedule, reject active administration, and add unique active skip atomically.
- Restore: validate all records and relationships before replacing every store in one transaction. Failure leaves existing records intact.

IndexedDB has no foreign keys, so operation functions enforce relationships; UI writes use these operations. Routine operations never delete audit history. Plans never imply use, and missing records remain unknown.
