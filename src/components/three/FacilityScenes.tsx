'use client';

import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OptionalGltfLayer } from '@/components/three/OptionalGltfLayer';
import { SafeHtmlPin } from '@/components/three/SafeHtmlPin';
import { getArchitecturalTexture } from '@/lib/textures';
import { useHotel } from '@/store/HotelContext';

function GroundLobbyScene({ warm }: { warm: number }) {
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const calacatta = useMemo(() => getArchitecturalTexture('calacatta'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);

  return (
    <group position={[0, 0, 0]}>
      {/* Grand Reception Travertine Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 22]} />
        <meshStandardMaterial map={calacatta} color="#ece5da" roughness={0.28} />
      </mesh>
      {/* Double-Height Atrium Ceiling */}
      <mesh position={[0, 5.4, 0]}>
        <boxGeometry args={[36, 0.2, 22]} />
        <meshStandardMaterial map={walnut} color="#3b281c" />
      </mesh>
      {/* Sculpted Columns */}
      {[-12, -5, 5, 12].map((cx) => (
        <React.Fragment key={cx}>
          <mesh position={[cx, 2.7, -5.5]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 5.4, 16]} />
            <meshStandardMaterial map={travertine} color="#ddd2c1" roughness={0.45} />
          </mesh>
          <mesh position={[cx, 2.7, 5.5]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 5.4, 16]} />
            <meshStandardMaterial map={travertine} color="#ddd2c1" roughness={0.45} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Monolithic Reception Concierge Desk */}
      <mesh position={[0, 0.56, -4.5]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 1.12, 1.35]} />
        <meshStandardMaterial map={calacatta} color="#f1ece4" roughness={0.24} />
      </mesh>
      {/* Backlit Fluted Onyx Wall behind Reception */}
      <mesh position={[0, 2.7, -7.8]}>
        <boxGeometry args={[9.5, 5.2, 0.28]} />
        <meshStandardMaterial color="#f5cf8f" emissive="#ffb960" emissiveIntensity={0.45 + warm * 0.25} roughness={0.4} />
      </mesh>
      <pointLight position={[0, 3.8, -3.5]} intensity={1.8} distance={16} color="#ffdfb3" />
      {/* Lounge Seating Grouping */}
      {[-7.5, 7.5].map((lx) => (
        <group key={lx} position={[lx, 0, 1.5]}>
          <mesh position={[0, 0.34, 0]} castShadow>
            <boxGeometry args={[2.8, 0.48, 1.15]} />
            <meshStandardMaterial color="#ebe2d3" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.24, 1.4]} castShadow>
            <cylinderGeometry args={[0.68, 0.68, 0.36, 20]} />
            <meshStandardMaterial map={travertine} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DiningAndBusinessPavilion({ warm }: { warm: number }) {
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);
  const calacatta = useMemo(() => getArchitecturalTexture('calacatta'), []);

  return (
    <group position={[0, 20.6, 0]}>
      {/* Main Culinary & Executive Floor Slab */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 20]} />
        <meshStandardMaterial map={walnut} color="#583d2b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 4.3, 0]}>
        <boxGeometry args={[36, 0.16, 20]} />
        <meshStandardMaterial color="#2f241c" roughness={0.6} />
      </mesh>

      {/* BRASSERIE SOLIS (North-West Quadrant: x = -7.5, z = -4.5) */}
      <group position={[-7.5, 0, -4.5]}>
        <mesh position={[0, 0.56, 2.2]} castShadow>
          <boxGeometry args={[5.5, 1.12, 1.1]} />
          <meshStandardMaterial map={calacatta} color="#f4efe6" roughness={0.25} />
        </mesh>
        {[-3.2, -0.5, 2.2].map((tx) => (
          <group key={tx} position={[tx, 0, -1.2]}>
            <mesh position={[0, 0.74, 0]} castShadow>
              <cylinderGeometry args={[0.65, 0.65, 0.06, 20]} />
              <meshStandardMaterial map={travertine} color="#e5dacb" />
            </mesh>
            <mesh position={[0, 0.36, 0]}>
              <cylinderGeometry args={[0.09, 0.16, 0.72, 12]} />
              <meshStandardMaterial color="#b99658" metalness={0.8} />
            </mesh>
            <mesh position={[0, 1.85, 0]}>
              <sphereGeometry args={[0.14, 12, 12]} />
              <meshStandardMaterial color="#ffebd2" emissive="#ffc06a" emissiveIntensity={1.2 + warm * 0.4} />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 3.2, 0]} intensity={1.4} distance={14} color="#ffd39a" />
      </group>

      {/* CAFE AURELIA PATISSERIE (North-East Quadrant: x = +7.5, z = -4.5) */}
      <group position={[7.5, 0, -4.5]}>
        <mesh position={[0, 0.58, 1.5]} castShadow>
          <boxGeometry args={[4.6, 1.16, 1.0]} />
          <meshStandardMaterial map={travertine} color="#e8dfd2" />
        </mesh>
        <mesh position={[0, 1.38, 1.5]}>
          <boxGeometry args={[4.2, 0.52, 0.85]} />
          <meshStandardMaterial color="#d8edf5" transparent opacity={0.38} roughness={0.08} metalness={0.2} />
        </mesh>
        {[-2.2, 0.4, 2.6].map((cx) => (
          <mesh key={cx} position={[cx, 0.72, -1.2]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 0.05, 18]} />
            <meshStandardMaterial map={calacatta} />
          </mesh>
        ))}
      </group>

      {/* SALON PRIVE DINING ROOM (South-West: x = -7.5, z = +4.5) */}
      <group position={[-7.5, 0, 4.5]}>
        <mesh position={[0, 0.76, 0]} castShadow>
          <boxGeometry args={[4.8, 0.09, 1.45]} />
          <meshStandardMaterial map={walnut} color="#472d1c" roughness={0.35} />
        </mesh>
        {[-1.6, -0.5, 0.6, 1.7].map((cx) => (
          <React.Fragment key={cx}>
            <mesh position={[cx, 0.48, -0.98]}>
              <boxGeometry args={[0.48, 0.88, 0.45]} />
              <meshStandardMaterial color="#8f6c47" />
            </mesh>
            <mesh position={[cx, 0.48, 0.98]}>
              <boxGeometry args={[0.48, 0.88, 0.45]} />
              <meshStandardMaterial color="#8f6c47" />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* THE AURELIA EXECUTIVE BOARDROOM (South-East: x = +7.5, z = +4.5) */}
      <group position={[7.5, 0, 4.5]}>
        <mesh position={[0, 0.76, 0]} castShadow>
          <boxGeometry args={[5.4, 0.08, 1.8]} />
          <meshStandardMaterial map={travertine} color="#ddd2c2" roughness={0.32} />
        </mesh>
        {/* 4K Presentation Display Wall */}
        <mesh position={[3.9, 1.85, 0]}>
          <boxGeometry args={[0.14, 1.9, 3.8]} />
          <meshStandardMaterial color="#1a222c" emissive="#4d7ba8" emissiveIntensity={0.45} roughness={0.18} />
        </mesh>
        {[-2.0, -0.8, 0.4, 1.6].map((bx) => (
          <React.Fragment key={bx}>
            <mesh position={[bx, 0.5, -1.15]}>
              <boxGeometry args={[0.5, 0.92, 0.5]} />
              <meshStandardMaterial color="#2a231e" />
            </mesh>
            <mesh position={[bx, 0.5, 1.15]}>
              <boxGeometry args={[0.5, 0.92, 0.5]} />
              <meshStandardMaterial color="#2a231e" />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    </group>
  );
}

function RooftopWellnessSanctuary({ warm }: { warm: number }) {
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);
  const waterNormal = useMemo(() => getArchitecturalTexture('waterNormal'), []);

  useFrame((_, delta) => {
    if (waterNormal) {
      waterNormal.offset.x += delta * 0.018;
      waterNormal.offset.y += delta * 0.014;
    }
  });

  return (
    <group position={[0, 25.0, 0]}>
      {/* Sky Deck Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[38, 22]} />
        <meshStandardMaterial map={travertine} color="#d9cebe" roughness={0.58} />
      </mesh>

      {/* CANTILEVERED INFINITY SKY POOL (x = -4.0, z = -4.5) */}
      <group position={[-4.5, 0, -4.5]}>
        {/* Recessed Infinity Basin Rim */}
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[18.2, 0.3, 8.8]} />
          <meshStandardMaterial map={travertine} color="#cfc3b2" roughness={0.45} />
        </mesh>
        {/* Glowing Azure Heated Saltwater Plane (Smooth Specular Finish) */}
        <mesh position={[0, 0.31, -0.2]}>
          <boxGeometry args={[17.2, 0.06, 7.9]} />
          <meshStandardMaterial
            color="#2cb2c9"
            emissive="#146273"
            emissiveIntensity={0.55 + warm * 0.25}
            roughness={0.09}
            metalness={0.42}
            transparent
            opacity={0.93}
          />
        </mesh>
        {/* Grounded Burma Teak Sun Cabanas with Legs */}
        {[-6.5, -1.5, 3.5].map((lx) => (
          <group key={lx} position={[lx, 0, 5.2]}>
            {/* Solid Teak Support Legs seated on Deck (y = 0) */}
            {[-0.82, 0.82].map((lz) => (
              <mesh key={lz} position={[0, 0.12, lz]} castShadow>
                <boxGeometry args={[0.92, 0.24, 0.14]} />
                <meshStandardMaterial map={walnut} color="#583c28" roughness={0.6} />
              </mesh>
            ))}
            <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.05, 0.14, 2.05]} />
              <meshStandardMaterial map={walnut} color="#78583c" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.4, 0.12]} castShadow>
              <boxGeometry args={[0.96, 0.12, 1.78]} />
              <meshStandardMaterial color="#f5efe6" roughness={0.88} />
            </mesh>
          </group>
        ))}
        {/* Frameless Sky Deck Balustrade overlooking the sea */}
        <mesh position={[0, 0.56, -5.2]}>
          <boxGeometry args={[36, 1.05, 0.05]} />
          <meshStandardMaterial color="#a8d1df" transparent opacity={0.28} roughness={0.08} metalness={0.25} />
        </mesh>
      </group>

      {/* THERMAL SPA & HYDROTHERAPY (North-East: x = +8.5, z = -4.5) */}
      <group position={[9.2, 0, -4.5]}>
        <mesh position={[0, 0.32, 0]} receiveShadow>
          <cylinderGeometry args={[2.6, 2.8, 0.45, 28]} />
          <meshStandardMaterial map={travertine} color="#cfc1b0" />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[2.2, 2.2, 0.1, 28]} />
          <meshStandardMaterial color="#349ca6" emissive="#1c5c63" emissiveIntensity={0.4} roughness={0.1} />
        </mesh>
        <mesh position={[3.2, 1.5, 0]}>
          <boxGeometry args={[0.4, 3.0, 7.2]} />
          <meshStandardMaterial map={walnut} color="#583c28" />
        </mesh>
      </group>

      {/* SKYLINE PERFORMANCE GYM (South-West: x = -7.0, z = +4.5) */}
      <group position={[-7.0, 0, 4.5]}>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[9.2, 6.5]} />
          <meshStandardMaterial color="#2a2826" roughness={0.78} />
        </mesh>
        {[-2.8, -1.2, 0.4].map((gx) => (
          <mesh key={gx} position={[gx, 0.55, -1.0]} castShadow>
            <boxGeometry args={[0.85, 0.95, 1.95]} />
            <meshStandardMaterial map={walnut} color="#4e3726" metalness={0.3} />
          </mesh>
        ))}
        {/* Free Weight Bench */}
        <mesh position={[2.2, 0.42, 0.8]} castShadow>
          <boxGeometry args={[1.45, 0.42, 0.5]} />
          <meshStandardMaterial color="#1f1e1d" />
        </mesh>
      </group>

      {/* SUNSET HORIZON ROOFTOP TERRACE (South-East: x = +6.5, z = +4.5) */}
      <group position={[6.5, 0, 4.5]}>
        {/* Glowing Fire Pit Bowls */}
        {[-1.8, 1.8].map((fx) => (
          <group key={fx} position={[fx, 0, 0]}>
            <mesh position={[0, 0.34, 0]} castShadow>
              <cylinderGeometry args={[0.75, 0.55, 0.55, 20]} />
              <meshStandardMaterial map={travertine} color="#c8bba8" />
            </mesh>
            <mesh position={[0, 0.65, 0]}>
              <sphereGeometry args={[0.32, 14, 14]} />
              <meshStandardMaterial color="#ffb057" emissive="#ff6b1a" emissiveIntensity={1.9} />
            </mesh>
            <pointLight position={[0, 1.15, 0]} intensity={1.35} distance={7.5} color="#ff9d45" />
          </group>
        ))}
        {/* Curved Lounge Banquettes */}
        <mesh position={[0, 0.35, 2.2]} castShadow>
          <boxGeometry args={[5.8, 0.55, 0.95]} />
          <meshStandardMaterial color="#e6dccb" roughness={0.88} />
        </mesh>
      </group>
    </group>
  );
}

