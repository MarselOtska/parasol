# Parasol

**Every sunbed is a table.**

Parasol is a QR ordering system for beach bars, presented as a scroll story. Scrolling the page plays out one day on the beach: late morning at the top, sunset at the bottom. A live WebGL sea follows the time of day, and the demo at the end works.

**Live site:** https://marselotska.github.io/parasol/

![Parasol hero: a live WebGL sea with the headline "Every sunbed is a table." and a hanging No. 14 QR tag](docs/media/hero.webp)

---

## The story

A beach bar has a problem no restaurant has. The guests are lying in the sun, forty metres from the bar, and they cannot catch a waiter's eye. Every drink that is never ordered is revenue the venue loses quietly, all season long.

Parasol puts a numbered QR code on every sunbed and umbrella. One scan, and the guest can call a waiter, ask for the bill, or order from a menu in their own language. The request goes only to the waiter who covers that zone, on their phone, with a sound, in the order it arrived.

The page tells that story in eight scenes:

| Time  | Scene                              | What it proves                                                                                                 |
| ----- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 10:00 | **Every sunbed is a table**        | The hanging QR tag is real. Point a phone camera at the screen and it opens the live demo as sunbed 14.        |
| 10:40 | **One scan. The right waiter.**    | A pinned top-down beach map. As you scroll, calls fly from sunbeds to the zone waiter and stack in FIFO order. |
| 12:30 | **The menu speaks their language** | The menu switches through 8 languages as you scroll, with prices formatted for each locale.                    |
| 14:00 | **Paid before the ice melts**      | A receipt prints as you scroll. Toggle the bill to see the service-receipt rule applied by the domain layer.   |
| 16:00 | **A lifeguard on duty**            | Try to spam sunbed 7. The real guard rules refuse you and tell you why.                                        |
| 18:00 | **Built for August**               | Plans as a beach-club price board, with a winter-pause toggle.                                                 |
| 19:00 | **Lie down. Try it.**              | Two phones, guest and waiter, wired to the real application service.                                           |
| 21:00 | **Every bill is paid**             | Dusk. The close.                                                                                               |

![Pinned beach map: calls travel from sunbeds to the waiter of each zone](docs/media/beach-map.webp)

![The live demo: guest phone on sunbed 14 and waiter phone for the front row](docs/media/demo.webp)

## Engineering at a glance

| Concern       | Choice                                                                  | Why                                                                                |
| ------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Build         | Vite 8 + React 19 + TypeScript 6 (strict, `exactOptionalPropertyTypes`) | Fast feedback loop, tiny config, the strictest useful type settings.               |
| Architecture  | Clean architecture: `domain` / `application` / `infrastructure` / `ui`  | Business rules are framework-free, tested in milliseconds, and enforced by ESLint. |
| Scroll        | Lenis smooth scroll on the GSAP ticker                                  | One clock for scrolling, ScrollTrigger and WebGL; no jitter between them.          |
| Motion        | GSAP 3 (ScrollTrigger, SplitText) via `@gsap/react`                     | Pinned, scrubbed storytelling with automatic cleanup and `matchMedia` breakpoints. |
| Shader        | three.js, one fixed full-screen `ShaderMaterial`, lazy-loaded           | Caustics, glints, a scroll-velocity distortion and a noon-to-dusk palette.         |
| Type          | Gloock (display), Schibsted Grotesk (text), JetBrains Mono (data)       | Self-hosted via Fontsource. No layout shift from third-party font CDNs.            |
| Icons         | Lucide, 1.5px stroke throughout                                         | One consistent drawn icon system; no emoji or glyph stand-ins.                     |
| Tests         | Vitest + Testing Library, Playwright (desktop + mobile), axe-core       | Domain, integration, end-to-end and WCAG 2.2 AA checks on every push.              |
| Quality gates | ESLint (typescript-eslint strict, jsx-a11y, react-hooks), Prettier      | Layer boundaries and accessibility rules fail the build, not the review.           |
| Delivery      | GitHub Actions CI, GitHub Pages deploy, Dependabot                      | Every push is linted, typed, tested and built; `main` deploys itself.              |

### Architecture

```mermaid
flowchart LR
  subgraph UI["ui (React, GSAP, three.js)"]
    Sections --> DemoPhones[Guest and waiter phones]
    Sea[WebGL sea]
  end
  subgraph App["application"]
    Service[ParasolService: submit, advance, freeze, queue]
    Ports[[Ports: Clock, IdGenerator, RequestStore]]
  end
  subgraph Domain["domain (pure TypeScript)"]
    Cart & Guards & Receipt & Locale & Queue[Request queue]
  end
  subgraph Infra["infrastructure"]
    Memory[In-memory store] & DemoVenue[Demo venue and menu]
  end
  DemoPhones --> Service
  Service --> Domain
  Service --> Ports
  Memory -. implements .-> Ports
```

