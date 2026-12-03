'use client';

import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from '@/components/three/CameraRig';
import { FacilityScenes } from '@/components/three/FacilityScenes';
import { FloorCorridor } from '@/components/three/FloorCorridor';
import { HotelExterior } from '@/components/three/HotelExterior';
import { LightingRig } from '@/components/three/LightingRig';
import { RoomInterior } from '@/components/three/RoomInterior';
import { useHotel } from '@/store/HotelContext';

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onFallback: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onFallback: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onFallback();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HotelWorldCanvas() {
  const { sceneView, lightingMode, snapshot, openBookingModal, setGalleryOpen } = useHotel();
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglUnavailable(true);
    } catch {
      setWebglUnavailable(true);
    }
  }, []);

  if (webglUnavailable) {
    return (
      <div className="fixed inset-0 z-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#171310] via-[#1f1812] to-[#0e0c0a] px-6 text-center text-[#f4ead7]">
        <p className="text-xs tracking-[0.28em] text-[#d6b26e] uppercase">
          3D WebGL Acceleration Unavailable · Accessible Sanctuary View
        </p>
        <h2 className="mt-3 font-serif text-3xl text-[#fff8ed]">{snapshot.hotel.name}</h2>
        <p className="mt-2 max-w-xl text-sm text-[#cfc3ae]">
          Hardware 3D acceleration is disabled in this environment. You can browse all rooms, floor blueprints,
          facilities, and confirm real room reservations directly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="rounded-full border border-[#d6b26e]/70 px-5 py-2 text-xs font-medium tracking-wider text-[#f7ebd4] uppercase"
          >
            Browse Suites & Galleries
          </button>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="rounded-full bg-[#d6b26e] px-5 py-2 text-xs font-semibold tracking-wider text-[#17120c] uppercase"
          >
            Reserve a Suite
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 select-none bg-[#0d1016]">
      <WebGLErrorBoundary onFallback={() => setWebglUnavailable(true)}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [39, 17.5, 54], fov: 44, near: 0.15, far: 260 }}
          gl={{ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true }}
        >
          <Suspense fallback={null}>
            <LightingRig mode={lightingMode} />
            <CameraRig />
            {sceneView === 'exterior' && <HotelExterior />}
            {sceneView === 'corridor' && <FloorCorridor />}
            {sceneView === 'room' && <RoomInterior />}
            {sceneView === 'facility' && <FacilityScenes />}
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
