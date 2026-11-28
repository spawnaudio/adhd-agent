# Validation

[Source document](https://linear.app/spawn-audio/document/validation-8c7cb555d8d4)

# Prototype validation

Date: 5 September 2026.

## Passed

* Native debug and release builds using the installed Xcode beta toolchain on Apple Silicon / macOS 27 beta.
* Local .app packaging and ad-hoc signature verification for Focus & Flow.
* 18 Focus & Flow tests covering capture preservation, the three-priority limit, focus validation, pause/resume accounting, simulated sleep/relaunch, duplicate step completion prevention, Linear URL validation, JSON round-trip, file permissions, corrupt/newer-version handling, agent text extraction, connection detection, HTTP failures, and temporary-session cleanup.
* 4 existing Focus tests passed after restoring the earlier app's targets.
* Live source-agent request through the built Mac executable returned HTTP 200 for discovery, session creation, model request, and cleanup.
* Native rendering and visual inspection of populated and empty screens, including compact Plan layout.
* Shell syntax, property-list validation, and whitespace checks.

Screenshots in docs/previews/ contain synthetic examples. Rendering uses an in-memory workspace and does not replace user data.

## Not established

* Full interactive acceptance testing of every control, VoiceOver navigation, or a physical sleep/wake cycle.
* Older macOS versions, Intel Macs, cross-device migration, notarization, or App Store distribution.
* Clinical outcomes or formal quality evaluation of the unchanged source agent.
* Safari interception or live Linear sync.

## First-use check

Capture a thought, add it to Plan, enter a next action, start a short focus block, pause and resume, complete a step, enter the next one, quit and reopen, and confirm the task and editor buffers remain.
