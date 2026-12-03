'use client';

import React, { useRef, useState } from 'react';
import { useHotel } from '@/store/HotelContext';

export function VirtualJoystick() {
  const { explorationMode, sceneView, joystickVectorRef } = useHotel();
  const baseRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  if (explorationMode !== 'free' || sceneView === 'exterior') {
    return null;
  }

  const updateFromClient = (clientX: number, clientY: number) => {
    if (!baseRef.current) return;
    const rect = baseRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR && dist > 0) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnob({ x: dx, y: dy });
    joystickVectorRef.current = { x: dx / maxR, y: dy / maxR };
  };

  const reset = () => {
    setActive(false);
    setKnob({ x: 0, y: 0 });
    joystickVectorRef.current = { x: 0, y: 0 };
  };

  return (
    <div className="fixed bottom-44 left-4 z-30 flex flex-col items-center gap-1 select-none sm:bottom-28 sm:left-6">
      <div
        ref={baseRef}
        role="application"
        aria-label="Free explore virtual movement pad"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setActive(true);
          updateFromClient(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!active) return;
          updateFromClient(e.clientX, e.clientY);
        }}
        onPointerUp={reset}
        onPointerCancel={reset}
        className="relative flex h-20 w-20 touch-none items-center justify-center rounded-full border border-[#d6b26e]/50 bg-[#120f0c]/82 shadow-lg backdrop-blur-md sm:h-24 sm:w-24"
      >
        <div
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          className="h-8 w-8 rounded-full border border-[#f2cf88] bg-[#d6b26e]/85 shadow-md sm:h-9 sm:w-9"
        />
      </div>
      <span className="rounded-full bg-[#120f0c]/80 px-2.5 py-0.5 text-[10px] tracking-wider text-[#dfd3bd] backdrop-blur-sm">
        Walk · Pad / WASD
      </span>
    </div>
  );
}
