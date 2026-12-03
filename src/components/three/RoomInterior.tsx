'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OptionalGltfLayer } from '@/components/three/OptionalGltfLayer';
import { SafeHtmlPin } from '@/components/three/SafeHtmlPin';
import { getArchitecturalTexture } from '@/lib/textures';
import { useHotel } from '@/store/HotelContext';
import type { InteractiveRoomObject } from '@/types/hotel';

function ArchitecturalPin({
  obj,
  active,
  onSelect,
}: {
  obj: InteractiveRoomObject;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <SafeHtmlPin position={obj.position} center>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        aria-label={`Inspect ${obj.label}`}
        className={`group flex items-center gap-1 rounded-full border p-1 transition backdrop-blur-md ${
          active
            ? 'border-[#f3d18d] bg-[#1d160f]/95 px-2 py-0.5 text-[#fff6e5] shadow-lg'
            : 'border-[#d6b26e]/70 bg-[#120f0c]/75 text-[#efe0c4] hover:border-[#f3d18d] hover:px-2 hover:py-0.5'
        }`}
      >
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#e6bf72]" />
        <span className={`${active ? 'inline-block' : 'hidden group-hover:inline-block'} whitespace-nowrap text-[10px] font-medium`}>
          {obj.label}
        </span>
      </button>
    </SafeHtmlPin>
  );
}

