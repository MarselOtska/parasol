# Contributing

Thanks for taking a look. A few rules keep the codebase easy to change.

## Workflow

1. `npm ci`, then `npm run dev`.
2. Branch from `main`: `feat/...`, `fix/...`, `docs/...`.
3. Before pushing, run `npm run check` and `npm run e2e`.
4. Open a pull request using the template. CI must be green.

## Rules

- Business rules go in `src/domain`, with tests. The domain may not import React, GSAP, three.js, Lenis or adapters; ESLint enforces this.
- New use cases go in `src/application/service.ts` and depend only on ports.
- UI motion uses `useGSAP` with a `scope` and `gsap.matchMedia`, and must have a reduced-motion path.
- Use design tokens from `src/ui/styles/tokens.css`; record durable visual changes in `DESIGN.md`.
- Copy follows the voice in `PRODUCT.md`. Never invent customers, testimonials or metrics.
- Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
