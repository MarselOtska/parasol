# Parasol

## Product

Parasol is a QR ordering and service-call system for beach bars and beach clubs. Every sunbed and umbrella gets a numbered QR code. A guest scans it from the sunbed and can call a waiter, ask for the bill, or order food and drinks in their own phone language. The request reaches only the waiter assigned to that zone, on their phone, in arrival order.

## Users and jobs

- **Guest on a sunbed** (tourist, often foreign, on mobile data, in bright sun): get served without standing up or catching a waiter's eye.
- **Waiter** (zone-assigned, moving on sand, phone in pocket): see the next request for their zone, in order, with sound; take card payment at the sunbed.
- **Beach bar owner / manager** (buyer, seasonal business): more orders per sunbed per day, fewer missed calls, a setup that survives the winter off-season.

## Mechanism and position

The sunbed is the table. Zones (front row, pool, bar) route each call to the right waiter. Open-space safeguards (cooldown between actions, hourly limit, optional umbrella PIN, geofence radius, waiter can freeze a spot) stop strangers walking past from abusing a public QR code.

## Capabilities (product truth for copy)

- Numbered QR per sunbed/umbrella, printable in brand colour and size.
- Zones with assigned waiters and phone alerts; FIFO call queue with sound.
- Guest menu auto-localised to the phone language, photos per item.
- Card payment at the sunbed via a waiter terminal or tap-on-phone; receipt after approval.
- Sunbed/umbrella rental billable as a service line.
- Free tier for small venues; paid tiers unlock unlimited spots, ordering and payments. Off-season downgrade keeps menu, spots and history.

## Constraints

- Guest page must be light: opens on 4G at the beach, readable in direct sunlight.
- Original brand. Must not imitate any existing vendor's name, copy, or visuals.
- No invented customers, testimonials, revenue numbers, awards, or partner logos. Demo data is labelled as demo.
- Pricing figures are illustrative until the owner sets them.

## Platform

web

## Stack

Delegated to Claude: Vite + React + TypeScript, GSAP ScrollTrigger, Lenis, three.js shaders, Vitest, Playwright, GitHub Pages.

## Accessibility

WCAG 2.2 AA. prefers-reduced-motion disables smooth scroll, shader animation and scroll-scrubbed motion. All features keyboard-operable.

## Voice

Warm, direct, a little sun-drunk confidence. Short sentences. Speaks to owners as operators, not as "users".

## Assumptions (inferred from the brief, not confirmed)

- Primary market: Mediterranean seasonal beach venues.
- The demo ordering flow is frontend-only with an in-memory/localStorage adapter.
