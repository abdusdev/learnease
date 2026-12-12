# Facilitator test plan

## Purpose and sample

Run a formative study with **five distinct students**, identified only as P01–P05. Include a mix of coding experience and mobile/desktop familiarity; record experience rather than assuming it. Evaluate whether students can start Java, study a lesson, submit a quiz, find a deadline and obtain an eligible certificate. This small study identifies problems; it does not establish population-wide performance.

Allow about 25–35 minutes per session: introduction/setup 5 minutes, tasks 15–20 minutes, SUS 2–3 minutes and debrief 3–5 minutes. Record the date, exact commit/PR, browser, viewport, device, input method and backend availability. Use one build throughout a round. If a change is made, record a new round and do not silently pool the results.

## Setup before each participant

1. Follow the root README. Use a dedicated test account and a fresh browser profile per participant. Check Clerk sign-in, the course loader, Java lessons, quiz and printing. Do not record passwords, verification codes or personal account screens. Ask permission before recording screen/audio; written observations are sufficient.
2. Use 1280px desktop for P01–P03 and 360px mobile for P04–P05, unless actual devices differ; record the real dimensions/input and any accessibility settings. Do not describe desktop emulation as a physical mobile device. Offer the participant's usual input method. Run an additional keyboard-only check separately from timed tasks if needed.
3. Begin at Home, signed in, with **no Java enrolment or quiz draft** in this test profile. Do not clear a real user's browser data. In Assignments, prepare a clearly labelled test deadline due tomorrow at 18:00 local time and a second one later in the week. Verify the future date at session time; do not rely on screenshot fixture dates from 2030.
4. Confirm the backend is reachable before timing the deadline task. If unavailable, record the infrastructure failure and use a labelled isolated test environment or reschedule; do not turn an unavailable backend into a successful participant task. Record which data source was used.
5. Prepare T5 separately: after T3, use the facilitator-only local setup below if the participant has not naturally met certificate requirements. This avoids making a short interface study require hours of videos or a passing Java knowledge test. Record the prepared state explicitly. T5 measures finding/printing an eligible certificate, not learning achievement or actual course completion.

### Local development setup for the certificate task

Use this only in a dedicated local Vite test session. After T3, note the real task outcome, then open DevTools and run the following with the **test account's Clerk id**. This calls the existing browser store; it does not write to the backend or add a product feature. Close DevTools and return to My Learning before T5. Never use this on a real student account or count it as participant performance.

```js
const testUserId = "REPLACE_WITH_THIS_TEST_ACCOUNT_ID";
const store = await import("/src/lib/learningStore.js");
const { courses } = await import("/src/data/courses.js");
const java = courses.find((course) => course.id === "java-basics");
if (!java || testUserId === "REPLACE_WITH_THIS_TEST_ACCOUNT_ID") throw new Error("Set the test account id first.");
const outcomes = [store.enrol(testUserId, java.id)];
for (const chapter of java.courseContent) {
  for (const lesson of chapter.chapterContent) outcomes.push(store.markComplete(testUserId, java.id, lesson.lectureId));
}
outcomes.push(store.saveQuiz(testUserId, java.id, 80));
if (outcomes.some((result) => !result.ok)) throw new Error("Preparation failed; inspect the local storage feedback.");
```

Do not save a certificate issuance timestamp during setup; T5 should exercise the real issuance/view path. For a later study round, start another dedicated profile rather than deleting arbitrary storage keys. The setup snippet depends on the development module paths and is not a production console instruction.

## Introduction to read aloud

“We are testing LearnEase, not you. Please say what you are looking for and what you expect to happen. Try each task as you normally would. You may stop or skip any task. I will mostly watch; if something is unclear, tell me what you would try. Your notes will use a participant number.”

Obtain consent for participation and separately for any recording. Do not coach or explain the design first. Keep the success criteria below on the facilitator sheet. Start a timer when the participant finishes reading the prompt; stop at success, abandonment or the limit. Count deliberate clicks/taps/Enter activations consistently; do not count every typed character. Record backtracks, validation messages, wrong destinations, requests for help and exact short quotes.

## Tasks and success criteria

| Task | Participant prompt (no navigation hints) | Facilitator success evidence | Limit |
| --- | --- | --- | --- |
| T1 Enrol in Java | “You want to learn Java. Find an appropriate Java course and join it.” | Opens Java, not JavaScript; enrolment is acknowledged and Java appears in My Learning. Start from Home with a signed-in unenrolled test account. | 3 min |
| T2 Complete one lesson | “Start the Java course, study the first lesson briefly, and record that you finished it.” | Opens the in-app player, finds playback or its external fallback and chooses Mark as complete; progress becomes 1 of 6 and Done is visible. For this interface study a short playback check is sufficient; no learning gain is inferred. | 4 min |
| T3 Take the quiz | “Try the Java practice quiz, submit your answers, and tell me how you did and what you would review.” | Finds the actual course quiz, answers all five questions, submits and correctly interprets the attempt score/pass state and answer review. Passing is not required for task success. A planner reminder is not the assessment. | 5 min |
| T4 Find next deadline | “Find your next assignment deadline and tell me the assignment name, date and time.” | Correctly identifies the earliest future seeded assignment and its local date/time, from Home or Planner. Record their chosen path; do not require a specific one. | 3 min |
| T5 Get certificate | “Your Java requirements are now complete. Find your certificate and prepare it for saving as a PDF.” | With eligible test data, finds View certificate, verifies course/name, opens Print / Save as PDF and sees a document without navigation/controls. Cancel the print dialog after observation if no file is needed. Record whether preparation was used. | 3 min |

Outcome codes: **U** = success without task-specific help; **A** = success after a hint; **F** = unsuccessful/stopped; **NR** = not run. Record time for failures until they stop; keep it separate from successful completion times. If more than 30 seconds pass without an action, a neutral “What are you looking for?” is allowed and logged. A location/action hint changes U to A. At the limit, stop timing and offer help so the session can continue. Keep failed tasks visible in the report.

Before the first task, do not show the screenshot checklist, source code or desired path. Between tasks, allow the participant to choose their own route unless a documented setup reset is required. Do not teach answers to the knowledge quiz. Give SUS before the debrief and before discussing fixes.

## Debrief and analysis

Ask: “What was easiest?”, “Where did you hesitate?”, “What did you expect instead?” and “What would you change first?” Ask whether the participant could find the same actions on return; treat that answer as perceived memorability, not a retention test. A real later-session repeat would be needed to measure memorability.

For each task report U/A/F/NR counts out of the number actually attempted, plus individual times, errors, hints and paths. Summarize successful-task median times separately; do not claim a fabricated before/after improvement from screenshots. Calculate SUS for complete ten-item responses, retain individual scores and show the number of complete respondents. Explain the small sample and any fixture/setup/infrastructure effects. Use the severity/fix table in results.md to prioritize observed barriers and retest the same task after an actual fix.
