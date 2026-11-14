---
name: demo-surface
description: Use to create or change the single web page that judges see. Builds web/index.html wired to the API contract, with one-click demo buttons and a seeded demo mode that works without the backend.
---

# Demo surface

Run by the Face lane. The page exists for the demo script in `.kiro/steering/spec.md`, not for real users.

## Build

One file, `web/index.html`, with inline CSS and JavaScript. No framework, no build step, no external assets except a font or icon CDN if needed.

1. A header with the project name and one-line tagline from the spec.
2. One button per line of the demo script. A click sends that line's exact input, so nobody types on stage.
3. The conversation or result area, where the agent's reply is the largest thing on screen.
4. A small strip that shows `tools_used` from the response as it arrives. Judges like seeing the agent work.
5. Calls to `POST /chat` on the same origin, with a `session_id` made of two UUIDs joined and kept for the page's lifetime.
6. Demo mode: when the URL has `?demo=1`, answer from replies hardcoded in the page and never call the API. This is the fallback if the backend fails on stage.

## Rules

- Readable from the back of a room: body text 20px or larger, high contrast, one column.
- The punchline of the demo must be visible without scrolling on a projector at 1280 by 720.
- Show a loading state within 100 ms of a click, and show errors as a friendly line in the page.
- Follow `hackathon-mode.md`. No routing, no login, no settings, no responsive breakpoints.
- Give the page the personality of the idea. A memorable look scores more than a neutral one.
