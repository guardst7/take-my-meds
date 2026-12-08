# Product design and interaction

Use the existing restrained green theme, mobile-first layout, clear focus, readable text, large touch targets, and persistent bottom navigation: Today, Medications, History, Settings. Keep the selected person visible; with one person, show the name without requiring a selection. No horizontal scrolling at phone widths.

## Today

Default screen, with active profile and current date. Show earlier unrecorded occurrences, current/upcoming occurrences, recorded administrations, and overdue outstanding actual-interval occurrences in chronological sections. Cards show name, product strength, intended quantity/unit, planned time, original instructions, and a Record actual use or Record completed action with Skip. Recorded cards separately show actual time and quantity. Include a way to record as-needed and unscheduled use. Missing entries remain unknown.

Foreground reminders refresh on load, foreground return, profile/treatment/event changes, and at least once a visible minute. Visual due/overdue indicators are primary; any sound must be an explicit preference and de-duplicated per occurrence per session. Do not promise closed-app alarms.

## Medications

Show active treatments for selected profile with product/activity name, strength, intended quantity, schedule summary, and latest actual event. Provide add, detail, edit, record, deactivate, and inactive views. One form progressively shows medication/activity-specific fields, product details, quantity, instructions/notes, treatment date range, time zone, schedule type and parameters, and entered restrictions. Revisions preserve past instructions and events.

## Administration form

Display profile, name/strength, planned time when linked, original instructions, actual quantity/unit, local actual date/time defaulting to now, optional notes, and relevant factual restriction comparisons. Provide Save record and Cancel. Prevent repeated submission. Retain entered values after a failure. Only report success after transaction commit.

## History

Reverse chronological actual events grouped by local date, with profile/date filters. Normal view shows one effective event with name, actual time, actual quantity, and correction indicator. Details show person, revision/instructions, planned time, actual values, notes, recorded time, and correction audit. Provide Correct and Void. Show voided records and skipped occurrences only when requested, and clearly distinguish them from active actual events.

## Settings and failure states

Settings include profile management, version, offline readiness, update/apply actions, install help, backup/restore, reminder preference, privacy and limitations. Backup replacement requires a validated summary and explicit confirmation. Errors distinguish database unavailable, save failure, invalid backup, and failed update. Empty states explain how to begin without implying no medication use. User-entered text is rendered safely.
