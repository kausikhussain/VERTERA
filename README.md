# THE GRAND HOTEL — Aurelia Coastal Palace (Concept Demo Property)

An immersive interactive 3D hospitality exploration and room reservation platform built with **Next.js App Router (TypeScript)**, **React Three Fiber / Three.js**, **GSAP ScrollTrigger**, and a relational **SQLite (`node:sqlite`)** operational backend.

> **Important Honest Disclosure:**
> All brand copy, pricing defaults, architectural room layouts, and gallery imagery in this repository belong to an **editable Concept Demo Property**. No real merchant gateway charges or physical property PMS credentials are active out of the box. See [OWNER_GUIDE.md](docs/OWNER_GUIDE.md) and [ROOM_ASSET_REQUIREMENTS.md](docs/ROOM_ASSET_REQUIREMENTS.md) for replacing demo furniture/rooms with custom Blender `.glb` models, photography, and live deployment credentials.

---

## Key Capabilities

- **Continuous Architectural Exploration:** Full 7-level coastal exterior (`G` through `L06`), interactive 3D floor cutaway, walkable central guest corridor, click-to-open suite entrance doors, oak-parquet bedroom, conditional living/dining salons, **walk-through connected stone bathroom** (vanity, rain shower, conditional soaking bath strictly controlled per database room row), cantilevered ocean terrace, and 9 interactive hotel facilities.
- **Five Exploration Modes:**
  1. **Guided Tour** (`8` curated stops + 8-stage `ScrollTrigger` editorial journey supporting forward & reverse scroll).
  2. **Free Explore** (`WASD` / Arrow movement + pointer/touch look + mobile Virtual Joystick with doorway & balcony collision containment).
  3. **Floor Explorer** (level selection rail + smooth 3D architectural slice cutaway).
  4. **Room Tour** (camera zone presets filtered dynamically per room's database bathroom & suite configuration + interactive material/dimension pins).
  5. **Interactive Floor Plan** (zoomable/pannable 2D SVG blueprint bidirectionally synced to the 3D scene).
- **Day / Sunset / Night Atmospheres:** Real lighting rigs, custom horizon sky shader domes, procedural IBL `<Lightformer>` reflections, and warm practical sconces/coves.
- **Real Availability & Transactional Reservation Engine:** Integer-paise server pricing (GST 18% + concierge fee), `BEGIN IMMEDIATE` SQLite race-condition locking, 15-minute checkout holds, HMAC-SHA256 signed webhook verification (`sandbox_razorpay`), idempotency keys, token-isolated guest receipts, and salted `scrypt` Admin CMS (`/admin`).
- **Zero E-Commerce Pattern:** Strictly hospitality-only — zero shopping carts, product catalogs, or Add-to-Cart mechanics.

---

## Local Development Setup

```bash
cd grand-hotel
npm install
cp .env.example .env.local   # Configure or review local sandbox defaults
npm run build
npm run start                # Serves production build at http://127.0.0.1:3100
```

- Guest 3D Experience: `http://127.0.0.1:3100/`
- Admin Operations CMS: `http://127.0.0.1:3100/admin` (credentials seeded from `ADMIN_DEMO_EMAIL` / `ADMIN_DEMO_PASSWORD` in `.env.local`).

---

## Documentation Index

| Document | Coverage |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System boundaries, Next.js + Three.js + SQLite data flow |
| [HOTEL_DATA_MODEL.md](docs/HOTEL_DATA_MODEL.md) | Complete 25-table relational database schema |
| [3D_ENVIRONMENT_GUIDE.md](docs/3D_ENVIRONMENT_GUIDE.md) | Lighting modes, procedural PBR textures, camera collision, GLB hooks |
| [FLOOR_AND_ROOM_MAPPING.md](docs/FLOOR_AND_ROOM_MAPPING.md) | Spatial coordinates of Levels G–06, 15 rooms, and 9 facilities |
| [ROOM_ASSET_REQUIREMENTS.md](docs/ROOM_ASSET_REQUIREMENTS.md) | Exact Blender `.glb` scale, pivot, naming & Draco compression rules |
| [BOOKING_SYSTEM.md](docs/BOOKING_SYSTEM.md) | Availability rules, 15-min holds, double-booking concurrency, webhooks |
| [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) | Full REST API specification and payload contracts |
| [SECURITY.md](docs/SECURITY.md) | Cookie auth, `scrypt`, reservation token isolation, webhook HMAC |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Production deployment checklist, Postgres migration notes, live keys |
| [OWNER_GUIDE.md](docs/OWNER_GUIDE.md) | Managing rooms, bathtub visibility, pricing, blocks & assets via `/admin` |
| [QA_CHECKLIST.md](docs/QA_CHECKLIST.md) | Automated Playwright screenshots, security, concurrency & Lighthouse log |
