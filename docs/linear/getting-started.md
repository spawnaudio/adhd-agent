# Getting Started

[Source document](https://linear.app/spawn-audio/document/getting-started-66a9967ad1f5)

# Use Focus & Flow

## First session

1. Open dist/Focus & [Flow.app](<http://Flow.app>).
2. In Brain Dump, save a thought. The original wording is retained.
3. Add one thought to Plan and write one small next action.
4. Choose 5, 15, or 25 minutes and start focus.
5. Pause when needed, choose a break length, and resume early or wait for the break to expire.

Drafts includes a notes box and editable draft. Nothing is sent automatically.

The menu bar icon reopens the app and shows the active timer. Closing the window keeps the app running. Active deadlines are saved and elapsed time continues while the app is closed or the Mac sleeps.

## Optional AI companion

1. Double-click Start Companion.command.
2. Open Companion settings and select Check connection.
3. Enable agent suggestions.
4. Use Help me sort it, Help me find a step, or Help me write it.
5. Review and edit every response before applying it.

Only explicit help requests send selected context to the companion. Gemini inference may use Google Cloud, and the source backend includes telemetry. No Google credentials are stored in the Mac app.

## Storage

Notes, plan items, drafts, unfinished editor text, and session timestamps are saved at:

\~/Library/Application Support/FocusFlow/workspace.json

The file is written atomically with current-user permissions. It is ordinary local JSON and is not separately encrypted by this app.

## Keyboard shortcuts

| Shortcut | Action |
| -- | -- |
| Command-N | Open Brain Dump |
| Command-1 / 2 / 3 / 4 | Plan / Brain Dump / Focus / Drafts |
| Command-0 | Show the app window |
| Command-comma | Companion settings |
| Command-W | Close the window |
| Command-Q | Quit the app |

## Build

Open Package.swift in Xcode or run sh scripts/build-app.sh. The script creates an ad-hoc signed app under dist/. Minimum deployment target: macOS 14. This is a local prototype, not a notarized distribution build.

## Boundaries

No Safari extension, browsing intervention, live Linear sync, cloud sync, global capture shortcut, background reminders, or automatic login launch. Linear support is limited to optional pasted HTTPS issue links.
