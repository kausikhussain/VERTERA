# 3D Environment & Interaction Architecture Guide

## Lighting & Atmosphere Modes (`src/components/three/LightingRig.tsx`)

Visitors can switch cleanly at any runtime moment between **Day**, **Sunset**, and **Night** modes:
- **Sky Shader Dome:** Custom GLSL vertical gradient sphere interpolating top zenith & coastal horizon colors without external HDR network downloads.
- **Procedural Studio IBL:** Uses `<Environment resolution={128} frames={1}>` with warm directional `<Lightformer>` quads so metallic champagne-bronze fixtures and stone surfaces pick up rich natural highlights reliably even offline.
- **Directional + Hemisphere + Practical Warmth:** Sun/moon shadow casting (`1024×1024` directional shadows) paired with in-room bedside pendants, backlit halo bathroom mirrors, under-bed cove strip lighting, corridor sconces, reception onyx backlight, and rooftop fire bowls.

## Procedural Canvas PBR Textures (`src/lib/textures.ts`)

All surface maps are generated once per browser session onto deterministic 512×512 `<canvas>` instances and cached globally:
- `travertine`: Veined warm Roman stone slabs.
- `calacatta`: Pale Calacatta Viola grey/violet veining for luxury suite vanities & counters.
- `walnut`: Fluted smoked European walnut panelling.
- `oakParquet`: Staggered warm plank bedroom flooring.
- `boucle`: Fine cream tactile textile grain for sofas, headboards, and rugs.
- `corridorCarpet`: Patterned wool dark-bronze hallway runner.
- `waterNormal`: Subtle animated dual-axis normal map for the Arabian Sea & heated rooftop infinity pool.

## Camera Modes & Physical Collision Containment (`src/components/three/CameraRig.tsx`)

- **Guided / Floor / Room Presets:** Smooth exponential frame-rate-independent `Vector3.lerp` gliding cleanly across camera presets and exterior angles (automatically snapping immediately when `prefers-reduced-motion: reduce` is active).
- **Free Explore & Virtual Joystick (`VirtualJoystick.tsx`):**
  - Supports **WASD** / **Arrow Keys**, **drag-to-look**, and touch **Virtual Joystick** on phones/tablets.
  - **Enforced Wall & Doorway Bounds (`clampWithCollision`):**
    - Bedroom wing confines walk coordinates inside interior walls (expanding laterally when viewing Junior/Presidential Suites).
    - **Bathroom Partition Wall (`x = 2.8`):** Solid collision prevents passing blindly through stone partitions EXCEPT through the **1.5m open pocket doorway (`z ∈ [-3.6, -2.1]`)**, allowing seamless natural entry from the bedroom directly into the vanity, walk-in shower, and conditional soaking tub.
    - **Balcony Slider Opening (`z = -8.5`):** Confined to the open terrace bay (`x ∈ [0.45, 2.55]`), opening directly out onto the teak seafront balcony.