export function FacilityScenes() {
  const {
    snapshot,
    selectedFloorNumber,
    selectedFacilitySlug,
    activeFacility,
    enterFacilityView,
    lightingMode,
  } = useHotel();

  const warm = lightingMode === 'night' ? 1 : lightingMode === 'sunset' ? 0.6 : 0.2;
  const floorNum = activeFacility?.floorNumber ?? selectedFloorNumber;
  const floorFacilities = snapshot.facilities.filter((f) => f.floorNumber === floorNum);

  const proceduralFacility = (
    <group>
      {/* Distant Arabian Sea Backdrop */}
      <mesh position={[0, -1.65, -24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[360, 360]} />
        <meshStandardMaterial
          color={lightingMode === 'night' ? '#081421' : lightingMode === 'sunset' ? '#1c3245' : '#1f566e'}
          roughness={0.22}
          metalness={0.5}
        />
      </mesh>

      {floorNum === 0 && <GroundLobbyScene warm={warm} />}
      {floorNum === 5 && <DiningAndBusinessPavilion warm={warm} />}
      {floorNum === 6 && <RooftopWellnessSanctuary warm={warm} />}

      {/* Interactive Switcher Markers across Facilities on this Floor */}
      {floorFacilities.map((fac) => (
        <SafeHtmlPin
          key={fac.id}
          position={[fac.position3d[0], fac.position3d[1] + 2.35, fac.position3d[2]]}
          center
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              enterFacilityView(fac.slug);
            }}
            className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md transition ${
              selectedFacilitySlug === fac.slug
                ? 'border-[#f3d18d] bg-[#1a140f]/95 text-[#fff6e6] shadow-lg'
                : 'border-[#d6b26e]/55 bg-[#12100e]/82 text-[#e6d4b3] hover:border-[#f3d18d]'
            }`}
          >
            {fac.name}
          </button>
        </SafeHtmlPin>
      ))}
    </group>
  );

  return (
    <OptionalGltfLayer glbUrl={activeFacility?.glbUrl} fallback={proceduralFacility} />
  );
}
