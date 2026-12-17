# Architecture

Parasol is organised as a clean architecture. The goal is simple: the rules that make Parasol valuable (who gets a call, when a request is refused, which receipt a bill gets) must be testable without a browser and must survive a change of framework.

## Layers

| Layer          | Folder                  | Knows about               | Must not import                        |
| -------------- | ----------------------- | ------------------------- | -------------------------------------- |
| Domain         | `src/domain`            | nothing                   | React, GSAP, three.js, Lenis, adapters |
| Application    | `src/application`       | domain                    | React, GSAP, three.js, Lenis, adapters |
| Infrastructure | `src/infrastructure`    | application ports, domain | UI                                     |
| UI             | `src/ui`, `src/App.tsx` | everything above          | nothing is forbidden                   |

The rule is enforced in `eslint.config.js` with `no-restricted-imports`, so a violation fails CI.

## Domain

All domain code is pure TypeScript. Every function is deterministic, and expected failures are returned as a `Result` rather than thrown.

- `money.ts`: integer minor units, currency-safe addition, locale-aware formatting.
- `locale.ts`: the eight shipped languages, browser-preference matching (`de-AT` to `de`), English fallback.
- `venue.ts`: zones, spots, menu items and the open-space policy. IDs are branded strings, so a `SpotId` cannot be passed where a `ZoneId` is expected.
- `cart.ts`: an immutable cart with clamped quantities and a total that tolerates items removed from the menu.
- `receipt.ts`: a bill holding only services (sunbed, umbrella) gets a service receipt; anything else gets a retail receipt.
- `guards.ts`: the open-space safeguards, checked in order of decisiveness: frozen, PIN, geofence (haversine), cooldown, hourly limit. Each refusal carries what the guest needs to know, such as `retryInMs`.
- `request.ts`: service requests, their status machine (`queued` to `acknowledged` to `done`) and the per-zone FIFO queue.

## Application

`createParasolService(deps)` returns the use cases the guest page and the waiter phone need: `submit`, `advanceRequest`, `queue`, `setFrozen`, `isFrozen` and `subscribe`. It depends only on ports:

```ts
interface Clock {
  now(): number;
}
interface IdGenerator {
  next(): RequestId;
}
interface RequestStore {
  all(): readonly ServiceRequest[];
  save(request: ServiceRequest): void;
  isFrozen(spotId: SpotId): boolean;
  setFrozen(spotId: SpotId, frozen: boolean): void;
  subscribe(listener: () => void): () => void;
}
```

Tests inject a fake clock and deterministic ids, which is how the cooldown is tested without waiting.

## Infrastructure

- `memoryStore.ts`: the in-memory `RequestStore`, plus `systemClock` and `randomIds`.
- `demoVenue.ts`: the fictional demo venue, its three zones, 34 spots and the menu in eight languages.

A production adapter (Postgres plus realtime, or a WebSocket service) implements the same `RequestStore` interface.

## UI

### Composition root

`ParasolProvider` wires the venue, store, clock and ids into one `ParasolService` and reads `?spot=N` from the URL, so a scanned QR code makes this browser that sunbed. Components read state through `useSyncExternalStore` (`useZoneQueue`, `useFrozen`), so they re-render only when the store changes.

### Motion system

- `SmoothScroll` runs Lenis on the GSAP ticker and calls `ScrollTrigger.update()` on every Lenis scroll, so scroll, scroll-linked animation and WebGL share one clock.
- `scrollState` holds scroll progress and velocity outside React. The header clock and the shader read it every frame without re-rendering anything.
- `--day` and `--dusk` CSS custom properties are written from the same loop; the sand sections warm toward coral as the day ends.
- Each section owns its timeline through `useGSAP` with a scope, so StrictMode double-mounting and unmounting clean up automatically. Desktop pins and scrubs; small screens get the same timelines unpinned; reduced motion gets the end state.

### WebGL

`SeaCanvas` is lazy-loaded so three.js never blocks first paint. It renders one full-screen quad with a `ShaderMaterial` at 60% resolution, eases its uniforms toward the scroll state, and disposes the renderer, geometry and material on unmount. Without WebGL, the canvas hides and a CSS gradient on `<html>` stands in.

## Testing strategy

| Level         | Tool                         | What it covers                                                               |
| ------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| Unit          | Vitest                       | Every domain rule, every service use case. Coverage thresholds are enforced. |
| Integration   | Vitest + Testing Library     | Guest phone to waiter phone through the real service.                        |
| End to end    | Playwright, desktop + mobile | Journeys: QR deep link, language preview, order to queue, guards.            |
| Accessibility | axe-core in Playwright       | WCAG 2.2 AA on the whole page, both viewports.                               |
