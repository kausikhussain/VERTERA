# 3D Model (.glb) & Photography Asset Integration Guide

Because this project was delivered without proprietary hotel photography or an active local Blender CLI installation, **THE GRAND HOTEL** uses detailed procedural Three.js PBR architecture by default and renders real illustrative `.webp` stills from its own 3D engine. Every category (`room_3d_assets.glb_url`) and facility (`hotel_facilities.glb_url`) supports clean drop-in replacement with bespoke Blender `.glb` assets.

## 1. Exporting Compliant `.glb` Files from Blender

1. **Scale & Units:** Metric `1 unit = 1 metre`. Apply all scale/rotation transforms (`Ctrl + A -> Rotation & Scale`).
2. **Coordinate Orientation & Origin:**
   - `+Y` = Up.
   - `-Z` = Oceanfront Horizon / Window Side.
   - `+Z` = Corridor Entry Doorway Side.
   - Floor finished elevation strictly at `y = 0.0`.
   - Origin `(0, 0, 0)` aligned cleanly with the suite foyer threshold (`x = 0, z = 0`) so camera presets and `CameraRig.tsx` doorway collision align cleanly.
3. **Materials & Lighting Baking:**
   - Standard PBR `Principled BSDF` metallic-roughness maps (BaseColor sRGB, Roughness/Metallic/Normal Linear).
   - Keep `max` texture dimensions `<= 2048px` (recommend `1024px` KTX2 / WebP inside GLTF for fast mobile streaming).
   - Do **not** embed giant HDRIs or excessive point lights inside `.glb`; rely on `LightingRig.tsx` for Day / Sunset / Night transitions.
4. **Compression & Polycount Budget:**
   - Enable **Draco Mesh Compression** in Blender glTF 2.0 export settings.
   - Target `<= 120k` triangles per suite model and `<= 18 MB` (ideally `3–8 MB`) per `.glb`.

## 2. Integrating Real Assets into THE GRAND HOTEL

- Place `.glb` files in `grand-hotel/public/models/<asset-name>.glb` (or host on your HTTPS CDN).
- Update `glb_url` via `PATCH /api/admin/rooms` or `PATCH /api/admin/facilities` (e.g., `/models/deluxe-suite-v1.glb`).
- `<OptionalGltfLayer />` automatically mounts valid `.glb` scenes and preserves procedural architecture fallback if a model fails to load.
- Replace `/public/images/renders/*.webp` thumbnails with licensed interior photography and flip `room_media.is_illustrative_render = 0` in the database once real room photos exist.
