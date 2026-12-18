<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-light.png" />
    <img src="./docs/assets/hero-dark.png" alt="THE GRAND HOTEL — Aurelia Coastal Palace Interactive 3D Architecture & SQLite Reservation Platform" width="100%" />
  </picture>

  <br /><br />

  <a href="#architecture-api-surface--schema">
    <img src="https://img.shields.io/badge/Next.js-16.5.0-090B10?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.5.0" />
  </a>
  &nbsp;
  <a href="#architecture-api-surface--schema">
    <img src="https://img.shields.io/badge/React-19.2.4-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19.2.4" />
  </a>
  &nbsp;
  <a href="#continuous-3d-world--exploration">
    <img src="https://img.shields.io/badge/Three.js-0.175.0-14110E?style=for-the-badge&logo=threedotjs&logoColor=D6B26E" alt="Three.js 0.175.0" />
  </a>
  &nbsp;
  <a href="#continuous-3d-world--exploration">
    <img src="https://img.shields.io/badge/GSAP-3.15.1-0AE448?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP 3.15.1" />
  </a>
  &nbsp;
  <a href="#reservations-admin-cms--security">
    <img src="https://img.shields.io/badge/SQLite-node:sqlite%20WAL-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite node:sqlite WAL" />
  </a>
  &nbsp;
  <a href="#setup-verification--documentation-suite">
    <img src="https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.8.3" />
  </a>

  <br /><br />

  **[Overview](#overview)** &nbsp;·&nbsp;
  **[3D World &amp; Modes](#continuous-3d-world--exploration)** &nbsp;·&nbsp;
  **[Suites, Baths &amp; Blueprints](#suites-connected-baths--blueprints)** &nbsp;·&nbsp;
  **[Reservations &amp; Admin CMS](#reservations-admin-cms--security)** &nbsp;·&nbsp;
  **[Architecture &amp; APIs](#architecture-api-surface--schema)** &nbsp;·&nbsp;
  **[Setup &amp; Docs](#setup-verification--documentation-suite)**

</div>

---

<a id="overview"></a>
## Overview

**THE GRAND HOTEL** (*Aurelia Coastal Palace*) is a full-stack interactive **3D architectural hospitality platform and transactional suite reservation engine** built with **Next.js 16.5 (App Router, TypeScript strict)**, **React 19**, **React Three Fiber / Three.js**, **GSAP ScrollTrigger**, and a normalized **25-table `node:sqlite` (WAL)** database. Set across seven continuous coastal levels (`G` through `L06`) in an obsidian-and-champagne palette (`#0D1016`, `#120F0C`, `#D6B26E`, `#F5ECD9`) with **Cormorant Garamond** and **Plus Jakarta Sans** typography, every facade cutaway, walkable floor corridor, open-doorway stone bathroom, bidirectional SVG blueprint, live room hold, and Admin CMS mutation runs against one synchronized database state.

> [!NOTE]
> **Honest Concept Demo Disclosure:** All property copy, nightly tariff defaults, architectural layouts, and procedural `.webp` renders under [`public/images/renders/`](public/images/renders) belong to an **editable Concept Demo Property** (`PAYMENT_MODE="sandbox"`). Zero real card charges or external PMS gateways are active by default. Follow [`docs/OWNER_GUIDE.md`](docs/OWNER_GUIDE.md), [`docs/ROOM_ASSET_REQUIREMENTS.md`](docs/ROOM_ASSET_REQUIREMENTS.md), and [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) to supply custom Draco-compressed Blender `.glb` assets, verified photography, and production credentials.

---

## Core Engineering Capabilities

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3>Continuous R3F 3D World &amp; Five Modes</h3>
      <p>
        One persistent GPU <code>&lt;Canvas&gt;</code> (<a href="src/components/three/HotelWorldCanvas.tsx"><code>HotelWorldCanvas.tsx</code></a>) powers <b>Guided Tour</b> (8 stops), <b>Free Explore</b> (WASD + touch <a href="src/components/ui/VirtualJoystick.tsx"><code>VirtualJoystick.tsx</code></a>), <b>Floor Explorer</b>, <b>Room Tour</b>, and <b>Floor Plan</b> plus an 8-stage reversible GSAP journey (<a href="src/components/ui/ScrollStoryOverlay.tsx"><code>ScrollStoryOverlay.tsx</code></a>).
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>DB-Driven Baths &amp; Procedural PBR</h3>
      <p>
        Seven cached <code>512×512</code> canvas PBR textures (<a href="src/lib/textures.ts"><code>textures.ts</code></a>) clothe walk-through connected bathrooms whose freestanding soaking tubs and double vanities appear or hide strictly per SQLite <code>bathrooms</code> flags editable live in <a href="src/app/admin/page.tsx"><code>/admin</code></a>.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>ACID SQLite Booking &amp; Signed Webhooks</h3>
      <p>
        <a href="src/lib/booking.ts"><code>booking.ts</code></a> computes server-only integer-paise totals (<code>18%</code> GST + concierge fee) inside <code>BEGIN IMMEDIATE</code> write locks (15-min holds) while <a href="src/lib/payment.ts"><code>payment.ts</code></a> verifies raw-body HMAC-SHA256 webhooks with replay deduplication.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Strict Hospitality Domain &amp; Auth</h3>
      <p>
        Zero e-commerce cart or SKU leakage. Salted <code>scrypt</code> + signed <code>HttpOnly</code> sessions protect <a href="src/app/api/admin/"><code>/api/admin/*</code></a>, 48-char CSPRNG tokens isolate guest receipts, and non-WebGL browsers degrade cleanly via <a href="src/components/ui/RoomsAndFacilitiesDrawer.tsx"><code>RoomsAndFacilitiesDrawer.tsx</code></a>.
      </p>
    </td>
  </tr>
</table>

---

<a id="continuous-3d-world--exploration"></a>
## Continuous 3D World &amp; Exploration

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-3d-world-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-3d-world-light.png" />
    <img src="./docs/assets/showcase-3d-world-dark.png" alt="THE GRAND HOTEL — 7-Level Cutaway, Timber Guest Corridor, Day/Sunset/Night Lighting Rig, and Level 06 Infinity Sky Pool" width="100%" />
  </picture>
</div>

<br />

- **7-Level Elevation &amp; Architectural Cutaway ([`HotelExterior.tsx`](src/components/three/HotelExterior.tsx))**: Renders Levels `G` through `L06` at true architectural scale (`1 unit = 1 metre`), smoothly slicing away overhead structural slabs to inspect corridor geometry, elevator cores, and oceanfront wing orientation before zooming inside.
- **Walkable Guest Hallways ([`FloorCorridor.tsx`](src/components/three/FloorCorridor.tsx))**: Steps visitors inside Levels `01`–`04` along wool-carpeted corridors framed with fluted smoked oak, vertical wall sconces, and clickable 3D suite doors that transition seamlessly across room thresholds.
- **Day / Sunset / Night Atmospheres ([`LightingRig.tsx`](src/components/three/LightingRig.tsx))**: Switches live between coastal daylight, golden dusk, and illuminated night using a custom GLSL zenith-to-horizon sky dome shader, `<Environment>` `<Lightformer>` IBL reflections, and `1024×1024` directional shadows.
- **Nine Hospitality Pavilions ([`FacilityScenes.tsx`](src/components/three/FacilityScenes.tsx))**: Explores Level `G` (*Grand Reception*), Level `05` (*Brasserie Solis*, *Café Aurelia*, *Salon Privé*, *Aurelia Boardroom*), and Level `06` (*Infinity Sky Pool*, *Thermal Spa &amp; Hammam*, *Skyline Gym*, *Sunset Terrace*) alongside animated water normals.

---

<a id="suites-connected-baths--blueprints"></a>
## Suites, Connected Baths &amp; Blueprints

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-interiors-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-interiors-light.png" />
    <img src="./docs/assets/showcase-interiors-dark.png" alt="THE GRAND HOTEL — Deluxe Oceanfront Bedroom, Walk-Through Stone Bath, Presidential Sky Residence Living Salon, and Bidirectional 2D SVG Floor Plan" width="100%" />
  </picture>
</div>

<br />

- **Five Architectural Room Tiers Across `15` Inventory Units ([`RoomInterior.tsx`](src/components/three/RoomInterior.tsx), [`seed.ts`](src/db/seed.ts))**: Covers `Superior Courtyard King` (`34 m²`, `101`–`104`), `Deluxe Oceanfront King` (`44 m²`, `201`–`204`), `Executive Horizon Corner` (`56 m²`, `301`–`304`), `Junior Harbour Suite` (`74 m²`, `401`–`402` with bouclé parlor wing), and `Presidential Sky Residence` (`128 m²`, `403` with curved salon and Calacatta dining room).
- **Walk-Through Open-Doorway Bathroom &amp; Physical Bounds ([`CameraRig.tsx`](src/components/three/CameraRig.tsx))**: Solid partition collision stops free movement through walls except through the `1.5 m` pocket doorway (`x = 2.8, z ∈ [-3.6, -2.1]`) and balcony slider bay (`z = -8.5`), letting guests walk or glide effortlessly from bedroom to monolithic stone vanity, rain shower, conditional soaking tub, and teak seafront terrace.
- **Conditional Fixtures &amp; Material Pin Popovers ([`HotelHUD.tsx`](src/components/ui/HotelHUD.tsx), [`ArchitecturalPopover.tsx`](src/components/ui/ArchitecturalPopover.tsx))**: Clicking room pins inspects material finishes (`Calacatta Viola`, `Smoked Walnut`, `Roman Travertine`) and dimensions, while the **Freestanding Soaking Bath** camera preset dynamically appears only when `room.bathroom.hasBathtub === true`.
- **Bidirectional 2D SVG Blueprint ([`FloorPlanModal.tsx`](src/components/ui/FloorPlanModal.tsx))**: Supports click-and-drag panning, `75%`–`220%` zooming, floor level switching (`LG`–`L06`), lift/staircase markers, and one-click teleport directly into any 3D suite or facility.

---

<a id="reservations-admin-cms--security"></a>
## Reservations, Admin CMS &amp; Security

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-operations-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-operations-light.png" />
    <img src="./docs/assets/showcase-operations-dark.png" alt="THE GRAND HOTEL — Real-Time Availability Engine, Confirmed Reservation Receipt, Authenticated Admin CMS, and 390x844 Mobile HUD" width="100%" />
  </picture>
</div>

<br />

- **Multi-Step Reservation &amp; Hold Engine ([`BookingModal.tsx`](src/components/ui/BookingModal.tsx), [`booking.ts`](src/lib/booking.ts))**: Checks date overlaps against `rooms.status`, `availability_blocks`, confirmed stays, and active 15-minute `reservation_holds`, locking stays cleanly under SQLite `BEGIN IMMEDIATE` transactions (`201 Created` on win, `409 Conflict` on simultaneous contention).
- **Server-Computed Totals &amp; Idempotent Sandbox Payments ([`payment.ts`](src/lib/payment.ts), [`format.ts`](src/lib/format.ts))**: Ignores all client-submitted prices, calculates exact integer-paise amounts (`rate × nights + 18% GST + ₹1,500 concierge fee`), enforces `payments.idempotency_key`, and transitions bookings to `CONFIRMED` strictly inside signed `x-grand-hotel-signature` HMAC-SHA256 webhooks with unique `event_id` replay deduplication.
- **Authenticated Admin Operations CMS ([`/admin`](src/app/admin/page.tsx), [`auth.ts`](src/lib/auth.ts))**: Protected by salted `scrypt` password hashes and HMAC-signed `HttpOnly` `SameSite=Lax` cookies (`gh_admin_session`). Owners can edit property identity &amp; tax basis points, adjust nightly rates, upload Draco `.glb` override URLs (`https://` / relative-only validator), toggle **Bathtub in 3D** &amp; **Double Vanity** live per room, create date blackout blocks, refund stays, and inspect immutable `audit_logs`.
- **Responsive Touch HUD ([`VirtualJoystick.tsx`](src/components/ui/VirtualJoystick.tsx))**: Collapses cleanly onto `390×844` mobile viewports with drawer navigation, zero horizontal overflow, and touch thumb-pad movement in **Free Explore** mode.

---

<a id="architecture-api-surface--schema"></a>
## Architecture, API Surface &amp; Schema

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/architecture-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/architecture-light.png" />
    <img src="./docs/assets/architecture-dark.png" alt="THE GRAND HOTEL — Three-Layer System Architecture across Presentation & 3D World, App Router & REST Gateway, and 25-Table SQLite WAL Persistence" width="100%" />
  </picture>
</div>

<details>
<summary><b>Inspect Complete REST API Surface (17 Public &amp; Admin Endpoints)</b></summary>

<br />

| Method | Endpoint | Auth / Security Control | Source |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/property` | Live `PropertySnapshot` (`hotel`, `floors`, `categories`, `rooms`, `bathrooms`, `facilities`) | [`route.ts`](src/app/api/property/route.ts) |
| `POST` | `/api/availability` | Validates dates &amp; occupancy; filters out held, booked &amp; maintenance-blocked units | [`route.ts`](src/app/api/availability/route.ts) |
| `POST` | `/api/bookings/hold` | `BEGIN IMMEDIATE` SQLite lock; 15-min hold + server-calculated paise totals (`201` / `409`) | [`route.ts`](src/app/api/bookings/hold/route.ts) |
| `GET` | `/api/reservations/[ref]` | Constant-time 48-char CSPRNG `access_token` query check (`401` absent / `403` mismatch) | [`route.ts`](src/app/api/reservations/[ref]/route.ts) |
| `POST` | `/api/bookings/cancel` | Token-verified guest hold release &amp; reservation cancellation | [`route.ts`](src/app/api/bookings/cancel/route.ts) |
| `POST` | `/api/payments/initiate` | Token check + `idempotency_key` deduplicated payment intent creation | [`route.ts`](src/app/api/payments/initiate/route.ts) |
| `POST` | `/api/payments/sandbox-simulate` | Signed `PAYMENT_MODE=sandbox` `payment.captured` / `payment.failed` trigger | [`route.ts`](src/app/api/payments/sandbox-simulate/route.ts) |
| `POST` | `/api/payments/webhook` | Raw-body HMAC-SHA256 verification (`x-grand-hotel-signature`) + replay deduplication | [`route.ts`](src/app/api/payments/webhook/route.ts) |
| `POST` | `/api/admin/login` · `logout` · `me` | `scrypt` verification, signed `gh_admin_session` cookie &amp; session check (`401` fail-closed) | [`src/app/api/admin/`](src/app/api/admin) |
| `GET` / `PATCH` | `/api/admin/hotel` · `floors` · `rooms` · `facilities` | Authenticated mutations for copy, tax bps, 3D tub toggles, rates &amp; safe `.glb` URLs | [`src/app/api/admin/`](src/app/api/admin) |
| `GET` / `POST` / `DELETE` | `/api/admin/blocks` | Maintenance &amp; blackout date-range blocker (`availability_blocks`) | [`route.ts`](src/app/api/admin/blocks/route.ts) |
| `GET` / `PATCH` | `/api/admin/reservations` | Booking list, operational cancellations, sandbox refunds &amp; `audit_logs` inspection | [`route.ts`](src/app/api/admin/reservations/route.ts) |

</details>

<details>
<summary><b>Inspect 7-Level Spatial Hierarchy &amp; Project Structure</b></summary>

<br />

| Level | Elevation (`Y`) | Height | Zone &amp; Inventory ([`docs/FLOOR_AND_ROOM_MAPPING.md`](docs/FLOOR_AND_ROOM_MAPPING.md)) |
| :--- | :--- | :--- | :--- |
| **`LG`** (`0`) | `0.0 m` | `5.4 m` | Arrival Court, Porte-Cochère, Water Court &amp; Grand Reception Atrium |
| **`L01`** (`1`) | `5.4 m` | `3.6 m` | Rooms `101`–`104` — Superior Courtyard King (`34 m²`, Shower-Only by default) |
| **`L02`** (`2`) | `9.0 m` | `3.6 m` | Rooms `201`–`204` — Deluxe Oceanfront King (`44 m²`, Rain Shower + Soaking Bath) |
| **`L03`** (`3`) | `12.6 m` | `3.8 m` | Rooms `301`–`304` — Executive Horizon Corner (`56 m²`, Lounge + Corner Terrace) |
| **`L04`** (`4`) | `16.4 m` | `4.2 m` | Suites `401`–`402` (Junior Harbour `74 m²`) &amp; `403` (Presidential Sky Residence `128 m²`) |
| **`L05`** (`5`) | `20.6 m` | `4.4 m` | Brasserie Solis, Café Aurelia, Salon Privé &amp; Aurelia Boardroom |
| **`L06`** (`6`) | `25.0 m` | `4.6 m` | Infinity Sky Pool, Thermal Spa &amp; Hammam, Skyline Gym &amp; Sunset Champagne Terrace |

```text
VERTERA/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Force-dynamic SSR property bootstrap into 3D Sanctuary
│   │   ├── admin/page.tsx            # Authenticated Operations & Content CMS portal
│   │   ├── api/                      # 17 REST route handlers (availability, holds, webhooks, admin)
│   │   ├── globals.css               # Tailwind v4 theme tokens & print receipt styling
│   │   └── layout.tsx                # Cormorant Garamond + Plus Jakarta Sans font setup
│   ├── components/
│   │   ├── GrandHotelApp.tsx         # Client HotelProvider boundary & dynamic Canvas mount
│   │   ├── three/                    # HotelWorldCanvas, LightingRig, CameraRig, Exterior, Corridor, RoomInterior, FacilityScenes, OptionalGltfLayer, SafeHtmlPin
│   │   └── ui/                       # HotelHUD, ScrollStoryOverlay, FloorPlanModal, BookingModal, ArchitecturalPopover, RoomsAndFacilitiesDrawer, VirtualJoystick
│   ├── db/
│   │   ├── schema.sql                # 25 relational SQLite DDL tables & uniqueness constraints
│   │   └── seed.ts                   # Idempotent coastal property seed & scrypt admin user init
│   ├── lib/
│   │   ├── auth.ts                   # scrypt salted hashing, HMAC session tokens & audit_logs
│   │   ├── booking.ts                # Overlap queries, 15-min hold expiration & BEGIN IMMEDIATE
│   │   ├── db.ts                     # node:sqlite DatabaseSync (WAL + busy_timeout) & snapshot loader
│   │   ├── format.ts                 # Integer-paise INR formatting & UTC date helpers
│   │   ├── payment.ts                # Payment initiation, HMAC webhook verification & sandbox triggers
│   │   └── textures.ts               # Cached deterministic 512x512 Canvas PBR architectural textures
│   ├── store/HotelContext.tsx        # Guided stops, camera presets & live DB sync actions
│   └── types/hotel.ts                # Strict TypeScript domain models
├── public/images/renders/            # 24 WebGL-captured illustrative .webp room & facility stills
└── docs/
    ├── assets/                       # Dual-theme dark & light README showcase visuals
    └── *.md                          # 11 engineering, schema, security, 3D & owner operation guides
```

</details>

---

<a id="setup-verification--documentation-suite"></a>
## Setup, Verification &amp; Documentation Suite

### Tech Stack (`package.json`)

| Layer | Packages &amp; Versions |
| :--- | :--- |
| **Framework &amp; UI** | `next ^16.5.0` (App Router + Turbopack) · `react ^19.2.4` · `react-dom ^19.2.4` · `typescript ^5.8.3` (`strict`) · `lucide-react ^0.511.0` |
| **3D Engine &amp; Motion** | `three ^0.175.0` · `@react-three/fiber ^9.8.2` · `@react-three/drei ^10.7.9` · `gsap ^3.15.1` · `@tailwindcss/postcss ^4.3.5` |
| **Persistence &amp; Runtime** | Node.js `22.x` (`node:sqlite` `DatabaseSync` + WAL) · `crypto.scryptSync` · HMAC-SHA256 |

### Local Setup &amp; Build Verification

> [!IMPORTANT]
> **Node.js `22.x` Required:** This application uses Node's built-in `node:sqlite` (`DatabaseSync`) runtime module configured in [`next.config.ts`](next.config.ts). Verified cleanly on **Node `v22.18.0`**.

```powershell
# 1. Clone and install dependencies
git clone https://github.com/kausikhussain/VERTERA.git
cd VERTERA
npm ci

# 2. Configure local sandbox environment variables
Copy-Item .env.example .env.local

# 3. Verify strict TypeScript types & production Next.js build
npx tsc --noEmit
npm run build

# 4. Launch production server on http://127.0.0.1:3100
npm run start
```

- **Guest 3D Experience:** `http://127.0.0.1:3100/`
- **Admin Operations CMS:** `http://127.0.0.1:3100/admin` (defaults seeded from `ADMIN_DEMO_EMAIL` / `ADMIN_DEMO_PASSWORD` in [`.env.example`](.env.example))

> [!TIP]
> **Verified in This Session:** `npx tsc --noEmit` exited with `0` errors, `npm run build` (`Next.js 16.5.0` Turbopack) compiled all `20` App Router &amp; API route entries cleanly with zero trace warnings, and live Playwright WebGL walkthrough captures completed across desktop (`1440×900`) and mobile (`390×844`) viewports with `consoleErrors: []` and `pageErrors: []`.

<details>
<summary><b>Documentation Suite Index (11 Engineering &amp; Operations Guides)</b></summary>

<br />

| Document | Scope |
| :--- | :--- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System boundaries, Next.js + React Three Fiber + `node:sqlite` data flow |
| [`docs/HOTEL_DATA_MODEL.md`](docs/HOTEL_DATA_MODEL.md) | Complete 25-table relational schema (`src/db/schema.sql`) |
| [`docs/3D_ENVIRONMENT_GUIDE.md`](docs/3D_ENVIRONMENT_GUIDE.md) | Day/Sunset/Night GLSL rigs, `512×512` procedural PBR textures &amp; pocket-door collision |
| [`docs/FLOOR_AND_ROOM_MAPPING.md`](docs/FLOOR_AND_ROOM_MAPPING.md) | Exact 3D spatial coordinates across Levels `G`–`06`, `15` rooms &amp; `9` facilities |
| [`docs/ROOM_ASSET_REQUIREMENTS.md`](docs/ROOM_ASSET_REQUIREMENTS.md) | Blender `.glb` scale, pivot, node naming &amp; Draco compression specification |
| [`docs/BOOKING_SYSTEM.md`](docs/BOOKING_SYSTEM.md) | Availability rules, 15-min holds, `BEGIN IMMEDIATE` locks &amp; signed webhooks |
| [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md) | Full REST API specification and request/response payload contracts |
| [`docs/SECURITY.md`](docs/SECURITY.md) | `scrypt` admin auth, 48-char reservation token isolation, webhook HMAC &amp; URL validation |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Production deployment checklist, Postgres/libSQL serverless notes &amp; live keys |
| [`docs/OWNER_GUIDE.md`](docs/OWNER_GUIDE.md) | Toggling 3D bathtubs, editing rates, blocking dates &amp; refund workflows via `/admin` |
| [`docs/QA_CHECKLIST.md`](docs/QA_CHECKLIST.md) | Repository baseline automated Playwright concurrency, security &amp; Lighthouse audit log |

</details>

---

<div align="center">

**THE GRAND HOTEL** · *Aurelia Coastal Palace (Concept Demo Property)* · Built with Next.js 16.5, React Three Fiber &amp; `node:sqlite`

</div>
