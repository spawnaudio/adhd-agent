# App Direction

[Source document](https://linear.app/spawn-audio/document/app-direction-1ca83923af41)

# Focus & Flow for macOS

## Direction

Build a broader native Mac assistant with separate areas for Brain Dump, Plan, Focus, and Drafts. The supplied Focus Flow Companion agent informs the behavior and can supply suggestions through its existing local API. This is a first functional prototype, not a clinical intervention or an App Store release.

## Agent-to-app mapping

| Agent behavior | App experience | Responsibility |
| -- | -- | -- |
| daily_triage_organizer | Capture raw thoughts and request a short sorting suggestion | The app saves the original; the user chooses what enters the plan |
| micro_task_decomposer | Edit one next action and optionally ask for a smaller starting step | The agent suggests; the user applies |
| focus_session_tracker | Start, pause, resume, and finish a real focus timer | The app owns durable timestamps and session state |
| rabbit_hole_reset | A quiet reset with one action to return to | Always available locally |
| workplace_comms_drafter | Draft an email, update, or meeting note; edit and copy it | The agent drafts; the user sends elsewhere |

Use brief, supportive language and one-to-three choices. Avoid shame, streaks, productivity scores, or simulated companionship.

## First version

* Native SwiftUI interface, app menu and menu bar controls; macOS 14 or newer.
* Brain Dump saves unprocessed notes locally and retains their original text.
* Plan supports at most three active priorities, one editable next action each, and an optional Linear task link.
* Focus supports one chosen task, 5/15/25-minute sessions, deliberate 5/10/15-minute pauses, early resume, step completion, and a reset view.
* Drafts provides editable local communication drafts with optional AI generation, save, and copy.
* Optional connection to the existing agent on the Mac. Sending a request is explicit.
* App state is stored as atomic JSON in the user's Application Support folder. No account is required.

## Architecture and boundaries

SwiftUI views flow through an observable app store into tested local models and atomic JSON persistence. Explicit Ask actions call the existing local ADK HTTP client. The app treats AI output as editable text and does not execute model-returned tools, start or stop timers, alter priorities, send messages, or edit Linear.

Deferred: Safari intervention, live Linear task selection and authenticated sync, agent output hardening, signing/notarization, accessibility testing with users, and distribution packaging.

## Acceptance checks

* Original captured text survives saving and relaunch; a fourth active priority is rejected.
* Empty tasks/actions cannot start focus; invalid task links cannot open as Linear links.
* Timers and pauses reconcile correctly after sleep/relaunch; early resume restores unused break time.
* Draft generation and sorting remain suggestions and never send or modify work implicitly.
* Local features work when the agent is unavailable, preserving user input.
* Build and code tests remain distinct from live model evaluations and manual Safari validation.
