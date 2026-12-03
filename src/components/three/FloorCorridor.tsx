'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SafeHtmlPin } from '@/components/three/SafeHtmlPin';
import { getArchitecturalTexture } from '@/lib/textures';
import { useHotel } from '@/store/HotelContext';
import type { RoomRecord } from '@/types/hotel';

function CorridorRoomDoor({
  room,
  categoryName,
  onEnterRoom,
}: {
  room: RoomRecord;
  categoryName: string;
  onEnterRoom: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [opening, setOpening] = useState(false);
  const doorPivotRef = useRef<THREE.Group>(null);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);

  useFrame((_, delta) => {
    if (!doorPivotRef.current) return;
    const targetRot = opening ? (room.corridorSide === 'north' ? -1.35 : 1.35) : 0;
    doorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
      doorPivotRef.current.rotation.y,
      targetRot,
      Math.min(1, delta * 7.5)
    );
  });

  const facingInwardZ = room.corridorSide === 'north' ? 0.08 : -0.08;
  const isAvailable = room.status === 'AVAILABLE';

  const handleClick = () => {
    setOpening(true);
    setTimeout(() => {
      onEnterRoom();
    }, 320);
  };

  return (
    <group position={[room.doorX, 0, room.doorZ]}>
      {/* Recessed Door Portal Frame */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <boxGeometry args={[1.38, 2.7, 0.26]} />
        <meshStandardMaterial color="#3c2a1e" roughness={0.45} />
      </mesh>

      {/* Dark Interior Foyer Beyond Door */}
      <mesh position={[0, 1.3, room.corridorSide === 'north' ? -0.35 : 0.35]}>
        <boxGeometry args={[1.25, 2.6, 0.5]} />
        <meshStandardMaterial color="#2a2118" emissive="#ffb970" emissiveIntensity={0.22} />
      </mesh>

      {/* Pivoting Solid Walnut Door Leaf */}
      <group ref={doorPivotRef} position={[-0.56, 0, facingInwardZ]}>
        <mesh
          position={[0.56, 1.3, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={[1.12, 2.55, 0.07]} />
          <meshStandardMaterial
            map={walnut}
            color={hovered ? '#7b5840' : '#533928'}
            roughness={0.38}
          />
        </mesh>
        {/* Brushed Champagne Bronze Lever Handle */}
        <mesh position={[0.98, 1.05, room.corridorSide === 'north' ? 0.06 : -0.06]}>
          <boxGeometry args={[0.16, 0.04, 0.08]} />
          <meshStandardMaterial color="#d8b572" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Luminous Brass Room Plaque */}
      <mesh position={[0.88, 1.52, room.corridorSide === 'north' ? 0.16 : -0.16]}>
        <boxGeometry args={[0.26, 0.16, 0.03]} />
        <meshStandardMaterial
          color="#d8b572"
          emissive="#e8b86b"
          emissiveIntensity={hovered ? 0.75 : 0.35}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      <SafeHtmlPin position={[0, 2.35, room.corridorSide === 'north' ? 0.25 : -0.25]} center>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium shadow-md backdrop-blur-md transition ${
            hovered
              ? 'border-[#f0cf88] bg-[#1a140f] text-[#fff6e6] scale-105'
              : 'border-[#d6b26e]/50 bg-[#12100e]/88 text-[#efe1c6]'
          }`}
        >
          <span className="font-semibold text-[#e6c37b]">{room.roomNumber}</span>
          <span className="max-w-[105px] truncate opacity-85">{categoryName.split(' ')[0]}</span>
          {!isAvailable && <span className="text-[9px] text-amber-300">(Maint.)</span>}
        </button>
      </SafeHtmlPin>
    </group>
  );
}

export function FloorCorridor() {
  const { snapshot, selectedFloorNumber, activeFloor, enterRoomTour } = useHotel();
  const carpet = useMemo(() => getArchitecturalTexture('corridorCarpet'), []);
  const travertine = useMemo(() => getArchitecturalTexture('travertine'), []);
  const walnut = useMemo(() => getArchitecturalTexture('walnut'), []);

  const floorRooms = useMemo(
    () => snapshot.rooms.filter((r) => r.floorNumber === selectedFloorNumber),
    [snapshot.rooms, selectedFloorNumber]
  );

  return (
    <group position={[0, 0, 0]}>
      {/* Warm Carpeted Corridor Runner + Travertine Side Strips */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 3.2]} />
        <meshStandardMaterial map={carpet} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.005, -1.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 0.35]} />
        <meshStandardMaterial map={travertine} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.005, 1.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 0.35]} />
        <meshStandardMaterial map={travertine} roughness={0.4} />
      </mesh>

      {/* North & South Architectural Corridor Walls */}
      <mesh position={[0, 1.65, -1.72]} receiveShadow>
        <boxGeometry args={[34, 3.3, 0.16]} />
        <meshStandardMaterial map={travertine} color="#ddd2c1" roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.65, 1.72]} receiveShadow>
        <boxGeometry args={[34, 3.3, 0.16]} />
        <meshStandardMaterial map={travertine} color="#ddd2c1" roughness={0.62} />
      </mesh>

      {/* End Cap Coastal Window Walls */}
      <mesh position={[-17, 1.65, 0]}>
        <boxGeometry args={[0.2, 3.3, 3.6]} />
        <meshStandardMaterial color="#87aec4" transparent opacity={0.42} roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh position={[17, 1.65, 0]}>
        <boxGeometry args={[0.2, 3.3, 3.6]} />
        <meshStandardMaterial color="#87aec4" transparent opacity={0.42} roughness={0.1} metalness={0.2} />
      </mesh>

      {/* Coffered Walnut Ceiling with Recessed Indirect Cove Strip Lights */}
      <mesh position={[0, 3.28, 0]}>
        <boxGeometry args={[34, 0.14, 3.6]} />
        <meshStandardMaterial map={walnut} color="#3a281d" roughness={0.55} />
      </mesh>
      <mesh position={[0, 3.19, -1.2]}>
        <boxGeometry args={[32, 0.04, 0.12]} />
        <meshStandardMaterial color="#ffe4b5" emissive="#ffcb82" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, 3.19, 1.2]}>
        <boxGeometry args={[32, 0.04, 0.12]} />
        <meshStandardMaterial color="#ffe4b5" emissive="#ffcb82" emissiveIntensity={1.6} />
      </mesh>

      {/* Central Elevator Portal Alcove */}
      <group position={[0, 0, -1.62]}>
        {[-1.1, 1.1].map((lx, idx) => (
          <group key={idx} position={[lx, 0, 0]}>
            <mesh position={[0, 1.35, 0]}>
              <boxGeometry args={[1.4, 2.7, 0.18]} />
              <meshStandardMaterial color="#b99658" metalness={0.82} roughness={0.26} />
            </mesh>
            <mesh position={[0, 2.55, 0.12]}>
              <boxGeometry args={[0.5, 0.1, 0.04]} />
              <meshStandardMaterial color="#fff0d0" emissive="#ffd07b" emissiveIntensity={1.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Architectural Walnut Pilasters & Warm Sconces Every 4m */}
      {[-14, -8, -2, 4, 10, 14].map((px) => (
        <React.Fragment key={px}>
          <mesh position={[px, 1.65, -1.58]}>
            <boxGeometry args={[0.28, 3.25, 0.14]} />
            <meshStandardMaterial map={walnut} color="#473022" />
          </mesh>
          <mesh position={[px, 2.1, -1.5]}>
            <cylinderGeometry args={[0.05, 0.05, 0.36, 12]} />
            <meshStandardMaterial color="#ffdfaa" emissive="#ffb964" emissiveIntensity={1.5} />
          </mesh>
          <pointLight position={[px, 2.35, -0.6]} intensity={0.75} distance={7.5} color="#ffd8a6" />
        </React.Fragment>
      ))}

      {/* Sculptural Stone Console Table */}
      <group position={[0, 0, 1.25]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[1.6, 0.9, 0.42]} />
          <meshStandardMaterial map={travertine} color="#e5dacb" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.12, 0]} castShadow>
          <torusGeometry args={[0.2, 0.055, 16, 32]} />
          <meshStandardMaterial color="#d4af68" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Clickable Guestroom Doors */}
      {floorRooms.map((room) => {
        const cat = snapshot.categories.find((c) => c.id === room.categoryId);
        return (
          <CorridorRoomDoor
            key={room.id}
            room={room}
            categoryName={cat?.name ?? 'Guestroom'}
            onEnterRoom={() => enterRoomTour(room.id, 'entrance')}
          />
        );
      })}

      {/* Corridor Floor Label Anchor */}
      {activeFloor && (
        <SafeHtmlPin position={[0, 2.9, 1.1]} center>
          <div className="pointer-events-none rounded-full border border-[#d6b26e]/40 bg-[#12100e]/80 px-3 py-1 text-[10px] tracking-[0.2em] text-[#e8d5b5] uppercase backdrop-blur-sm whitespace-nowrap">
            {activeFloor.name} · Click Any Door to Enter
          </div>
        </SafeHtmlPin>
      )}
    </group>
  );
}
