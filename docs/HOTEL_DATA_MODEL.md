# Hotel Relational Data Model (25 Tables)

Defined authoritatively in [`src/db/schema.sql`](../src/db/schema.sql) and shared via [`src/types/hotel.ts`](../src/types/hotel.ts).

## Entity Groups

1. **Property & Architectural Hierarchy**
   - `hotels`: Core property identity, demo disclosure banner, tax rate (`tax_bps = 1800`), service fee (`service_fee_paise = 150000`), check-in/out policies.
   - `hotel_floors`: Floors `0..6`, elevations (`elevation_y`), slab height (`slab_height`), public flag, corridor bounds.
   - `floor_plans`: JSON geometry for the bidirectional 2D SVG blueprint (`view_box`, `corridor_bounds_json`, `elevators_json`, `staircases_json`, `exits_json`, `zones_json`).

2. **Accommodations, Connected Bathrooms & 3D Metadata**
   - `room_categories`: Five architectural room tiers (`superior`, `deluxe`, `executive`, `junior_suite`, `presidential_suite`) driving distinct 3D wing geometry, occupancy caps, amenities, and cancellation policy.
   - `rooms`: Physical inventory units (`101..403`), floor FK, wing, corridor door (`door_x`, `door_z`), blueprint rect (`plan_rect_json`), status (`AVAILABLE | MAINTENANCE | OUT_OF_SERVICE`).
   - `bathrooms`: **1-to-1 with `rooms`**, governing `stone_finish`, `has_walk_in_shower`, `has_bathtub` (conditional 3D soaking bath rendering), and `has_double_vanity`.
   - `room_amenities`, `room_media`, `room_3d_assets`: Room feature descriptions, illustrative `.webp` gallery assets, optional owner Blender `.glb` URL (`glb_url`), `camera_presets_json`, and interactive architectural markers (`interactive_objects_json`).

3. **Facilities**
   - `hotel_facilities`: 9 hospitality spaces across Levels `0`, `5`, and `6`, storing 3D world anchor coordinates, blueprint rects, services, reservation rules, and optional `glb_url`.
   - `facility_hours`, `facility_media`: Structured operating hours and illustrative renders.

4. **Pricing, Inventory Blocks, Reservations & Payments**
   - `rate_plans`: Nightly rates stored strictly in integer minor units (`nightly_rate_paise`).
   - `room_inventory`: Per-date room inventory/price override extension table.
   - `availability_blocks`: Admin-managed maintenance/blackout date ranges (`start_date < requested_check_out AND end_date > requested_check_in`).
   - `guests`, `reservations`, `reservation_rooms`, `reservation_holds`: Core booking entities tracking itemized subtotal/tax/fees, lifecycle status (`PENDING_PAYMENT | CONFIRMED | CANCELLED | PAYMENT_FAILED | EXPIRED`), and secret per-booking `access_token`.
   - `payments`, `payment_webhook_events`, `booking_status_history`: Payment initiation records with unique `idempotency_key`, verified webhook deduplication (`event_id` unique constraint + `signature_verified`), and immutable transition history.

5. **Administration & Compliance**
   - `admin_roles`, `admin_users`, `audit_logs`: Role permissions, `scrypt` salted hashes (`salt:derivedHex`), and traceable admin action log.
