# Floor, Room & Facility Spatial Mapping

All units below map **1 unit = 1 metre** inside Three.js and correspond directly to seeded records in `src/db/seed.ts`.

## Vertical Elevation Stack

| Level | Code | Elevation Y | Height | Primary Usage | Rooms / Facilities |
|---|---|---|---|---|---|
| Ground | `G` | `0.0 m` | `5.4 m` | Arrival & Reception | Grand Reception & Concierge Atrium |
| Level 01 | `01` | `5.4 m` | `3.6 m` | Guest Wing | Rooms `101`, `102`, `103`, `104` (Superior Courtyard King) |
| Level 02 | `02` | `9.0 m` | `3.6 m` | Guest Wing | Rooms `201`, `202`, `203`, `204` (Deluxe Oceanfront King) |
| Level 03 | `03` | `12.6 m` | `3.8 m` | Executive Floor | Rooms `301`, `302`, `303`, `304` (Executive Horizon Corner) |
| Level 04 | `04` | `16.4 m` | `4.2 m` | Signature Suites | Suites `401`, `402` (Junior Harbour), `403` (Presidential Sky) |
| Level 05 | `05` | `20.6 m` | `4.4 m` | Culinary & Business | Brasserie Solis, Café Aurelia, Salon Privé, Aurelia Boardroom |
| Level 06 | `06` | `25.0 m` | `4.6 m` | Sky Wellness & Rooftop | Infinity Sky Pool, Thermal Spa, Skyline Gym, Sunset Terrace |

## Guest Room Local Origin Coordinate Map (`sceneView = 'room'`)

- **Origin `(0, 0, 0)`**: Interior foyer immediately inside the corridor door (`corridor door at z = +1.52`).
- **Wardrobe & Refreshment Bar (`x = -2.25`)**: Dressing bay & travertine espresso bar (`z = -1.45` to `-3.15`).
- **Primary Bedroom (`x ∈ [-2.8, +2.7], z ∈ [0, -8.5]`)**: Walnut fluted feature wall on east partition (`x = +2.68`), King Bed facing sea vista, nightstands, optional Executive Writing Desk.
- **Suite Extension Wings (`x ∈ [-3.0, -7.4]`)**:
  - `junior_suite`: Open-plan bouclé L-lounge + travertine coffee table.
  - `presidential_suite`: Full curved drawing salon + 6-seat Calacatta dining salon + chandelier.
- **Connected Open-Doorway Bathroom (`x ∈ [+2.8, +6.85], z ∈ [-0.45, -5.95]`)**:
  - Pocket Doorway Threshold: `x = 2.8, z ∈ [-3.6, -2.1]`.
  - Monolith Vanity & Mirrors: `x = +6.35, z = -2.05` (Single or Double basin driven by `room.bathroom.hasDoubleVanity`).
  - Walk-in Rain Shower: `x = +5.95, z = -4.70`.
  - Conditional Freestanding Bathtub: `x = +4.14, z = -4.85` — rendered **strictly when `room.bathroom.hasBathtub === true`** (disabled by default on Level 01 Superior rooms; toggleable live via `/admin`).
- **Private Coastal Terrace (`z ∈ [-8.5, -11.25]`)**: Walk-through slider bay `x ∈ [+0.55, +2.55]`.
