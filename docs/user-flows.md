# User flows

Issue #54. These Mermaid diagrams render directly on GitHub. Solid student paths describe existing behavior; the Planner wrapper/course selection is the addition in this batch. Teacher authoring is explicitly proposed and is not claimed as built. Routes and modules are indexed in [module-map.md](module-map.md); layout sketches are in [wireframes.md](wireframes.md).

## Student — implemented learning flow

```mermaid
flowchart TD
    Home[Home] --> Catalogue[Browse and filter courses]
    Catalogue --> Detail[Open course details]
    Detail --> Auth{Signed in?}
    Auth -->|No| Signin[Clerk sign-in or sign-up]
    Signin --> Detail
    Auth -->|Yes| Enrol[Enrol in course]
    Enrol --> Saved{Browser save succeeds?}
    Saved -->|No| Recovery[Explain failure and retry storage]
    Recovery --> Enrol
    Saved -->|Yes| Learning[My Learning and Continue]
    Learning --> Player[Open saved or next unfinished lesson]
    Player --> Playback{Video available?}
    Playback -->|No| Fallback[Retry embed or open YouTube]
    Fallback --> Complete[Mark lesson complete or undo]
    Playback -->|Yes| Complete
    Complete --> More{More lessons?}
    More -->|Yes| Player
    More -->|No| Quiz[Take course quiz]
    Detail --> Quiz
    Quiz --> Answers{All questions answered?}
    Answers -->|No| Missing[Show missing questions and focus first]
    Missing --> Quiz
    Answers -->|Yes| Results[Grade and save best score]
    Results --> Review[Review explanations or retry]
    Review --> Quiz
    Results --> Eligible{All lessons complete and saved score at least 60 percent?}
    Eligible -->|No| Locked[Show exact certificate requirements]
    Locked --> Player
    Locked --> Quiz
    Eligible -->|Yes| Certificate[Save first-view date and prepare certificate]
    Certificate --> Print[Print or Save as PDF]
    Print --> Return[Return to course or My Learning]
```

Quiz entry requires enrolment and published questions, but not lesson completion. Teacher courses without questions show Quiz unavailable instead of an invented quiz. Every browser-store mutation can fail and must remain visibly unsaved with recovery. Leaving a quiz draft or unsaved result has confirmation; Cancel/Stay keeps the current work. A course or lesson that cannot be found offers a real recovery link. The diagram summarizes those shared gates rather than duplicating every error branch.

## Teacher — proposed authoring flow, not implemented

```mermaid
flowchart TD
    Start[Teacher intent: publish a coding course] -.-> Login[Sign in]
    Login -.-> Role[Proposed role selection - issue 49]
    Role -.-> Form[Proposed course title description image and chapters - issue 50]
    Form -.-> Lesson[Add named lessons with valid YouTube links]
    Lesson -.-> Validate{Fields and links valid?}
    Validate -.->|No| Correct[Show corrective errors and retain draft]
    Correct -.-> Form
    Validate -.->|Yes| Publish[Proposed publish request - issue 51]
    Publish -.-> Outcome{Server save succeeds?}
    Outcome -.->|No| Retry[Retain entries and retry]
    Retry -.-> Publish
    Outcome -.->|Yes| View[View published course in catalogue]
```

Dashed connections mean **future design**, not working teacher controls. Existing backend course routes and course-loader support are not a teacher UI. This PR does not implement #49–#51, invent a teacher role, or provide a publishing screen. A teacher can currently use the ordinary student learning/planning screens; authoring remains a documented gap. The proposed closure is seeing the actual published course after a successful save, not a premature success toast.

## Planner — shared wrapper and existing tool operations

```mermaid
flowchart TD
    Entry[My Planner or an old tool URL] --> Auth{Signed in?}
    Auth -->|No| Signin[Sign in then return to requested tool]
    Signin --> Tabs[Planner navigation with five tools]
    Auth -->|Yes| Tabs
    Tabs --> Tool{Choose a tool}
    Tool --> Timetable[Timetable: enrolled course or Other plus day and time]
    Tool --> Assignment[Assignments: optional course plus name and deadline]
    Tool --> Files[Files: choose a supported study file]
    Tool --> Reminder[Reminders: named quiz reminder plus future date and time]
    Tool --> Activity[Activity: view or record existing manual attendance]
    Timetable --> Validate{Valid input?}
    Assignment --> Validate
    Files --> Validate
    Reminder --> Validate
    Validate -->|No| Correct[Show inline error and keep entries]
    Correct --> Tool
    Validate -->|Yes| Request[Save with pending feedback and duplicate protection]
    Activity --> Request
    Request --> Outcome{Request succeeds?}
    Outcome -->|No| Retry[Keep data and offer recovery]
    Retry --> Tool
    Outcome -->|Yes| List[Update list and show saved feedback]
    List --> Edit[Edit a saved item or cancel edit]
    Edit --> Validate
    List --> Delete[Request deletion of named item]
    Delete --> Confirm{Confirm deletion?}
    Confirm -->|Cancel| List
    Confirm -->|Delete| Remove[Delete once; retain item on failure]
    Remove --> List
    List --> Tabs
```

The Save/Edit/Delete branches apply only to tools that already support those operations. Files have Upload/Delete, while Activity keeps its existing manual attendance operation; this diagram does not add editing/deleting attendance or automatic activity (#48). Navigation uses URLs so reload, shared links and browser Back restore the chosen tool. Confirmed deletes remain permanent; delayed Undo (#36) is outside this batch. Backend contracts remain unchanged: timetable stores the selected title in `subject`; assignments encode an optional course title at the start of `assignmentName`.
