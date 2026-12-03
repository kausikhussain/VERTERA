'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { MarkerOverlayLayer } from '@/components/three/SafeHtmlPin';
import { ArchitecturalPopover } from '@/components/ui/ArchitecturalPopover';
import { BookingModal } from '@/components/ui/BookingModal';
import { FloorPlanModal } from '@/components/ui/FloorPlanModal';
import { HotelHUD } from '@/components/ui/HotelHUD';
import { RoomsAndFacilitiesDrawer } from '@/components/ui/RoomsAndFacilitiesDrawer';
import { ScrollStoryOverlay } from '@/components/ui/ScrollStoryOverlay';
import { VirtualJoystick } from '@/components/ui/VirtualJoystick';
import { HotelProvider } from '@/store/HotelContext';
import type { PropertySnapshot } from '@/types/hotel';

const HotelWorldCanvas = dynamic(
  () => import('@/components/three/HotelWorldCanvas').then((m) => m.HotelWorldCanvas),
  { ssr: false }
);

export function GrandHotelApp({ initialSnapshot }: { initialSnapshot: PropertySnapshot }) {
  return (
    <HotelProvider initialSnapshot={initialSnapshot}>
      <main className="relative h-screen w-screen overflow-hidden bg-[#0d1016]">
        <HotelWorldCanvas />
        <MarkerOverlayLayer />
        <HotelHUD />
        <ScrollStoryOverlay />
        <FloorPlanModal />
        <ArchitecturalPopover />
        <VirtualJoystick />
        <RoomsAndFacilitiesDrawer />
        <BookingModal />
      </main>
    </HotelProvider>
  );
}
