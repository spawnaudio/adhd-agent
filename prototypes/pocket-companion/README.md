# Pocket Companion

Clickable frontend prototype of the selected third Focus & Flow concept. The source visual is `reference.png`; visual comparison and browser verification are recorded in `design-qa.md`.

The compact view keeps one action visible, with a real countdown, pause/resume, step completion, quick thought capture, and a quiet reset. Open plan reveals three sample priorities and saved thoughts. Completing a step asks for another action; finishing a task is a separate choice.

This is an exploration alongside the native app. State stays in memory and resets on reload. There are no AI, Linear, authentication, or backend requests.

## Preview

```sh
npm install
npm run dev -- --port 4173 --strictPort
```

Open http://localhost:4173. The development preview is started by Codex during the design task.

## Build

```sh
npm run build
```

The Product Design starter produces a static bundle plus Sites hosting metadata. Publishing is a separate user-requested action.