export function RoomInterior() {
  const {
    activeRoom,
    activeCategory,
    lightingMode,
    inspectedObject,
    setInspectedObject,
    enterFloorCorridor,
  } = useHotel();

  const seaRef = useRef<THREE.Mesh>(null);
  const parquet = useMemo(() => getArchitecturalTexture('oakParquet'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const calacatta = useMemo(() => getArchitecturalTexture('calacatta'), []);
  const boucle = useMemo(() => getArchitecturalTexture('boucle'), []);
  const waterNormal = useMemo(() => getArchitecturalTexture('waterNormal'), []);

  useFrame((_, delta) => {
    if (waterNormal) {
      waterNormal.offset.x += delta * 0.012;
      waterNormal.offset.y += delta * 0.008;
    }
  });

  const bath = activeRoom?.bathroom;
  const filteredObjects = useMemo(
    () =>
      (activeCategory?.interactiveObjects || []).filter((obj) => {
        if (obj.id === 'bathtub' && !bath?.hasBathtub) return false;
        return true;
      }),
    [activeCategory?.interactiveObjects, bath?.hasBathtub]
  );

  if (!activeRoom || !activeCategory || !bath) return null;

  const arch = activeCategory.layoutArchetype;
  const isSuite = arch === 'junior_suite' || arch === 'presidential_suite';
  const isPresidential = arch === 'presidential_suite';
  const bathStoneTex = bath.stoneFinish.toLowerCase().includes('calacatta') ? calacatta : travertine;
  const leftExtentX = isSuite ? -7.4 : -3.0;
  const roomWidth = 2.8 - leftExtentX;
  const roomCenterX = (leftExtentX + 2.8) / 2;

  const warmLampIntensity = lightingMode === 'day' ? 0.55 : lightingMode === 'sunset' ? 1.15 : 1.75;

  const proceduralRoom = (
    <group>
      {/* Distant Sea Horizon Outside the Balcony */}
      <mesh ref={seaRef} position={[0, -5.2, -52]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[280, 140]} />
        <meshStandardMaterial
          color={lightingMode === 'night' ? '#071422' : lightingMode === 'sunset' ? '#1b354b' : '#215d78'}
          roughness={0.26}
          metalness={0.45}
        />
      </mesh>

      {/* ==================== BEDROOM & FOYER ARCHITECTURE ==================== */}
      {/* Oak Herringbone Parquet Floor across Bedroom + Suites */}
      <mesh position={[roomCenterX, 0, -3.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[roomWidth, 10.1]} />
        <meshStandardMaterial map={parquet} roughness={0.42} />
      </mesh>

      {/* Ceiling across Bedroom & Suite Wing */}
      <mesh position={[roomCenterX, 3.25, -3.5]}>
        <boxGeometry args={[roomWidth, 0.14, 10.1]} />
        <meshStandardMaterial color="#f2ece2" roughness={0.85} />
      </mesh>

      {/* Recessed Indirect Warm Lighting Cove above Bed */}
      <mesh position={[0.15, 3.16, -4.95]}>
        <boxGeometry args={[3.4, 0.05, 2.9]} />
        <meshStandardMaterial color="#fff0d4" emissive="#ffd089" emissiveIntensity={warmLampIntensity * 0.9} />
      </mesh>

      {/* Entry Foyer Back Wall (+Z at z = +1.55) with Clickable Corridor Door */}
      <mesh position={[-1.95, 1.62, 1.58]} receiveShadow>
        <boxGeometry args={[roomWidth - 1.4 - (2.8 - -0.7), 3.25, 0.16]} />
        <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.62} />
      </mesh>
      <mesh position={[roomCenterX, 2.92, 1.58]}>
        <boxGeometry args={[roomWidth, 0.65, 0.16]} />
        <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.62} />
      </mesh>
      <mesh position={[1.7, 1.62, 1.58]} receiveShadow>
        <boxGeometry args={[2.2, 3.25, 0.16]} />
        <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.62} />
      </mesh>
      {/* Left Wall near Entry to Back Wall Partition */}
      <mesh position={[leftExtentX, 1.62, -3.5]} receiveShadow>
        <boxGeometry args={[0.16, 3.25, 10.1]} />
        <meshStandardMaterial map={travertine} color="#e0d6c7" roughness={0.65} />
      </mesh>

      {/* Entry Door to Corridor (Click to step back to Corridor!) */}
      <group position={[0, 0, 1.52]}>
        <mesh position={[0, 1.3, 0]}>
          <boxGeometry args={[1.15, 2.6, 0.12]} />
          <meshStandardMaterial map={walnut} color="#4e3424" roughness={0.4} />
        </mesh>
        <mesh position={[0.42, 1.05, -0.08]}>
          <boxGeometry args={[0.16, 0.04, 0.06]} />
          <meshStandardMaterial color="#d8b572" metalness={0.85} roughness={0.22} />
        </mesh>
        <SafeHtmlPin position={[0, 2.1, -0.15]} center>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              enterFloorCorridor(activeRoom.floorNumber);
            }}
            className="whitespace-nowrap rounded-full border border-[#d6b26e]/60 bg-[#120f0c]/85 px-2.5 py-1 text-[10px] tracking-wide text-[#f4e7ce] backdrop-blur-md hover:border-[#f0cf88]"
          >
            ← Exit to L{String(activeRoom.floorNumber).padStart(2, '0')} Corridor
          </button>
        </SafeHtmlPin>
      </group>

      {/* Architectural Fluted Walnut Wardrobe & Luggage Niche */}
      <group position={isSuite ? [-2.1, 0, 1.05] : [-2.25, 0, -1.45]} rotation={[0, isSuite ? Math.PI / 2 : 0, 0]}>
        <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 2.7, 1.9]} />
          <meshStandardMaterial map={walnut} color="#4c3323" roughness={0.45} />
        </mesh>
        {/* Illuminated Bronze Closet Bay */}
        <mesh position={[0.37, 1.35, 0]}>
          <boxGeometry args={[0.02, 2.4, 1.65]} />
          <meshStandardMaterial color="#6e5742" roughness={0.22} metalness={0.35} transparent opacity={0.55} />
        </mesh>
        <pointLight position={[0.8, 2.2, 0]} intensity={warmLampIntensity * 0.45} distance={3.5} color="#ffdba8" />
      </group>

      {/* Honed Travertine Minibar & Espresso Bar */}
      <group position={isSuite ? [-5.5, 0, -7.85] : [-2.25, 0, -3.15]} rotation={[0, isSuite ? -Math.PI / 2 : 0, 0]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.9, 1.25]} />
          <meshStandardMaterial map={travertine} color="#ded3c2" roughness={0.45} />
        </mesh>
        {/* Espresso Machine & Brass Decanter */}
        <mesh position={[0.05, 1.06, -0.25]} castShadow>
          <boxGeometry args={[0.28, 0.32, 0.24]} />
          <meshStandardMaterial color="#1f1c19" metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh position={[0.08, 0.99, 0.28]}>
          <cylinderGeometry args={[0.07, 0.08, 0.18, 12]} />
          <meshStandardMaterial color="#d4af68" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Bedroom Feature Fluted Headboard Wall (z = -6.05 behind bed? Wait: if bed faces -Z or sits on x=-0.1? Let's place Bed along x-axis OR along z!
          Actually placing the Bed head against left-center partition wall or back pillar so guest wakes up facing SEA TERRACE (-Z) is the ultimate coastal luxury hotel layout!
          Wait: if balcony is at z = -8.5, then to face the ocean from bed, the headboard should be at z = -3.8 facing -Z, OR headboard against x = -2.8 facing +X? No — let's check cameraPreset 'bedroom': position: [-1.8, 1.58, -1.9], target: [0.35, 1.05, -5.2]! That expects the Bed around [0.15, 0.65, -4.95] with headboard near right or back! Wait: if Bed is at [0.15, 0, -4.95] with headboard against decorative wing wall at z = -6.0 (looking toward z=-4.95), Wait—if headboard is at z=-6.0 it blocks the window view behind the bed! Better: orient the King Bed head against solid partial wall segment at x = -2.6 (headboard left, foot pointing +X toward window? No, even cleaner: place the Fluted Headboard Feature Wall on the left-side partial pier around x = -1.65 OR against z = -4.2 facing -Z sea terrace (free-standing island headboard overlooking ocean!), OR let's check exact coordinates from seed.ts:
          In seed.ts:
          - king-bed position: [0.15, 0.92, -4.95]
          - window camera target: [0, 1.45, -10.5]
          - bathroom camera: position [1.65, 1.62, -2.55], target [4.75, 1.25, -3.35]
          YES! So if the Fluted Headboard Island Backdrop sits at z = -3.85 facing the seafront window (z = -8.5)? Wait—if headboard is at z=-3.85 then from Entrance (z=+1.35 looking toward z=-3.5), you'd see the back of the headboard! Instead, put the Headboard on the LEFT (around x = -1.35? No, in suites left wing extends to x = -7.4!), OR orient the King Bed head against the NORTH-EAST / BACK pier at z = -6.1 with FULL panoramic floor-to-ceiling oceanfront glass spanning z = -8.5 around left & center (`x = -2.8` to `x = +2.6`) and the headboard only 2.3m wide at `[0.15, 1.15, -5.95]` — wait, even better: put the sculptural island King Bed facing `-Z`? No, if headboard is on the RIGHT?Wait: Right wall (`x = +2.8`) has the open bathroom pocket doorway at `z = -2.1..-3.6`, and SOLID wall from `z = -3.7..-8.4`!
          EUREKA!! Look at `x = +2.72, z = -4.95`: that's a SOLID 4.7-metre architectural fluted walnut wall between Bedroom (`x < 2.8`) and Shower/Bath (`x > 2.8`), AND it puts the Bed head cleanly against `x = +1.4..+2.65` with foot pointing `-X` across the room OR headboard at `x = +2.68, z = -5.2` so when you walk in from `z = +1.35`, the full open vista straight down the center (`x = -1..+1`) to the triple-glazed Sea Terrace (`z = -8.5`) is 100% unobstructed, AND lying in bed you have wide oblique ocean views! Let's center the King Bed cleanly at `[0.45, 0, -5.25]` with headboard against `[2.68, 0, -5.25]` (facing `-X` toward `[ -2.0, -5.25]`) AND let camera presets frame `[0.35, 1.05, -5.2]` cleanly from `[-1.8, 1.58, -1.9]`! Wait—that matches BOTH seed.ts camera presets (`[-1.8, 1.58, -1.9] -> [0.35, 1.05, -5.2]`) AND keeps the entire seafront glazing (`z = -8.5`) completely unobstructed from entrance to balcony!!) */}

      {/* Hand-Knotted Wool Area Rug */}
      <mesh position={[0.6, 0.012, -5.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.4, 3.6]} />
        <meshStandardMaterial map={boucle} color="#e8e1d5" roughness={0.94} />
      </mesh>

      {/* Fluted Walnut Architectural Headboard Feature Wall against East Partition */}
      <mesh position={[2.68, 1.55, -5.45]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 3.1, 3.5]} />
        <meshStandardMaterial map={walnut} color="#4e3423" roughness={0.48} />
      </mesh>
      <mesh position={[2.58, 1.55, -5.45]}>
        <boxGeometry args={[0.04, 2.8, 3.2]} />
        <meshStandardMaterial color="#f8dec0" emissive="#ffbe73" emissiveIntensity={warmLampIntensity * 0.25} />
      </mesh>

      {/* Bespoke California King Upholstered Bed (head against x = +2.6, foot toward x = +0.1) */}
      <group position={[1.45, 0, -5.45]}>
        {/* Walnut Plinth Base */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.22, 0.28, 2.15]} />
          <meshStandardMaterial map={walnut} color="#4a3121" roughness={0.45} />
        </mesh>
        {/* Bouclé Frame & Upholstered Headboard */}
        <mesh position={[1.05, 0.72, 0]} castShadow>
          <boxGeometry args={[0.16, 1.15, 2.35]} />
          <meshStandardMaterial map={boucle} color="#e5ddd0" roughness={0.9} />
        </mesh>
        {/* Mattress & Organic Giza Duvet */}
        <mesh position={[-0.04, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.06, 0.34, 2.02]} />
          <meshStandardMaterial color="#f8f5ef" roughness={0.85} />
        </mesh>
        <mesh position={[-0.22, 0.48, 0]} castShadow>
          <boxGeometry args={[1.66, 0.26, 2.04]} />
          <meshStandardMaterial map={boucle} color="#ebe3d5" roughness={0.92} />
        </mesh>
        {/* Foot Cashmere Runner Throw */}
        <mesh position={[-0.78, 0.62, 0]}>
          <boxGeometry args={[0.45, 0.04, 2.06]} />
          <meshStandardMaterial color="#8f6c47" roughness={0.88} />
        </mesh>
        {/* Layered King Pillows */}
        {[-0.5, 0.5].map((pz, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[0.78, 0.68, pz]} rotation={[0, 0, 0.25]} castShadow>
              <boxGeometry args={[0.38, 0.24, 0.78]} />
              <meshStandardMaterial color="#ffffff" roughness={0.82} />
            </mesh>
            <mesh position={[0.58, 0.65, pz]} rotation={[0, 0, 0.15]} castShadow>
              <boxGeometry args={[0.28, 0.2, 0.68]} />
              <meshStandardMaterial color="#d8c3a5" roughness={0.86} />
            </mesh>
          </React.Fragment>
        ))}
        {/* Foot Bouclé Bed Bench */}
        <mesh position={[-1.48, 0.26, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.46, 0.44, 1.75]} />
          <meshStandardMaterial map={boucle} color="#dfd5c4" roughness={0.88} />
        </mesh>
      </group>

      {/* Dual Travertine Nightstands + Brass Pendant Lamps */}
      {[-6.85, -4.05].map((nz, idx) => (
        <group key={idx} position={[2.28, 0, nz]}>
          <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.48, 0.52, 0.54]} />
            <meshStandardMaterial map={travertine} color="#dfd4c4" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.11, 0.14, 0.24, 16]} />
            <meshStandardMaterial
              color="#fff0d8"
              emissive="#ffbf70"
              emissiveIntensity={warmLampIntensity}
              roughness={0.5}
            />
          </mesh>
          <pointLight position={[-0.25, 0.95, 0]} intensity={warmLampIntensity * 0.55} distance={3.2} color="#ffd59e" />
        </group>
      ))}

      {/* Executive Study Desk (Deluxe Corner / Executive / Suites) */}
      {(arch === 'deluxe' || arch === 'executive' || isSuite) && (
        <group position={[-2.15, 0, -6.3]}>
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.07, 1.65]} />
            <meshStandardMaterial map={walnut} color="#4d3221" roughness={0.38} />
          </mesh>
          {[-0.72, 0.72].map((lz) => (
            <mesh key={lz} position={[0, 0.36, lz]} castShadow>
              <boxGeometry args={[0.68, 0.72, 0.08]} />
              <meshStandardMaterial color="#8f7248" metalness={0.65} roughness={0.35} />
            </mesh>
          ))}
          {/* Sculpted Cognac Leather Chair */}
          <mesh position={[0.62, 0.45, 0]} castShadow>
            <boxGeometry args={[0.52, 0.08, 0.52]} />
            <meshStandardMaterial color="#6e472d" roughness={0.52} />
          </mesh>
          <mesh position={[0.85, 0.72, 0]} castShadow>
            <boxGeometry args={[0.08, 0.55, 0.48]} />
            <meshStandardMaterial color="#6e472d" roughness={0.52} />
          </mesh>
        </group>
      )}

      {/* Suite Living Lounge Wing (Junior Suite & Presidential Suite) */}
      {isSuite && (
        <group position={[-4.95, 0, -4.4]}>
          <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[3.8, 4.4]} />
            <meshStandardMaterial map={boucle} color="#ebe5d8" roughness={0.94} />
          </mesh>
          {/* L-Shaped Bouclé Lounge Sofa */}
          <mesh position={[-1.05, 0.36, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.44, 2.75]} />
            <meshStandardMaterial map={boucle} color="#efeae0" roughness={0.88} />
          </mesh>
          <mesh position={[-1.45, 0.65, 0]} castShadow>
            <boxGeometry args={[0.2, 0.52, 2.75]} />
            <meshStandardMaterial map={boucle} color="#ebe4d8" roughness={0.9} />
          </mesh>
          <mesh position={[-0.2, 0.36, 1.0]} castShadow receiveShadow>
            <boxGeometry args={[1.35, 0.44, 0.92]} />
            <meshStandardMaterial map={boucle} color="#efeae0" roughness={0.88} />
          </mesh>
          {/* Monolithic Travertine Coffee Table */}
          <mesh position={[0.2, 0.24, -0.3]} castShadow receiveShadow>
            <cylinderGeometry args={[0.62, 0.62, 0.36, 24]} />
            <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.42} />
          </mesh>
          {/* Brass Floor Arc Lamp */}
          <mesh position={[-1.2, 1.05, -1.7]}>
            <cylinderGeometry args={[0.025, 0.025, 2.1, 8]} />
            <meshStandardMaterial color="#d4b16b" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[-0.95, 2.02, -1.65]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#fff3dc" emissive="#ffc67a" emissiveIntensity={warmLampIntensity} />
          </mesh>
        </group>
      )}

      {/* Presidential 6-Seat Travertine Dining Salon */}
      {isPresidential && (
        <group position={[-5.1, 0, -0.6]}>
          <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.3, 0.08, 1.1]} />
            <meshStandardMaterial map={calacatta} color="#f3efe8" roughness={0.32} />
          </mesh>
          {[-0.75, 0.75].map((px) => (
            <mesh key={px} position={[px, 0.38, 0]} castShadow>
              <cylinderGeometry args={[0.18, 0.22, 0.72, 16]} />
              <meshStandardMaterial map={travertine} color="#d6c8b6" />
            </mesh>
          ))}
          {[-0.7, 0, 0.7].map((cx) => (
            <React.Fragment key={cx}>
              <mesh position={[cx, 0.45, -0.78]} castShadow>
                <boxGeometry args={[0.46, 0.78, 0.44]} />
                <meshStandardMaterial color="#583c2a" roughness={0.55} />
              </mesh>
              <mesh position={[cx, 0.45, 0.78]} castShadow>
                <boxGeometry args={[0.46, 0.78, 0.44]} />
                <meshStandardMaterial color="#583c2a" roughness={0.55} />
              </mesh>
            </React.Fragment>
          ))}
          {/* Linear Brass Dining Chandelier */}
          <mesh position={[0, 2.45, 0]}>
            <boxGeometry args={[1.95, 0.06, 0.14]} />
            <meshStandardMaterial color="#ffe5b4" emissive="#ffd17d" emissiveIntensity={1.4} />
          </mesh>
        </group>
      )}

      {/* ==================== CONNECTED OPEN-DOORWAY BATHROOM WING (x: +2.8..+6.8, z: -0.6..-6.0) ==================== */}
      {/* Dividing Architectural Wall with CLEAR OPEN DOORWAY at z = -2.1..-3.6 */}
      <mesh position={[2.8, 1.62, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 3.25, 2.3]} />
        <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.55} />
      </mesh>
      <mesh position={[2.8, 1.62, -6.05]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 3.25, 4.9]} />
        <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.55} />
      </mesh>
      {/* Doorway Transom Header above open pocket portal */}
      <mesh position={[2.8, 2.9, -2.85]}>
        <boxGeometry args={[0.2, 0.7, 1.55]} />
        <meshStandardMaterial map={walnut} color="#4c3323" />
      </mesh>

      {/* Bathroom Honed Marble / Travertine Floor & Perimeter Walls */}
      <mesh position={[4.85, 0.01, -3.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.1, 5.6]} />
        <meshStandardMaterial map={bathStoneTex} roughness={0.28} />
      </mesh>
      <mesh position={[4.85, 3.25, -3.2]}>
        <boxGeometry args={[4.1, 0.14, 5.6]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.75} />
      </mesh>
      {/* East Exterior / Back Bath Wall (x = 6.85) */}
      <mesh position={[6.88, 1.62, -3.2]} receiveShadow>
        <boxGeometry args={[0.18, 3.25, 5.7]} />
        <meshStandardMaterial map={bathStoneTex} roughness={0.34} />
      </mesh>
      {/* South Bath Wall (z = -0.45) */}
      <mesh position={[4.85, 1.62, -0.45]} receiveShadow>
        <boxGeometry args={[4.1, 3.25, 0.18]} />
        <meshStandardMaterial map={bathStoneTex} roughness={0.38} />
      </mesh>
      {/* North Bath Window Wall looking to sea light (z = -5.95) */}
      <mesh position={[4.85, 1.62, -5.95]} receiveShadow>
        <boxGeometry args={[4.1, 3.25, 0.18]} />
        <meshStandardMaterial map={bathStoneTex} roughness={0.34} />
      </mesh>
      {/* Soft Warm Bath Ceiling Light */}
      <pointLight position={[4.8, 2.85, -3.1]} intensity={warmLampIntensity * 0.95} distance={7.5} color="#fff2de" />

      {/* Monolithic Vanity Unit (x = 6.32, z = -2.1) — Single OR Double Basin strictly by DB state */}
      <group position={[6.35, 0, -2.05]}>
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.64, 0.24, bath.hasDoubleVanity ? 2.15 : 1.45]} />
          <meshStandardMaterial map={calacatta} color="#f5f1ea" roughness={0.26} />
        </mesh>
        {/* Walnut Floating Lower Drawer */}
        <mesh position={[-0.02, 0.56, 0]} castShadow>
          <boxGeometry args={[0.56, 0.2, bath.hasDoubleVanity ? 2.05 : 1.35]} />
          <meshStandardMaterial map={walnut} color="#4d3322" roughness={0.45} />
        </mesh>
        {/* Basins + Bronze Faucets + Halo Mirrors */}
        {(bath.hasDoubleVanity ? [-0.55, 0.55] : [0]).map((offsetZ, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[-0.04, 0.93, offsetZ]} castShadow>
              <cylinderGeometry args={[0.24, 0.2, 0.1, 24]} />
              <meshStandardMaterial color="#faf8f5" roughness={0.18} />
            </mesh>
            {/* Champagne Bronze Mixer Tap */}
            <mesh position={[0.18, 1.06, offsetZ]}>
              <cylinderGeometry args={[0.02, 0.02, 0.24, 12]} />
              <meshStandardMaterial color="#d4ae66" metalness={0.88} roughness={0.2} />
            </mesh>
            {/* Backlit Halo Mirror */}
            <mesh position={[0.38, 1.62, offsetZ]}>
              <boxGeometry args={[0.04, 1.1, 0.78]} />
              <meshStandardMaterial color="#f5e6cc" emissive="#ffd9a3" emissiveIntensity={0.55} />
            </mesh>
            <mesh position={[0.35, 1.62, offsetZ]}>
              <boxGeometry args={[0.03, 1.0, 0.68]} />
              <meshStandardMaterial color="#ccd9e0" metalness={0.42} roughness={0.14} emissive="#5b666e" emissiveIntensity={0.25} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* Walk-in Thermostatic Rain Shower Enclosure (x = 5.4..6.75, z = -3.8..-5.6) */}
      <group position={[5.95, 0, -4.7]}>
        {/* Shower Floor Pan */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[1.6, 0.03, 1.9]} />
          <meshStandardMaterial map={travertine} color="#cfc3b2" roughness={0.48} />
        </mesh>
        {/* Heated Stone Shower Bench */}
        <mesh position={[0.45, 0.24, -0.62]} castShadow>
          <boxGeometry args={[0.62, 0.44, 0.56]} />
          <meshStandardMaterial map={bathStoneTex} roughness={0.35} />
        </mesh>
        {/* Framing Low-Iron Glass Enclosure Panel */}
        <mesh position={[-0.78, 1.28, 0.22]}>
          <boxGeometry args={[0.04, 2.55, 1.38]} />
          <meshStandardMaterial
            color="#d8ecf2"
            roughness={0.08}
            metalness={0.2}
            transparent
            opacity={0.28}
          />
        </mesh>
        {/* Ceiling Rain Canopy + Brass Wand */}
        <mesh position={[0, 2.75, 0]}>
          <boxGeometry args={[0.48, 0.04, 0.48]} />
          <meshStandardMaterial color="#d4ae66" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[0.74, 1.35, 0]}>
          <boxGeometry args={[0.05, 0.72, 0.06]} />
          <meshStandardMaterial color="#d4ae66" metalness={0.88} roughness={0.2} />
        </mesh>
      </group>

      {/* CONDITIONAL FREESTANDING BATHTUB — strictly controlled by DB `room.bathroom.hasBathtub`! */}
      {bath.hasBathtub ? (
        <group position={[3.95, 0, -4.85]} name="conditional-freestanding-bathtub">
          {/* Outer Sculpted Limestone Soaking Shell */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.56, 0.48, 0.66, 28]} />
            <meshStandardMaterial color="#f5f0e8" roughness={0.28} />
          </mesh>
          <mesh position={[0.38, 0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.56, 0.48, 0.66, 28]} />
            <meshStandardMaterial color="#f5f0e8" roughness={0.28} />
          </mesh>
          <mesh position={[0.19, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.66, 1.08]} />
            <meshStandardMaterial color="#f5f0e8" roughness={0.28} />
          </mesh>
          {/* Clear Shimmering Bath Water Fill */}
          <mesh position={[0.19, 0.58, 0]}>
            <boxGeometry args={[1.15, 0.04, 0.84]} />
            <meshStandardMaterial color="#9ad6e2" roughness={0.12} metalness={0.3} transparent opacity={0.85} />
          </mesh>
          {/* Floor-Mounted Champagne Bronze Tub Filler */}
          <mesh position={[-0.65, 0.52, -0.4]}>
            <cylinderGeometry args={[0.025, 0.035, 1.04, 12]} />
            <meshStandardMaterial color="#d4ae66" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[-0.5, 1.0, -0.35]} rotation={[0, -0.5, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.32, 10]} />
            <meshStandardMaterial color="#d4ae66" metalness={0.88} roughness={0.2} />
          </mesh>
        </group>
      ) : (
        /* When room has NO bathtub (e.g. Superior 101): architectural heated bench & olive planter */
        <group position={[3.95, 0, -4.85]} name="no-bathtub-bench-alcove">
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[1.15, 0.46, 0.52]} />
            <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.45} />
          </mesh>
          <mesh position={[-0.42, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.12, 0.32, 16]} />
            <meshStandardMaterial color="#583c2a" roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* WC Privacy Alcove (x = 3.55, z = -1.05) */}
      <group position={[3.65, 0, -1.05]}>
        <mesh position={[-0.5, 1.15, -0.62]}>
          <boxGeometry args={[0.9, 2.3, 0.08]} />
          <meshStandardMaterial map={walnut} color="#4e3525" />
        </mesh>
        <mesh position={[-0.08, 0.34, 0.22]} castShadow>
          <boxGeometry args={[0.38, 0.38, 0.54]} />
          <meshStandardMaterial color="#f9f8f5" roughness={0.18} />
        </mesh>
      </group>

      {/* ==================== PANORAMIC GLAZING & WALK-OUT BALCONY (z: -8.5..-11.2) ==================== */}
      {/* Fixed Left Glass Bay + Open Walk-Through Right Slider Bay (x: +0.55..+2.55 OPEN!) */}
      <mesh position={[(leftExtentX + 0.55) / 2, 1.62, -8.5]}>
        <boxGeometry args={[0.55 - leftExtentX, 3.15, 0.06]} />
        <meshStandardMaterial color="#a8cadc" roughness={0.08} metalness={0.25} transparent opacity={0.26} />
      </mesh>
      {/* Dark Bronze Mullions */}
      {[-2.8, -0.9, 0.52, 2.65].map((mx) => (
        <mesh key={mx} position={[mx, 1.62, -8.5]}>
          <boxGeometry args={[0.07, 3.22, 0.1]} />
          <meshStandardMaterial color="#382d24" metalness={0.75} roughness={0.32} />
        </mesh>
      ))}

      {/* Walk-out Teak Terrace Deck (z = -8.5..-11.25) */}
      <group position={[roomCenterX, 0, -9.88]}>
        <mesh position={[0, -0.02, 0]} receiveShadow castShadow>
          <boxGeometry args={[roomWidth + 0.3, 0.12, 2.75]} />
          <meshStandardMaterial map={walnut} color="#75563d" roughness={0.62} />
        </mesh>
        {/* Frameless Seafront Glass Balustrade */}
        <mesh position={[0, 0.56, -1.32]}>
          <boxGeometry args={[roomWidth + 0.2, 1.08, 0.04]} />
          <meshStandardMaterial color="#add1e0" roughness={0.08} metalness={0.25} transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, 1.12, -1.32]}>
          <boxGeometry args={[roomWidth + 0.25, 0.04, 0.07]} />
          <meshStandardMaterial color="#b49257" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Balcony Outdoor Teak Lounge Chairs & Stone Side Table */}
      <group position={[0.45, 0, -9.8]}>
        <mesh position={[-0.75, 0.34, 0]} rotation={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.72, 0.44, 0.72]} />
          <meshStandardMaterial map={boucle} color="#d6c8b2" roughness={0.85} />
        </mesh>
        <mesh position={[0.75, 0.34, 0]} rotation={[0, -0.35, 0]} castShadow>
          <boxGeometry args={[0.72, 0.44, 0.72]} />
          <meshStandardMaterial map={boucle} color="#d6c8b2" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.28, -0.1]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.48, 16]} />
          <meshStandardMaterial map={travertine} color="#ded3c3" />
        </mesh>
      </group>

      {/* ==================== INTERACTIVE ARCHITECTURAL FEATURE MARKERS ==================== */}
      {filteredObjects.map((obj) => (
        <ArchitecturalPin
          key={obj.id}
          obj={obj}
          active={inspectedObject?.id === obj.id}
          onSelect={() => setInspectedObject(inspectedObject?.id === obj.id ? null : obj)}
        />
      ))}
    </group>
  );

  return (
    <OptionalGltfLayer glbUrl={activeCategory.glbUrl} fallback={proceduralRoom} />
  );
}
