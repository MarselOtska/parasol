# ADR 0001: Clean architecture with a framework-free core

- Status: accepted
- Date: 2026-12-17

## Context

The value of Parasol is in its rules: zone routing, FIFO queues, open-space safeguards and receipt classification. The UI is a scroll story that will change often; the rules should not change with it.

## Decision

Split the code into `domain`, `application`, `infrastructure` and `ui`. The domain and application layers are pure TypeScript and may not import React, GSAP, three.js, Lenis or any adapter. ESLint enforces the boundary.

## Consequences

- Domain tests run in milliseconds with no DOM.
- A real backend is a new `RequestStore` adapter, not a rewrite.
- A small amount of extra wiring lives in the composition root (`ParasolProvider`).
