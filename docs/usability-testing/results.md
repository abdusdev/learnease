# Results and fix log

**Not conducted — all study data below are blank templates.** Capture manifests and automated audits are not evidence that five users completed the tasks. Replace blanks only with recorded observations from consented sessions. Do not report blank values as zero or successful.

Build/round/date: __________  Facilitator: __________  Participants attempted: ____ / 5

## Per-participant summary

U = unassisted success; A = assisted success; F = failure/stopped; NR = not run. Detailed times/paths/hints remain on the participant observation sheets.

| Participant | Device/viewport | T1 | T2 | T3 | T4 | T5 | SUS complete? | SUS score |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | | | | | | | | |
| P02 | | | | | | | | |
| P03 | | | | | | | | |
| P04 | | | | | | | | |
| P05 | | | | | | | | |

## Task analysis

| Task | Attempted n | U / A / F / NR | Median successful time | Observed errors / hints | Interpretation and limits |
| --- | --- | --- | --- | --- | --- |
| T1 Enrol | | | | | |
| T2 Lesson | | | | | |
| T3 Quiz | | | | | |
| T4 Deadline | | | | | |
| T5 Certificate | | | | | |

Complete SUS responses n: ____ / 5; scores: __________________; mean: ____; range: ____.

Include only complete-response scores in the mean. Keep failures, missing answers, prepared certificate state, simulated mobile devices, backend outages and assistance visible. Screenshot comparisons describe design changes, not measured performance improvement. A second round must identify its new build and participants separately.

## Severity and fix tracking

Use the observed impact plus frequency and recovery effort. **0** no usability problem; **1** cosmetic; **2** minor friction with a reasonable recovery; **3** major difficulty that needs help or substantial recovery; **4** task blocked or destructive error with no practical recovery. Assign severity after reviewing observations; it is not an automatic score or the GitHub P0/P1 priority.

| Finding | Participant/task evidence | Observed problem / expected behavior | Severity 0–4 and reason | Frequency n/attempted | Proposed fix | Issue/PR and owner | Retest task/build/result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F01 (pending observation) | | | | | | | |
| F02 (pending observation) | | | | | | | |
| F03 (pending observation) | | | | | | | |

Do not classify a hypothetical issue as a participant finding. For each fix, retain the before evidence, link the actual change and retest the affected task. Record whether the fix helped, failed or was not retested. Keep new work in a separately authorized issue/PR.

## Existing implementation changes available for review

These are code-review evidence, **not discoveries from this unrun study**: #34 unified feedback; #35 named delete confirmation; #37 corrective form validation/pending guards; #38 checked fetching and Retry; #39 contrast/focus/status labels; #40 skip link, headings, labels and targets. See [accessibility review](../accessibility-review.md), [frontend feedback](../frontend-feedback.md) and [HCI map](../hci-principles-map.md). Leave the observed-severity table blank until sessions occur.
