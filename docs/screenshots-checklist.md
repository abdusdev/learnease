# Before/after screenshot checklist

Captured 12 December 2026. Before layouts come from the **untouched `baseline-v0` tag**, commit `b5223240418141ba2177b69323b60a96e38d57f4`, served from a temporary `git archive`. After layouts use implementation commit `651ac5a` on `issue-39-accessibility-evidence`. Full-page images use a 1280 × 1000 viewport unless marked 360px. The image height may exceed the viewport.

All captures use an isolated test account, controlled planner records and local course fixtures. The same assignment/slot names and dates make layout comparisons possible. Baseline course responses map the current curated dataset to its legacy `_id` field; the Java/C++ SVG responses are supplied by the capture fixture because those assets were added after the tag. These controlled responses avoid introducing broken images into the layout comparison; they are not historical database screenshots. Original baseline template claims remain visible only as historical evidence. See [before manifest](screenshots/baseline-v0/capture-manifest.json), [after manifest](screenshots/hci/capture-manifest.json) and [accessibility audit scope](accessibility-review.md). No human research results are implied.

## Eight paired screens

| Captured | Screen / route | Before (`baseline-v0`) | After | What to compare |
| --- | --- | --- | --- | --- |
| [x] | Home `/` | [home-1280.png](screenshots/baseline-v0/home-1280.png) | [home-1280.png](screenshots/accessibility/home-1280.png) | Primary action, clear learning steps, grouped next steps and reduced navigation load. |
| [x] | Courses `/courselist` | [courses-1280.png](screenshots/baseline-v0/courses-1280.png) | [courses-1280.png](screenshots/accessibility/courses-1280.png) | Search/filters/count, legible cards, meaningful headings and genuine metadata. |
| [x] | Java `/course-page/java-basics` | [course-detail-1280.png](screenshots/baseline-v0/course-detail-1280.png) | [course-detail.png](screenshots/hci/course-detail.png) | Honest course outline/outcomes, explicit enrolment state and labelled actions. |
| [x] | Timetable `/timetable` | [timetable-1280.png](screenshots/baseline-v0/timetable-1280.png) | [timetable.png](screenshots/hci/timetable.png) | Shared labelled fields, recurring weekday/time and stable row actions. |
| [x] | Assignments `/assignments` | [assignments-1280.png](screenshots/baseline-v0/assignments-1280.png) | [assignments.png](screenshots/hci/assignments.png) | Grouped form/table, date/time labels and consistent controls. |
| [x] | Planner reminders `/quizzes` | [reminders-1280.png](screenshots/baseline-v0/reminders-1280.png) | [reminders.png](screenshots/hci/reminders.png) | Labelled reminder entry and distinction from the course assessment. |
| [x] | Files `/uploads` | [files-1280.png](screenshots/baseline-v0/files-1280.png) | [files.png](screenshots/hci/files.png) | Real native chooser, visible type/size policy, descriptive preview and named delete. |
| [x] | Activity `/attendance` | [activity-1280.png](screenshots/baseline-v0/activity-1280.png) | [activity.png](screenshots/hci/activity.png) | Text/icon attendance states and clear summary. This remains manual attendance, not automatic study activity (#48). |

## New flow and state evidence

These features have no genuine equivalent in baseline-v0; **do not label another baseline route as their before screen**.

| Captured | Evidence | File |
| --- | --- | --- |
| [x] | My Learning with saved progress/Continue | [my-learning.png](screenshots/hci/my-learning.png) |
| [x] | In-app lesson, desktop and mobile | [lesson-1280.png](screenshots/accessibility/lesson-1280.png), [lesson-360.png](screenshots/accessibility/lesson-360.png) |
| [x] | Lesson state readable in greyscale | [lesson-greyscale.png](screenshots/hci/lesson-greyscale.png) |
| [x] | Course assessment, mobile and desktop | [quiz-360.png](screenshots/accessibility/quiz-360.png), [quiz-1280.png](screenshots/accessibility/quiz-1280.png) |
| [x] | Incomplete quiz validation and results | [quiz-validation.png](screenshots/hci/quiz-validation.png), [quiz-results.png](screenshots/hci/quiz-results.png) |
| [x] | Locked and earned certificate | [certificate-locked.png](screenshots/hci/certificate-locked.png), [certificate-earned.png](screenshots/hci/certificate-earned.png) |
| [x] | Validation, named confirmation and failed-load recovery | [assignment-validation.png](screenshots/hci/assignment-validation.png), [delete-confirmation.png](screenshots/hci/delete-confirmation.png), [fetch-recovery.png](screenshots/hci/fetch-recovery.png) |
| [x] | Mobile navigation and course search | [mobile-navigation.png](screenshots/hci/mobile-navigation.png), [course-search.png](screenshots/hci/course-search.png) |
| [x] | Lighthouse snapshot accessibility reports: Home/Courses/Lesson/Quiz | [Audit summary and report images](accessibility-review.md#recorded-evidence) |
| [ ] | Actual participant observations / retest comparisons | Collect with consent after running [the test kit](usability-testing/README.md); none have been fabricated. |

## Recapture procedure

1. Record `git rev-parse baseline-v0` and the after commit. Export the baseline with `git archive baseline-v0`; install its locked frontend dependencies in that isolated directory. Serve baseline and current frontend on separate local ports. Do not patch baseline files to resemble the new UI.
2. Use separate browser profiles, matching viewport, zoom, local timezone and test-fixture data. Isolate Clerk and API/video responses if using automated capture; log every substitution. For live screenshots, identify the test account only and redact private information before committing.
3. Open the eight exact routes above; wait for requests and fonts/images to settle. Capture full-page PNGs without adding fabricated widgets or editing the UI. New routes absent from baseline are documented as new.
4. Capture the new flow's actual states by enrolling, completing, submitting, validating, cancelling a delete and blocking/retrying a list request. Label scripted seed data as fixture data. Do not convert those interactions into invented human metrics.
5. Update the manifests, linked filenames and HCI map together. Compare at the same width; retain separate 360px evidence for mobile. Check image legibility and page overflow before using the screenshots in the report.

## Planner update (#43–#45)

The original paired captures above retain their recorded implementation commit. New [Planner course-link evidence](planner-course-links.md) shows the merged-shell evolution, seven-day/course subject choices and optional-course/deadline states at 360px and 1280px. Its separate capture manifest identifies isolated data and clock settings.

## Learning and recovery update (#48, #46, #21, #36)

[Current Activity, Notes/files, My Learning and Undo evidence](learning-planner-recovery.md) records the new automatic activity and recovery behavior at 360px and 1280px. Older manual-attendance and immediate-delete images above remain historical captures tied to their recorded source commits. These new images are fixture checks, not participant observations.
