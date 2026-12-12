# Frontend feedback and requests (#34, #35, #37, #38)

Use the single react-toastify container in `app/App.jsx` for success, error and info. Show success only after a checked response and a usable result. Inline form/list errors remain visible for recovery; never render raw server bodies or thrown internal error text.

Destructive actions use `components/ui/DeleteAction.jsx` and the existing `ConfirmDialog.jsx`. The target name and action are explicit; Cancel/Escape return focus before a request begins. Once confirmed, the action is pending and cannot be cancelled or repeated until the response arrives. Failures keep the record and dialog available for retry. Stable record ids are used rather than row positions. Deletes remain immediate after confirmation: delayed deletion/Undo (#36) is outside this batch.

Forms reuse `FormField.jsx` (input/select/textarea/group), `SubmitButton.jsx` and `hooks/useValidatedForm.js`. Validate on submit, focus the first invalid field, then update inline errors as it is corrected. Keep entries after a failed save, trim submitted text, disable fields while saving and guard duplicate submissions synchronously. Editing a different record or account starts a separate form; Cancel edit returns to a blank add form. Recommendations reuse the native dialog for entry and reload their list after saving.

Validation choices:
- Timetable slots recur weekly, so a weekday/time earlier in the current week remains valid. Keep the existing Monday–Sunday choices.
- Assignments and quiz reminders require a valid future local date **and time**, including when editing. Date/time field names and backend payloads are preserved.
- Names/subjects allow 160 characters; recommendation comments allow 2,000.
- Study files allow PDF, TXT, CSV, Word, PowerPoint, Excel, JPG/JPEG, PNG, GIF and WebP, up to 10 MB. Reject empty files and mismatched known MIME types; allow a missing/generic browser MIME when the extension is supported. The form states the policy and uses the native labelled file control. This is client-side validation; backend upload contracts remain unchanged.

All service requests use `lib/api.js`, built on `config.js`. `apiFetch` checks HTTP status and validates a cloned JSON body while timeout/cancellation remain active, then returns the original Response. `readJson`, `readList` and `readRecord` provide safe parsing/shape checks without changing successful payloads. API errors contain authored messages and status, never copied response bodies. Requests time out after 75 seconds because the free hosting server takes about a minute to wake; a shorter limit reported saves as failed while the server could still complete them (course loader retains 8 seconds, file uploads allow 90 seconds). No mutation is retried automatically.

`hooks/useRemoteList.js` supplies loading, error, empty and Retry states through `components/ui/ListFeedback.jsx`. It aborts obsolete loads, scopes state to the current account and ignores late responses. A fetch started before a successful local mutation is refreshed rather than overwriting that mutation. Home keeps its independent partial-failure handling; built-in course fallback remains available. Existing attendance endpoints/manual marking remain intact; automatic Activity (#48) and reminder opt-in (#47) are not implemented here.

Run `npm run lint`, `npm run build` and `node --test` in `frontend/`. Backend regression contracts remain `node --test tests/api-contract.test.js` in `backend/`.

Since #44, Timetable offers enrolled course titles plus Other/custom subject, accepts all seven days and orders saved slots Monday–Sunday then time. This extends the original recurring-slot choice without changing its payload or adding course ids to the backend.

Since #45, assignments optionally prefix the selected enrolled course as `Course: Assignment`, within the existing 160-character name limit. Repeated edits decode/re-encode one recognized prefix, and unmatched legacy text is retained. The table sorts actual local deadlines chronologically, shows icon/text due states and refreshes those states at minute/focus boundaries. Editing an overdue assignment still requires a valid future deadline, following the existing form validation policy.

Since #46, uploads use the checked `lib/apiUpload.js` XMLHttpRequest transport for real byte progress, through the existing upload service and multipart fields. At byte completion the UI explicitly waits for server saving; it reports success only after the saved record validates. Uploads retain the 90-second limit and safe HTTP/JSON/network/timeout/cancellation errors. Notes and files supports native click/keyboard choice and a real one-file drop area. Quiz reminders is the planner label; neither existing URL is renamed.