The dependency rule points inward: `ui` and `infrastructure` know about `application` and `domain`; `domain` knows about nothing. ESLint fails the build if `domain` or `application` imports React, GSAP, three.js or an adapter. Swapping the in-memory store for a WebSocket or Supabase adapter touches one file.

Read more in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and the decision records in [docs/adr](docs/adr).

### The sea shader

`src/ui/webgl/sea.frag.glsl` draws a top-down Aegean shallow:

- **Caustics:** two layers of an iterated trigonometric warp at different scales and angles, so the pattern never visibly repeats.
- **Time of day:** `uDay` (scroll progress) blends turquoise noon into rose dusk and then night.
- **Distortion:** `uVel` (Lenis scroll velocity) shears the water and splits the caustics into red, green and blue, like light through a moving wave.
- **Touch:** the pointer leaves a soft ring in the water.
- **Budget:** renders at 60% of device resolution (capped at 1.5x DPR), lazy-loaded after first paint, and frozen to a single still frame under `prefers-reduced-motion`.

![The sea at noon, at dusk and after sunset](docs/media/sea-day-cycle.webp)

## Getting started

```bash
nvm use            # Node 22 (see .nvmrc; 20.19+ works)
npm ci
npm run dev        # http://localhost:5173
```

| Script                  | What it does                                            |
| ----------------------- | ------------------------------------------------------- |
| `npm run dev`           | Vite dev server with HMR                                |
| `npm run build`         | Type-check, then production build to `dist/`            |
| `npm run preview`       | Serve the production build                              |
| `npm run check`         | Lint, type-check, unit tests and build (the CI gate)    |
| `npm test`              | Domain, application and UI integration tests            |
| `npm run test:coverage` | Coverage with enforced thresholds on domain/application |
| `npm run e2e`           | Playwright on desktop and mobile, including axe a11y    |
| `npm run shots`         | Capture review screenshots at 1440 and 390 wide         |

## Project structure

```
src/
  domain/          Pure business rules: cart, money, guards, receipts, locales, request queue
  application/     Use cases (ParasolService) and ports
  infrastructure/  Adapters: in-memory store, clock, ids, demo venue and menu
  ui/
    sections/      One component per scene of the scroll story
    demo/          Guest and waiter phones, composition root (ParasolProvider)
    motion/        Lenis + GSAP wiring, shared scroll state, breakpoints
    webgl/         SeaCanvas and GLSL shaders
    components/    Umbrella mark, shoreline, QR tag
    styles/        Design tokens, base and section styles
e2e/               Playwright journeys and accessibility scan
docs/              Architecture, ADRs, media
```

## Accessibility

- WCAG 2.2 AA, verified by axe on every CI run at desktop and mobile sizes.
- `prefers-reduced-motion` turns off smooth scrolling, pinning, scrubbing and shader animation. The story still reads top to bottom, and every simulated call is visible.
- Every control is keyboard-operable. Scrollable regions are focusable, and focus rings, selection and scrollbars are themed from the palette.
- Live regions announce order status, waiter queue changes and guard refusals.

## Design system

Tokens, type scale, colour roles and component rules are recorded in [DESIGN.md](DESIGN.md). Product truth (users, jobs, constraints, voice) lives in [PRODUCT.md](PRODUCT.md).

## Taking it to production

This repository is a frontend showcase with a working domain core. A production Parasol would add:

1. **Realtime backend.** Implement `RequestStore` over Postgres with realtime subscriptions (for example Supabase or a small WebSocket service). The UI does not change.
2. **Auth and roles.** Owner, manager and waiter roles; waiters see only their zones.
3. **Payments.** A card terminal or tap-to-pay SDK behind a `PaymentGateway` port, with receipts issued only after approval.
4. **Fiscal receipts.** Per-country adapters for e-invoicing and the service-versus-retail receipt rule already modelled in `domain/receipt.ts`.
5. **Waiter PWA.** Installable app with Web Push for new requests and a wake lock for the shift.
6. **Menu CMS and translation.** Owner-edited menu with machine translation and human review per language.
7. **Observability.** Error tracking, Core Web Vitals reporting and an SLO on call-to-waiter latency.

## License

[MIT](LICENSE). The venue, waiters, menu and prices in the demo are fictional.
