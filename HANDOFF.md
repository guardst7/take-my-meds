# Take My Meds handoff

Updated December 8, 2026.

## Profile creation correction

Release 0.1.9 tracks whether the profile dialog is explicitly in add or rename mode instead of deciding from a hidden form field that can retain stale state. Add profile therefore creates and selects a separate profile; rename continues to retain the existing person ID and linked records.

Verification for release 0.1.9: `node --check src/app.js` passed; `node --test tests/*.test.js` passed 23/23; `npm.cmd run build` passed once with hash `76259769771139c8` and 13 offline assets; `git diff --check` passed. This focused correction uses explicit add/rename dialog state; no browser device check was performed.

## Release status

Gate 0 is complete and owner-approved. The owner verified release 0.0.3 updated the installed PWA on a physical device and preserved its synthetic marker. This implementation uses the corrected architecture approved in the supplied planning document. Release 0.1.0 is the first usable UAT release.

## Included

- Default personal profile, additional family profiles, profile switching and archiving.
- Medication and treatment activity entries, instructions, notes, product reuse, and effective-dated revisions.
- Fixed local times, elapsed fixed intervals, intervals after actual use, weekday selection, time-zone handling, and as-needed entries.
- Today plan, actual record entry including retrospective events, skip, correction with reason and before/after audit, void, and filtered history.
- Informational minimum-interval and entered quantity-limit comparisons.
- IndexedDB persistence, validated JSON export and atomic full replacement restore.
- Foreground visual reminders and optional brief sound; no background alarm guarantee.
- Offline PWA shell and update flow retained. The application records use separately from planned occurrences.

## Verification

- `node --check src/app.js` and `node --check src/operations.js`: passed.
- `node --test tests/*.test.js`: 15 passed, 0 failed, including exact decimal limits, interval behavior, DST gap/fold handling, timezone day bounds, and backup relationship validation.
- Browser IndexedDB integration harness in `tests/browser-integration.html`: 10 passed, 0 failed, including profile isolation, duplicate prevention, transactional skip/correction/void, backup restore, invalid restore preservation, and rollback on forced multi-store failure. The harness used synthetic data on an isolated localhost origin.
- `npm.cmd run build`: passed once for release 0.1.0; generated release hash `9cf32471f7e2d124` and included 11 offline assets.
- Physical-device UAT for 0.1.0, installed update behavior, and live GitHub Pages deployment are owner checks after publication.

## Known limitations

- Reminders require the app to be open and visible; closed-app alarms are not supported reliably.
- Backups are unencrypted and contain personal data; browser storage may be cleared or evicted.
- Timing and quantity comparisons only use entered records and compatible units; they are informational and do not assess safety.
- No OCR, cloud synchronization, external medication database, or medical advice.

## Publication

Release `0.1.0` was committed as `a18e2aa6e3fe4c1eb678c486783a0a2c75f4cb5e` and pushed successfully to `origin/main` on December 7, 2026. The push triggers the existing GitHub Pages workflow. Owner verification of deployed Pages and the installed 0.1.0 update remains pending.

## Mobile install and layout update

Release `0.1.1` hides the install action when running in standalone installed display mode (including iOS `navigator.standalone`) and recalculates visibility when display mode changes. Normal browser tabs retain the install prompt and focused help fallback. The phone layout now uses a compact header, profile card, touch-sized bottom navigation, denser cards, responsive actions, and viewport-safe dialog spacing. The Motorola G Power 2025 / Brave installed app has not yet been physically rechecked; owner UAT is pending.

`node --check src/app.js` passed; `node --test tests/*.test.js` passed 18/18, including tests for standalone display detection, iOS standalone fallback, and ordinary browser tabs. `npm.cmd run build` passed once for 0.1.1 with release hash `643bb6c2de2e375b` and 12 offline assets. `git diff --check` passed. Physical Motorola G Power 2025 / Brave verification is still pending after publication.

## Prescription label terminology

