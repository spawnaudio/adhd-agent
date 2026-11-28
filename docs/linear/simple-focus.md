# Simple Focus

[Source document](https://linear.app/spawn-audio/document/simple-focus-a3a87c306229)

# Focus

The earlier standalone macOS app keeps one task in view when other things pull attention away.

## Use

1. Open dist/Focus.app.
2. Paste a Linear issue link, copied issue contents, or task text.
3. Write one small next action and start focus.
4. Save distracting ideas in Saved for later.
5. Pause for a chosen break or end the session.

Tasks and saved ideas remain local across launches. A pasted Linear link provides an Open issue in Linear shortcut.

## Boundaries

This version does not fetch Linear issue details, use AI, monitor browsing, or block websites/apps. Pauses are user-initiated. It is not a clinical tool or a cloud-synced task manager.

## Build and tests

Build with sh scripts/build-app.sh --simple. The result is an ad-hoc signed dist/Focus.app for local use. The earlier app targets are Sources/FocusApp, Sources/FocusCore, and Tests/FocusCoreTests.

## Manual check

Launch, paste task text and a Linear URL, enter a next action, start focus, save an idea, pause and resume, allow a pause to expire, quit/relaunch, and reopen from the menu bar. Confirm the task and ideas remain.
