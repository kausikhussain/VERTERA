# Architecture Overview — THE GRAND HOTEL

## 1. High-Level Stack

- **Presentation & 3D World (`src/components/three/`, `src/components/ui/`):**
  - **Next.js 16.5 (App Router, React 19, TypeScript strict)** renders the initial `PropertySnapshot` directly on the server from SQLite (`export const dynamic = 'force-dynamic'`).
  - **Three.js + `@react-three/fiber` + `@react-three/drei`** maintain one persistent GPU `<Canvas>` (`src/components/three/HotelWorldCanvas.tsx`) across Exterior, Floor Cutaway, Corridor Walkthrough, Suite Interior + Connected Bathroom, and Facility Pavilions.
  - **GSAP + `ScrollTrigger`** drives an optional 8-stage editorial walkthrough (`ScrollStoryOverlay.tsx`) synced seamlessly with camera states.
  - **Accessible Non-3D Fallback:** Every room category, room unit, opening hour, and reservation flow is also accessible via DOM controls (`RoomsAndFacilitiesDrawer.tsx`, `BookingModal.tsx`) or if WebGL acceleration is disabled.
- **State Synchronization (`src/store/HotelContext.tsx`):**
  - Central React context holds `snapshot`, `lightingMode`, `explorationMode`, `sceneView`, active floor/room/facility IDs, `inspectedObject`, and `refreshSnapshot()`.
- **Backend API & Persistence (`src/app/api/`, `src/lib/`):**
  - **SQLite (`node:sqlite` `DatabaseSync` with `WAL` mode + `PRAGMA busy_timeout = 5000`):** 25 normalized tables initialized and idempotently seeded on first boot (`src/db/schema.sql`, `src/db/seed.ts`).
  - **Booking & Payment Services:** Server-only fee/GST computation (`src/lib/booking.ts`), `BEGIN IMMEDIATE` transaction isolation for conflict prevention, HMAC-SHA256 signed webhook verification (`src/lib/payment.ts`), and `scrypt`-hashed `HttpOnly` cookie sessions (`src/lib/auth.ts`).

## 2. File & Directory Map

```text
grand-hotel/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Server-rendered property entry into 3D experience
│   │   ├── admin/page.tsx            # Authenticated Admin CRUD portal
│   │   └── api/                      # Public booking, signed webhooks & Admin APIs
│   ├── components/
│   │   ├── GrandHotelApp.tsx         # Client hydration boundary & dynamic Canvas mount
│   │   ├── three/                    # LightingRig, Exterior, Corridor, RoomInterior, Facilities, CameraRig
│   │   └── ui/                       # HUD, FloorPlanModal, BookingModal, ScrollStory, Joystick, Gallery
│   ├── db/
│   │   ├── schema.sql                # 25 relational DDL tables & performance indexes
│   │   └── seed.ts                   # Idempotent property seed & scrypt admin user setup
│   ├── lib/
│   │   ├── db.ts                     # DatabaseSync singleton + getPropertySnapshot()
│   │   ├── auth.ts                   # scrypt password hashing, HMAC session tokens, audit logger
│   │   ├── booking.ts                # Date checks, hold expiration, atomic holds, token lookup
│   │   ├── payment.ts                # Payment initiation, HMAC webhook verification, sandbox trigger
│   │   ├── format.ts                 # Integer-paise formatting & UTC date helpers
│   │   └── textures.ts               # Cached deterministic Canvas PBR architectural textures
│   ├── store/HotelContext.tsx        # Guided stops, camera/mode actions, live property context
│   └── types/hotel.ts                # Shared strict TypeScript domain contracts
├── public/images/renders/            # Real WebGL-captured illustrative .webp room & facility stills
└── docs/                             # Engineering, operations, 3D asset & QA documentation
```