Release 0.1.2 updates medication-entry labels and inline examples to map product name, printed strength, form, amount/unit per use, and pharmacy directions to the bottle. It explains that verbatim directions are stored separately from the app schedule, and renames date and restriction fields in plain language. No data model or schedule behavior changed. `node --check src/app.js` passed; `node --test tests/*.test.js` passed 18/18; `npm.cmd run build` passed once with hash `29014db41af440e0` and 12 offline assets; `git diff --check` passed. Physical phone review remains with the owner.

## Profile selector cleanup

Release 0.1.8 removes the separate single-profile name display. The Profile selector now stays visible for one or multiple profiles, so the selected profile name appears once, inside the selector.

Verification for release 0.1.8: `node --check src/app.js` and `node --check src/operations.js` passed; `node --test tests/*.test.js` passed 23/23; `npm.cmd run build` passed once with hash `24dd0ef255952bb6` and 13 offline assets; `git diff --check` passed. The change only removes the duplicate profile label; no phone-specific visual verification was performed.

## Profile personalization

Verification for release 0.1.7: `node --check src/app.js` and `node --check src/operations.js` passed; `node --test tests/*.test.js` passed 23/23; `npm.cmd run build` passed once with hash `851e5e94dbe71867` and 13 offline assets; `git diff --check` passed.

Release 0.1.7 makes the starter profile and any other profile renameable from Settings > Profiles. Rename changes only the display name; it preserves the person ID and linked treatment/history records. The profile copy now explains that each profile stores a separate person's records. Build and verification results are recorded after the release build.

## Automatic update checks

Verification for release 0.1.6: `node --check src/app.js` passed; `node --test tests/*.test.js` passed 23/23; `npm.cmd run build` passed once with hash `d3a2cc9391337c8f` and 13 offline assets; `git diff --check` passed.

Release 0.1.6 removes the redundant manual Check for updates button. The startup/online automatic check remains, and Install update appears when a complete update is ready. Build and verification results are recorded after the release build.

Verification for release 0.1.5: `node --check src/app.js` and `node --check src/update-check.js` passed; `node --test tests/*.test.js` passed 23/23, including offline skip, online check, and waiting-update behavior; `npm.cmd run build` passed with hash `2a5027600293ea05` and 13 offline assets; `git diff --check` passed. Live phone update behavior remains for owner UAT.

Release 0.1.5 starts a non-blocking service worker update check after registration when online, retries when connectivity returns, and reports a non-blocking offline/failure status while continuing on the current cached app. A complete update still uses the existing explicit Install update action. Build and verification results are recorded after the release build.

## Pharmacy reference fields

Verification for release 0.1.4: `node --check src/app.js` and `node --check src/operations.js` passed; `node --test tests/*.test.js` passed 20/20, including optional pharmacy reference field validation; `npm.cmd run build` passed once with hash `12a65798941132de` and 12 offline assets; `git diff --check` passed. Physical mobile review remains with the owner.

Release 0.1.4 adds optional pharmacy name, prescription (Rx) number, and pharmacy phone fields to each medication treatment revision. These fields are profile/treatment-specific rather than part of the shared medication definition, display on the medication card, and are carried through existing backup/export. Phone links are rendered as `tel:` only for validated numeric phone values. No database schema migration is needed. Build and verification results are recorded after the release build.

## Medication with no confirmed reminder times

Verification for release 0.1.3: `node --check src/app.js` and `node --check src/operations.js` passed; `node --test tests/*.test.js` passed 19/19, including validation that an empty schedule set is distinct from As needed; `npm.cmd run build` passed once with hash `126a686055b98384` and 12 offline assets; `git diff --check` passed. The browser IndexedDB integration harness was not rerun for this option.

Release 0.1.3 adds a distinct “Save directions only (no reminder times)” choice, selected by default. A treatment may have zero schedule rows; this differs from As needed and creates no reminders or planned occurrences. Actual use can still be recorded from the medication list and Today. Fixed-time validation now identifies the Times or Days field and explains that a frequency alone does not provide clock times. No medication interval or times are inferred. Build and verification results are recorded after the release build.
