# ADR 0004: One fixed WebGL canvas behind the page

- Status: accepted
- Date: 2026-12-17

## Context

Several sections sit "on the sea". Separate canvases per section multiply GPU contexts, shader compiles and memory, and mobile browsers cap the number of live WebGL contexts.

## Decision

Render one fixed, full-viewport canvas at `z-index: -1`. Sea sections are transparent; sand sections are opaque and sit on the shore. The fallback gradient lives on `<html>`, because a `<body>` background would paint above a negative-z-index canvas.

## Consequences

- One context, one shader compile, one render loop.
- The time-of-day effect is continuous across the whole page.
- The canvas renders at 60% resolution and is lazy-loaded; under reduced motion it renders only when the page scrolls.
