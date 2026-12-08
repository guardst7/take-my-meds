# Limitations

- Foreground reminders require the application to remain open and visible. A browser PWA cannot reliably deliver alarms while closed or suspended; use a phone alarm for dependable reminders.
- Records are stored in browser-managed IndexedDB on this device. Browser data can be cleared or evicted and device loss can remove records. Export and keep private backups.
- Backup JSON is not encrypted. The app does not claim encryption, regulatory certification, clinical validation, or that a comparison determines whether medication use is safe.
- Restriction comparisons use only entered records, compatible units, and explicitly entered limits. Missing history, unit differences, and external use can make them incomplete. They are informational and do not prevent recording an event.
- Data belongs to the exact origin (protocol, host, and path). Applications under the same origin share the browser origin security boundary.
- No cloud sync, OCR, external medication database, interaction analysis, or backend service is included.
