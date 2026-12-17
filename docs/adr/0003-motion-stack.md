# ADR 0003: Lenis on the GSAP ticker, timelines per section

- Status: accepted
- Date: 2026-12-17

## Context

The page pins sections, scrubs timelines to scroll and drives a shader from scroll progress and velocity. Three independent animation loops (smooth scroll, ScrollTrigger, WebGL) drift and jitter.

## Decision

Run Lenis from `gsap.ticker`, call `ScrollTrigger.update()` from Lenis's scroll event, and let the WebGL render loop subscribe to the same ticker. Keep scroll progress and velocity in a plain module (`scrollState`) instead of React state. Each section owns its timeline through `useGSAP` with `gsap.matchMedia` for desktop, mobile and reduced motion.

## Consequences

- One frame clock, no jitter between scroll, pins and the sea.
- 60 updates a second never trigger a React render.
- Never animate an element that also has a CSS `transition` on the same property: under StrictMode the effect re-runs mid-transition and GSAP captures the wrong end state. Animate a wrapper instead (see `.hero__swing`).
