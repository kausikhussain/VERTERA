# Verification & QA Checklist — THE GRAND HOTEL

Executed against production Next.js server build (`npm run build` + `node node_modules/next/dist/bin/next start -p 3100 -H 127.0.0.1`) via automated Playwright + Python API concurrency/security verification and Lighthouse CI.

## 1. Automated Verification Summary

| Check | Result | Observed Evidence |
|---|---|---|
| TypeScript & Production Bundle | **PASS** | `npm run build` exited `0`; compiled 18 App Router & API routes with zero errors and zero tracing warnings. |
| Console / Page / HTTP 5xx Errors | **PASS** | Playwright Chromium trace recorded `console_errors: []`, `page_errors: []`, `failed_requests: []`. |
| Forbidden E-Commerce Leak Scan | **PASS** | DOM text assertions confirmed absence of shopping bags, product carts, and Add-to-Cart strings. |
| WebGL Gallery Assets | **PASS** | `24` real Three.js `.webp` stills captured into `public/images/renders/`; all `<img>` tags reported `complete && naturalWidth > 0`. |
| Visual Viewport Screenshots | **PASS** | `29` Desktop (`1600×900`) and Mobile (`390×844`) PNG screenshots saved under `docs/screenshots/`. |
| Conditional 3D Bathroom Logic | **PASS** | Room `101` (`hasBathtub: false`) renders walk-in shower only & hides `Freestanding Soaking Bath` preset; toggling via `/admin` persists `hasBathtub: true` immediately in `/api/property`; Room `201` (`hasBathtub: true`) displays sculpted soaking tub + vanity + shower. |
| Concurrent Double-Booking Race | **PASS** | Simultaneous `POST /api/bookings/hold` threads targeting `rm-202` returned `[201, 409]` via SQLite `BEGIN IMMEDIATE`. |
| Guest Reservation Isolation | **PASS** | `GET /api/reservations/[ref]` returned `401` (missing token), `403` (forged token), `200` (valid token). |
| Payment Webhook HMAC & Idempotency | **PASS** | Forged `x-grand-hotel-signature` rejected `401`; valid HMAC signature returned `CONFIRMED`; replay returned `{ deduplicated: true }`. |
| Admin Authentication Fail-Closed | **PASS** | Unauthenticated `GET /api/admin/rooms` returned `401`; `/admin` sign-in portal authenticated seeded `scrypt` admin credentials cleanly. |
| Responsive Overflow Check | **PASS** | Zero horizontal overflow (`scrollWidth <= innerWidth`) measured at `390px`, `768px`, `1280px`, and `1920px`. |

## 2. Measured Lighthouse Audits (`http://127.0.0.1:3100`)

Measured under headless Chromium with SwiftShader CPU WebGL emulation:

- **Desktop Preset:** Performance `65` · **Accessibility `100`** · Best Practices `96` · **SEO `100`**
- **Mobile Preset:** Performance `52` · **Accessibility `100`** · Best Practices `96` · **SEO `100`**
  - Mobile First Contentful Paint (`0.9 s`) and Cumulative Layout Shift (`0`) both scored `100`; CPU SwiftShader WebGL continuous framing accounted for Total Blocking Time overhead under simulated mobile throttling.

## 3. Pending Owner Actions Before Commercial Production Release

1. Supply custom Draco-compressed Blender `.glb` suite and facility models per [ROOM_ASSET_REQUIREMENTS.md](ROOM_ASSET_REQUIREMENTS.md).
2. Replace procedural Concept Demo renders in `public/images/renders/` with licensed property photography and disable demo disclosure (`hotels.is_demo_property = 0`).
3. Configure managed Postgres (if deploying on serverless infrastructure such as Vercel) and live Payment Gateway credentials (`PAYMENT_MODE="live"`).
