'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SafeHtmlPin } from '@/components/three/SafeHtmlPin';
import { getArchitecturalTexture } from '@/lib/textures';
import { useHotel } from '@/store/HotelContext';
import type { FloorRecord } from '@/types/hotel';

function PalmTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.9, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.19, 3.8, 8]} />
        <meshStandardMaterial color="#6e5744" roughness={0.92} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <group key={i} position={[0, 3.7, 0]} rotation={[0.42, (i * Math.PI) / 3, 0]}>
          <mesh position={[0, 0, 1.15]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.28, 0.04, 2.3]} />
            <meshStandardMaterial color="#3c5a3e" roughness={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ArchitecturalFloorSlice({
  floor,
  isSelected,
  isHovered,
  aboveSelected,
  cutawayActive,
  nightIntensity,
  onSelect,
  onHover,
  onEnter,
}: {
  floor: FloorRecord;
  isSelected: boolean;
  isHovered: boolean;
  aboveSelected: boolean;
  cutawayActive: boolean;
  nightIntensity: number;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  onEnter: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetOffsetY = cutawayActive && aboveSelected ? 8.5 : 0;
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const baseY = floor.elevationY + targetOffsetY;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      baseY,
      Math.min(1, delta * 5.2)
    );
  });

  const width = floor.floorNumber === 0 ? 40 : floor.floorNumber >= 5 ? 37.5 : 35.5;
  const depth = floor.floorNumber === 0 ? 22 : 19.6;
  const h = floor.slabHeight;
  const highlight = isSelected || isHovered;
  const revealPlan = cutawayActive && isSelected;
  const mutedOpacity = cutawayActive && aboveSelected ? 0.28 : 1;

  return (
    <group
      ref={groupRef}
      position={[0, floor.elevationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onEnter();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        onHover(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Structural Travertine Floor Slab */}
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <boxGeometry args={[width + 1.4, 0.36, depth + 2.2]} />
        <meshStandardMaterial
          map={travertine}
          color={highlight ? '#f0dec0' : '#ddd3c4'}
          roughness={0.55}
          transparent={mutedOpacity < 1}
          opacity={mutedOpacity}
        />
      </mesh>

      {/* Cantilevered Gold / Brass Perimeter Edge Trim */}
      <mesh position={[0, 0.24, depth / 2 + 1.12]}>
        <boxGeometry args={[width + 1.44, 0.14, 0.08]} />
        <meshStandardMaterial
          color={highlight ? '#e8c47c' : '#8a6f45'}
          emissive={highlight ? '#c89b4b' : '#000000'}
          emissiveIntensity={highlight ? 0.55 : 0}
          metalness={0.75}
          roughness={0.28}
          transparent={mutedOpacity < 1}
          opacity={mutedOpacity}
        />
      </mesh>
      <mesh position={[0, 0.24, -depth / 2 - 1.12]}>
        <boxGeometry args={[width + 1.44, 0.14, 0.08]} />
        <meshStandardMaterial
          color={highlight ? '#e8c47c' : '#8a6f45'}
          emissive={highlight ? '#c89b4b' : '#000000'}
          emissiveIntensity={highlight ? 0.55 : 0}
          metalness={0.75}
          roughness={0.28}
          transparent={mutedOpacity < 1}
          opacity={mutedOpacity}
        />
      </mesh>

      {/* Recessed Interior Illuminated Volume (or Open Architectural Cutaway Preview) */}
      {!revealPlan ? (
        <>
          <mesh position={[0, h / 2, 0]} castShadow>
            <boxGeometry args={[width - 1.2, h - 0.38, depth - 1.2]} />
            <meshStandardMaterial
              color={floor.floorNumber >= 5 ? '#352a23' : '#2e251e'}
              emissive="#ffbe73"
              emissiveIntensity={nightIntensity * (highlight ? 0.65 : 0.34)}
              roughness={0.6}
              transparent={mutedOpacity < 1}
              opacity={mutedOpacity}
            />
          </mesh>

          {/* Panoramic Exterior Glazing */}
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[width - 0.15, h - 0.42, depth - 0.15]} />
            <meshStandardMaterial
              color="#7da0b5"
              metalness={0.35}
              roughness={0.1}
              transparent
              opacity={cutawayActive && aboveSelected ? 0.12 : 0.42}
            />
          </mesh>

          {/* Vertical Travertine & Walnut Brise-Soleil Fins */}
          {Array.from({ length: 11 }).map((_, idx) => {
            const x = -width / 2 + 1.8 + idx * ((width - 3.6) / 10);
            return (
              <React.Fragment key={idx}>
                <mesh position={[x, h / 2, depth / 2 + 0.08]} castShadow>
                  <boxGeometry args={[0.24, h - 0.3, 0.55]} />
                  <meshStandardMaterial
                    map={walnut}
                    color="#6a4b35"
                    roughness={0.5}
                    transparent={mutedOpacity < 1}
                    opacity={mutedOpacity}
                  />
                </mesh>
                <mesh position={[x, h / 2, -depth / 2 - 0.08]} castShadow>
                  <boxGeometry args={[0.24, h - 0.3, 0.55]} />
                  <meshStandardMaterial
                    map={walnut}
                    color="#6a4b35"
                    roughness={0.5}
                    transparent={mutedOpacity < 1}
                    opacity={mutedOpacity}
                  />
                </mesh>
              </React.Fragment>
            );
          })}

          {/* Glass Balcony Balustrades along Guest Levels */}
          {floor.floorNumber >= 1 && floor.floorNumber <= 4 && (
            <>
              <mesh position={[0, 0.88, depth / 2 + 1.04]}>
                <boxGeometry args={[width + 1.1, 0.96, 0.05]} />
                <meshStandardMaterial color="#a8c9d8" transparent opacity={0.32 * mutedOpacity} roughness={0.1} metalness={0.25} />
              </mesh>
              <mesh position={[0, 0.88, -depth / 2 - 1.04]}>
                <boxGeometry args={[width + 1.1, 0.96, 0.05]} />
                <meshStandardMaterial color="#a8c9d8" transparent opacity={0.32 * mutedOpacity} roughness={0.1} metalness={0.25} />
              </mesh>
            </>
          )}
        </>
      ) : (
        /* TRUE ARCHITECTURAL CUTAWAY MODEL INSIDE THE SELECTED FLOOR */
        <group position={[0, 0.38, 0]}>
          {/* Central Illuminated Corridor Spine */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[32, 0.08, 3.2]} />
            <meshStandardMaterial color="#3c332c" roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.1, -1.65]}>
            <boxGeometry args={[32, 2.2, 0.14]} />
            <meshStandardMaterial map={walnut} color="#583c2a" />
          </mesh>
          <mesh position={[0, 1.1, 1.65]}>
            <boxGeometry args={[32, 2.2, 0.14]} />
            <meshStandardMaterial map={walnut} color="#583c2a" />
          </mesh>

          {/* Lift Core & Stairwell Volumes */}
          <mesh position={[0, 1.35, 0]}>
            <boxGeometry args={[3.4, 2.7, 2.2]} />
            <meshStandardMaterial color="#c8a86b" metalness={0.65} roughness={0.35} />
          </mesh>

          {/* North & South Wing Architectural Bay Partitions + Miniature Beds & Bathrooms */}
          {[-10.5, -3.5, 3.5, 10.5].map((bx, i) => (
            <React.Fragment key={i}>
              <group position={[bx, 0, -5.6]}>
                <mesh position={[0, 1.05, 0]}>
                  <boxGeometry args={[6.4, 2.1, 0.12]} />
                  <meshStandardMaterial color="#d9cebe" />
                </mesh>
                {/* Miniature bed */}
                <mesh position={[-1.0, 0.35, -0.5]}>
                  <boxGeometry args={[2.1, 0.45, 1.8]} />
                  <meshStandardMaterial color="#f2ece1" />
                </mesh>
                {/* Miniature marble bath zone */}
                <mesh position={[1.9, 0.32, 0.6]}>
                  <boxGeometry args={[1.5, 0.48, 1.2]} />
                  <meshStandardMaterial color="#e8e2d8" emissive="#ffd9a0" emissiveIntensity={0.28} />
                </mesh>
              </group>
              <group position={[bx, 0, 5.6]}>
                <mesh position={[-1.0, 0.35, 0.5]}>
                  <boxGeometry args={[2.1, 0.45, 1.8]} />
                  <meshStandardMaterial color="#f2ece1" />
                </mesh>
                <mesh position={[1.9, 0.32, -0.6]}>
                  <boxGeometry args={[1.5, 0.48, 1.2]} />
                  <meshStandardMaterial color="#e8e2d8" emissive="#ffd9a0" emissiveIntensity={0.28} />
                </mesh>
              </group>
            </React.Fragment>
          ))}
        </group>
      )}

      {/* Special Porte-Cochère Canopy on Ground Level */}
      {floor.floorNumber === 0 && (
        <group position={[0, 0, depth / 2 + 3.2]}>
          <mesh position={[0, 3.9, 0]} castShadow>
            <boxGeometry args={[13.5, 0.42, 6.2]} />
            <meshStandardMaterial map={travertine} color="#e5dacb" roughness={0.42} />
          </mesh>
          <mesh position={[0, 3.66, 0]}>
            <boxGeometry args={[12.4, 0.08, 5.2]} />
            <meshStandardMaterial color="#ffdfaa" emissive="#ffbe6e" emissiveIntensity={0.95} />
          </mesh>
          {[-5.4, 5.4].map((px) => (
            <mesh key={px} position={[px, 1.9, 2.2]} castShadow>
              <cylinderGeometry args={[0.32, 0.36, 3.8, 12]} />
              <meshStandardMaterial color="#3c2b1f" metalness={0.3} roughness={0.45} />
            </mesh>
          ))}
        </group>
      )}

      {/* Rooftop Sky Infinity Pool & Sunset Pergola on Level 6 */}
      {floor.floorNumber === 6 && (
        <group position={[0, h, 0]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[width + 0.8, 0.4, depth + 1.2]} />
            <meshStandardMaterial map={travertine} color="#ded3c3" roughness={0.5} />
          </mesh>
          {/* Cantilevered Sky Infinity Pool Water */}
          <mesh position={[-5.5, 0.46, -2.5]}>
            <boxGeometry args={[17.5, 0.14, 9.5]} />
            <meshStandardMaterial
              color="#2da6be"
              emissive="#125569"
              emissiveIntensity={0.42}
              roughness={0.12}
              metalness={0.35}
              transparent
              opacity={0.92 * mutedOpacity}
            />
          </mesh>
          {/* Architectural Sky Pergola */}
          <mesh position={[8.5, 2.8, 2.5]} castShadow>
            <boxGeometry args={[12, 0.18, 9]} />
            <meshStandardMaterial color="#583c2a" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Selected Floor Minimal Pill Pin */}
      {isSelected && (
        <SafeHtmlPin position={[width / 2 + 1.6, h / 2, depth / 2 + 1.2]} center>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEnter();
            }}
            className="whitespace-nowrap rounded-full border border-[#d6b26e]/70 bg-[#12100e]/90 px-3 py-1 text-[11px] font-medium tracking-wider text-[#f7ecd7] shadow-lg backdrop-blur-md transition hover:border-[#f0cf88] hover:bg-[#1e1812]"
          >
            L{floor.code} · {floor.isPublic ? 'Explore Pavilion →' : 'Walk Floor →'}
          </button>
        </SafeHtmlPin>
      )}
    </group>
  );
}

