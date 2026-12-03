'use client';

import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, X } from 'lucide-react';
import { useHotel } from '@/store/HotelContext';

export function FloorPlanModal() {
  const {
    snapshot,
    explorationMode,
    setExplorationMode,
    selectedFloorNumber,
    setSelectedFloorNumber,
    selectedRoomId,
    selectedFacilitySlug,
    enterRoomTour,
    enterFacilityView,
    activeFloor,
  } = useHotel();

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });

  if (explorationMode !== 'floorplan') return null;

  const floorRooms = snapshot.rooms.filter((r) => r.floorNumber === selectedFloorNumber);
  const floorFacilities = snapshot.facilities.filter((f) => f.floorNumber === selectedFloorNumber);
  const plan = activeFloor?.plan;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0b0908]/80 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-label="Interactive 2D Architectural Floor Plan"
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#d6b26e]/35 bg-[#15120f] text-[#f5ecd9] shadow-2xl">
        {/* Header & Floor Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6b26e]/20 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#d6b26e] uppercase">
              Bidirectional Architectural Blueprint
            </p>
            <h2 className="font-serif text-lg text-[#fff7e8] sm:text-xl">
              {activeFloor?.name ?? 'Floor Plan'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {snapshot.floors.map((fl) => (
              <button
                key={fl.id}
                type="button"
                onClick={() => setSelectedFloorNumber(fl.floorNumber)}
                className={`rounded-full border px-2.5 py-1 text-xs transition ${
                  fl.floorNumber === selectedFloorNumber
                    ? 'border-[#e8c37b] bg-[#d6b26e] font-semibold text-[#17120c]'
                    : 'border-[#d6b26e]/30 bg-[#1e1915] text-[#e2d4bc] hover:border-[#d6b26e]'
                }`}
              >
                L{fl.code}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setExplorationMode('floors')}
              aria-label="Close floor plan"
              className="ml-2 rounded-full border border-white/15 p-1.5 text-[#ded2be] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Zoom / Pan Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1b1713] px-4 py-2 text-xs text-[#cfc3ae]">
          <span>Click any guestroom suite or facility volume on the plan to jump directly into 3D.</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.2).toFixed(2)))}
              aria-label="Zoom out blueprint"
              className="rounded border border-white/15 bg-[#231d17] p-1.5 hover:border-[#d6b26e]"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-12 text-center font-mono text-[11px]">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
              aria-label="Zoom in blueprint"
              className="rounded border border-white/15 bg-[#231d17] p-1.5 hover:border-[#d6b26e]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset blueprint view"
              className="rounded border border-white/15 bg-[#231d17] p-1.5 hover:border-[#d6b26e]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive SVG Canvas */}
        <div
          className="relative flex-1 cursor-grab overflow-hidden bg-[#0e0c0a] p-4 active:cursor-grabbing"
          onPointerDown={(e) => {
            setDragging(true);
            setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className="mx-auto max-w-4xl transition-transform duration-75"
          >
            <svg viewBox={plan?.viewBox || '0 0 1000 420'} className="h-auto w-full rounded-xl border border-[#d6b26e]/25 bg-[#191511]">
              {/* Subtle Architectural Blueprint Grid */}
              <defs>
                <pattern id="bpGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(214,178,110,0.08)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="1000" height="420" fill="url(#bpGrid)" />

              {/* Central Corridor & Public Passage */}
              {plan && (
                <rect
                  x={plan.corridorBounds.x}
                  y={plan.corridorBounds.y}
                  width={plan.corridorBounds.w}
                  height={plan.corridorBounds.h}
                  rx="4"
                  fill="#29221b"
                  stroke="#b39258"
                  strokeWidth="1.5"
                />
              )}
              <text x="500" y="214" textAnchor="middle" fill="#a8987b" fontSize="12" letterSpacing="4">
                CENTRAL CORRIDOR & LIFT GALLERY
              </text>

              {/* Elevators & Staircases */}
              {plan?.elevators.map((el) => (
                <g key={el.id}>
                  <rect x={el.x} y={el.y} width={el.w} height={el.h} fill="#3d3020" stroke="#e0b86b" strokeWidth="1.5" />
                  <text x={el.x + el.w / 2} y={el.y + 20} textAnchor="middle" fill="#f2dec0" fontSize="10">
                    {el.label}
                  </text>
                </g>
              ))}
              {plan?.staircases.map((st) => (
                <g key={st.id}>
                  <rect x={st.x} y={st.y} width={st.w} height={st.h} fill="#25201a" stroke="#998464" strokeWidth="1" />
                  <text x={st.x + st.w / 2} y={st.y + 42} textAnchor="middle" fill="#bcae96" fontSize="9">
                    Stair
                  </text>
                </g>
              ))}
              {plan?.exits.map((ex) => (
                <text key={ex.id} x={ex.x} y={ex.y + 18} textAnchor="middle" fill="#e58c72" fontSize="8">
                  {ex.label}
                </text>
              ))}

              {/* Guest Rooms & Connected Baths */}
              {floorRooms.map((room) => {
                const cat = snapshot.categories.find((c) => c.id === room.categoryId);
                const isSelected = room.id === selectedRoomId;
                const pr = room.planRect;
                return (
                  <g
                    key={room.id}
                    className="cursor-pointer"
                    onClick={() => enterRoomTour(room.id, 'bedroom')}
                  >
                    <rect
                      x={pr.x}
                      y={pr.y}
                      width={pr.w}
                      height={pr.h}
                      rx="6"
                      fill={isSelected ? '#3c2e1c' : '#241e18'}
                      stroke={isSelected ? '#f2cb7e' : '#8d754e'}
                      strokeWidth={isSelected ? 2.8 : 1.4}
                    />
                    {/* Bathroom sub-outline inside room */}
                    <rect
                      x={pr.bathX}
                      y={pr.bathY}
                      width={pr.bathW}
                      height={pr.bathH}
                      rx="3"
                      fill="#2e2721"
                      stroke="#a69069"
                      strokeDasharray="3 2"
                    />
                    <text x={pr.bathX + pr.bathW / 2} y={pr.bathY + pr.bathH / 2 + 4} textAnchor="middle" fill="#cbbba0" fontSize="9">
                      {room.bathroom.hasBathtub ? 'Bath + Tub' : 'Shower'}
                    </text>
                    <text x={pr.x + 14} y={pr.y + 26} fill="#f7ebd6" fontSize="14" fontWeight="700">
                      Room {room.roomNumber}
                    </text>
                    <text x={pr.x + 14} y={pr.y + 44} fill="#ccb99a" fontSize="11">
                      {cat?.name ?? 'Guestroom'}
                    </text>
                    <text x={pr.x + 14} y={pr.y + 60} fill="#9e8c72" fontSize="10">
                      {cat?.areaSqm} m² · {room.status === 'AVAILABLE' ? 'Inspect 3D →' : room.status}
                    </text>
                  </g>
                );
              })}

              {/* Public Facilities on Floors 0, 5, 6 */}
              {floorFacilities.map((fac) => {
                const isSel = fac.slug === selectedFacilitySlug;
                const r = fac.planRect;
                return (
                  <g
                    key={fac.id}
                    className="cursor-pointer"
                    onClick={() => enterFacilityView(fac.slug)}
                  >
                    <rect
                      x={r.x}
                      y={r.y}
                      width={r.w}
                      height={r.h}
                      rx="8"
                      fill={isSel ? '#3b2e1d' : '#211c17'}
                      stroke={isSel ? '#f2cb7e' : '#9c8356'}
                      strokeWidth={isSel ? 2.6 : 1.5}
                    />
                    <text x={r.x + 16} y={r.y + 34} fill="#f7ebd6" fontSize="14" fontWeight="700">
                      {fac.name}
                    </text>
                    <text x={r.x + 16} y={r.y + 54} fill="#d6b26e" fontSize="11">
                      {fac.category} · {fac.hours[0]?.openTime} – {fac.hours[0]?.closeTime}
                    </text>
                    <text x={r.x + 16} y={r.y + 74} fill="#aba08e" fontSize="10">
                      Click to enter 3D Pavilion →
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
