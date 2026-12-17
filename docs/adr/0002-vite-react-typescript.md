# ADR 0002: Vite, React and strict TypeScript

- Status: accepted
- Date: 2026-12-17

## Context

The site is a single, highly interactive page with a working demo. It needs fast iteration, a small runtime, static hosting and a type system strict enough to catch errors in the domain.

## Decision

Use Vite with React 19 and TypeScript in its strictest useful configuration (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`). Deploy the static build to GitHub Pages.

## Alternatives considered

- **Next.js or Astro:** server rendering adds little to a single-page scroll story with no SEO-critical content beyond one page, and complicates static Pages hosting.
- **Plain TypeScript without React:** possible, but the demo's two phones and their shared state are clearer as components.

## Consequences

- No server to run or secure.
- If marketing grows into many pages, migrating the `ui` layer to Astro or Next.js leaves the domain untouched.