export function HotelExterior() {
  const {
    snapshot,
    lightingMode,
    selectedFloorNumber,
    setSelectedFloorNumber,
    cutawayActive,
    enterFloorCorridor,
  } = useHotel();

  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);
  const seaRef = useRef<THREE.Mesh>(null);
  const waterNormal = useMemo(() => getArchitecturalTexture('waterNormal'), []);

  useFrame((_, delta) => {
    if (waterNormal) {
      waterNormal.offset.x += delta * 0.015;
      waterNormal.offset.y += delta * 0.01;
    }
  });

  const nightIntensity = lightingMode === 'night' ? 1.15 : lightingMode === 'sunset' ? 0.72 : 0.25;

  return (
    <group>
      {/* Extensive Arabian Sea Water Horizon Plane */}
      <mesh ref={seaRef} position={[0, -1.65, -24]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial
          color={lightingMode === 'night' ? '#081421' : lightingMode === 'sunset' ? '#1c3245' : '#1f566e'}
          roughness={0.28}
          metalness={0.45}
        />
      </mesh>

      {/* Coastal Limestone Promontory & Arrival Grounds */}
      <mesh position={[0, -0.75, 4]} receiveShadow>
        <boxGeometry args={[68, 1.5, 52]} />
        <meshStandardMaterial color="#c9beab" roughness={0.82} />
      </mesh>

      {/* Arrival Driveway & Turning Oval */}
      <mesh position={[0, 0.02, 21]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[5.5, 11.5, 48]} />
        <meshStandardMaterial color="#4a4540" roughness={0.88} />
      </mesh>

      {/* Reflecting Water Garden Basin */}
      <mesh position={[0, 0.04, 21]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.3, 40]} />
        <meshStandardMaterial color="#18475a" roughness={0.12} metalness={0.65} />
      </mesh>

      {/* Landscaped Palm Promenades */}
      {[
        [-22, 0, 18],
        [-24, 0, 10],
        [-22, 0, 2],
        [22, 0, 18],
        [24, 0, 10],
        [22, 0, 2],
        [-14, 0, 27],
        [14, 0, 27],
      ].map((pos, idx) => (
        <PalmTree key={idx} position={pos as [number, number, number]} scale={0.9 + (idx % 3) * 0.14} />
      ))}

      {/* Stacked 7-Level Hotel Architecture */}
      {snapshot.floors.map((floor) => (
        <ArchitecturalFloorSlice
          key={floor.id}
          floor={floor}
          isSelected={selectedFloorNumber === floor.floorNumber}
          isHovered={hoveredFloor === floor.floorNumber}
          aboveSelected={floor.floorNumber > selectedFloorNumber}
          cutawayActive={cutawayActive}
          nightIntensity={nightIntensity}
          onSelect={() => setSelectedFloorNumber(floor.floorNumber)}
          onHover={(h) => setHoveredFloor(h ? floor.floorNumber : null)}
          onEnter={() => enterFloorCorridor(floor.floorNumber)}
        />
      ))}
    </group>
  );
}
