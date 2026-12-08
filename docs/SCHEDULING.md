# Scheduling semantics

Schedules generate planned occurrences; only an explicit administration record represents actual use. A past occurrence without administration or skip is unrecorded. Fixed schedules never shift when actual use is early or late. Actual entries may be retrospective and may differ from instructions.

At each occurrence, apply the latest treatment revision effective at that instant. Generate only when the revision is active, the occurrence instant is at or after `effectiveFrom`, and its schedule-zone local date is within inclusive `startDate`/`endDate`. A revision's schedule rows apply only to that revision. Occurrence key is `${scheduleId}:${plannedTime}` using UTC epoch milliseconds.

## Fixed wall time

Interpret configured `HH:mm` and Sunday-through-Saturday bitmask in the revision's IANA zone. Travel does not silently change the zone. When local time is repeated during autumn DST, use the earlier matching instant once. When it is skipped during spring DST, use the first valid local time after the gap once. Show the intended zone when it differs from the device zone.

## Fixed interval

Generate `anchorTime + n × intervalMinutes × 60,000` for integer `n ≥ 0`, within the display range and revision validity. It is elapsed time; DST and late/early actual entries do not move the anchor.

## Actual interval

For a revision with interval `i`, use the latest effective, nonvoid administration for the treatment. When that actual is at/after revision effectiveness, the next occurrence is `actualTime + i × 60,000`. When the prior actual predates the revision cutover, the first next occurrence is `effectiveFrom + i × 60,000`. When no actual exists, begin from the later of the explicit initial anchor and revision effective time. An overdue occurrence remains outstanding until an actual record, explicit skip, or schedule revision; a skip does not create a new administration-based anchor. Corrections and voids recalculate from current effective history. Do not invent actual events to move the anchor.

## As needed and restrictions

As-needed schedules create no automatic occurrences; permit deliberate recording and show the last actual event. User-entered restrictions support an informational comparison only. Minimum interval compares nearest effective nonvoid administrations before and after the proposed timestamp, including retrospective entries. Maximum quantity uses exact decimal addition for compatible units: rolling periods use elapsed hours ending at the proposed time; calendar-day periods use local day boundaries in the revision zone. Incompatible units or insufficient records make the comparison incomplete. Warnings explain the comparison and never prevent accurate event recording or recommend taking medication.

## Directions saved without a reminder schedule

A revision may have no schedule rows when the user saves label directions but does not have confirmed clock times or a matching schedule. This does not mean as-needed. It creates no planned occurrences, reminders, or skips. Actual use remains recordable from the medication list and appears as an unscheduled event in Today and History. Never convert a daily frequency such as “three times a day” into an interval or invented clock times.
