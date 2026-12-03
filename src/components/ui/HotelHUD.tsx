'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sun,
  Sunset,
  Moon,
  Layers,
  Footprints,
  BedDouble,
  Map,
  Compass,
  ScrollText,
  CalendarCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { formatMoney } from '@/lib/format';
import { GUIDED_STOPS, useHotel } from '@/store/HotelContext';
import type { ExplorationMode, LightingMode } from '@/types/hotel';

export function HotelHUD() {
  const {
    snapshot,
    lightingMode,
    setLightingMode,
    explorationMode,
    setExplorationMode,
    sceneView,
    setSceneView,
    selectedFloorNumber,
    setSelectedFloorNumber,
    cutawayActive,
    setCutawayActive,
    activeFloor,
    activeRoom,
    activeCategory,
    activeFacility,
    activePresetId,
    setActivePresetId,
    activeGuidedIndex,
    jumpToGuidedStop,
    enterFloorCorridor,
    enterRoomTour,
    enterFacilityView,
    openBookingModal,
    setGalleryOpen,
    scrollStoryOpen,
    setScrollStoryOpen,
    introOverlayVisible,
    dismissIntroOverlay,
  } = useHotel();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const floorRooms = snapshot.rooms.filter((r) => r.floorNumber === selectedFloorNumber);
  const floorFacilities = snapshot.facilities.filter((f) => f.floorNumber === selectedFloorNumber);

  // Filter camera presets cleanly so bathtub preset ONLY displays if the DB bathroom actually has a bathtub!
  const availablePresets = (activeCategory?.cameraPresets || []).filter((p) => {
    if (p.id === 'bathtub' && !activeRoom?.bathroom.hasBathtub) return false;
    return true;
  });

  const currentGuidedStop = GUIDED_STOPS[activeGuidedIndex] || GUIDED_STOPS[0];

  return (
    <>
      {/* 1. CINEMATIC INTRO CURTAIN (Dismissible with Skip Intro) */}
      {introOverlayVisible && !scrollStoryOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-end bg-gradient-to-t from-[#090807]/92 via-[#090807]/45 to-transparent p-6 pb-12 text-center sm:pb-16 pointer-events-none">
          <div className="pointer-events-auto max-w-2xl rounded-3xl border border-[#d6b26e]/35 bg-[#120f0c]/82 px-6 py-7 text-[#f6eee0] shadow-2xl backdrop-blur-md sm:px-10">
            <p className="text-[10px] font-semibold tracking-[0.34em] text-[#d6b26e] uppercase">
              {snapshot.hotel.subtitle}
            </p>
            <h1 className="mt-2 font-serif text-3xl tracking-wide text-[#fff8ec] sm:text-5xl">
              {snapshot.hotel.name}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#d9ceba]">
              {snapshot.hotel.tagline}. Inspect every floor cutaway, walk down quiet timber corridors, enter any residence & connected bath, and reserve live rooms.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  dismissIntroOverlay();
                  setExplorationMode('guided');
                  jumpToGuidedStop(0);
                }}
                className="rounded-full bg-[#d6b26e] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#17120c] uppercase transition hover:bg-[#e9c883]"
              >
                Begin 3D Guided Tour
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissIntroOverlay();
                  setExplorationMode('floors');
                  setCutawayActive(true);
                }}
                className="rounded-full border border-[#d6b26e]/65 bg-[#1d1712]/80 px-5 py-2.5 text-xs font-medium tracking-wider text-[#f5e7cf] uppercase hover:border-[#f0cf88]"
              >
                Explore 7 Floors
              </button>
              <button
                type="button"
                onClick={dismissIntroOverlay}
                className="rounded-full border border-white/20 px-4 py-2.5 text-xs text-[#cfc2ad] hover:border-white/50 hover:text-white"
              >
                Skip Intro
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. TOP ARCHITECTURAL HEADER BAR */}
      <header className="fixed top-0 right-0 left-0 z-30 border-b border-[#d6b26e]/20 bg-[#100d0b]/78 text-[#f5ecd9] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Brand + Demo Badge */}
          <div className="flex shrink-0 items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setScrollStoryOpen(false);
                setExplorationMode('guided');
                jumpToGuidedStop(0);
              }}
              className="text-left"
            >
              <div className="whitespace-nowrap font-serif text-base tracking-[0.16em] text-[#fff7e8] sm:text-lg">
                THE GRAND HOTEL
              </div>
              <div className="hidden whitespace-nowrap text-[9px] tracking-[0.22em] text-[#d6b26e] uppercase sm:block">
                Concept Demo Property · Malabar Headland
              </div>
            </button>
          </div>

          {/* Desktop 5-Mode Selector Pill (fits cleanly at 1280px+ with zero clipping) */}
          <nav aria-label="3D Exploration Modes" className="hidden xl:flex items-center gap-0.5 rounded-full border border-white/10 bg-[#1b1612]/90 p-0.5">
            {(
              [
                ['guided', 'Guided Tour', Compass],
                ['free', 'Free Explore', Footprints],
                ['floors', 'Floor Explorer', Layers],
                ['room', 'Room Tour', BedDouble],
                ['floorplan', 'Floor Plan', Map],
              ] as const
            ).map(([mode, label, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setExplorationMode(mode as ExplorationMode)}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition 2xl:px-3 2xl:text-xs ${
                  explorationMode === mode
                    ? 'bg-[#d6b26e] text-[#17120c] font-semibold'
                    : 'text-[#dfd3bd] hover:text-white'
                }`}
              >
                <Icon className="h-3 w-3 2xl:h-3.5 2xl:w-3.5" />
                {label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Scroll Story, Lighting, Directory, Admin, Reserve */}
          <div className="flex shrink-0 items-center gap-1.5 2xl:gap-2">
            {/* Lighting Mode Selector */}
            <div
              className="hidden sm:flex items-center rounded-full border border-white/15 bg-[#1b1612] p-0.5"
              role="group"
              aria-label="Atmosphere lighting"
            >
              {(
                [
                  ['day', 'Day', Sun],
                  ['sunset', 'Sunset', Sunset],
                  ['night', 'Night', Moon],
                ] as const
              ).map(([m, lbl, Icon]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLightingMode(m as LightingMode)}
                  title={`${lbl} Lighting`}
                  aria-label={`${lbl} atmosphere`}
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[11px] transition ${
                    lightingMode === m ? 'bg-[#d6b26e]/25 text-[#f3d18d]' : 'text-[#afa38e] hover:text-white'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span className="hidden 2xl:inline">{lbl}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                dismissIntroOverlay();
                setScrollStoryOpen(!scrollStoryOpen);
              }}
              className={`hidden md:inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] transition 2xl:px-3 2xl:text-xs ${
                scrollStoryOpen
                  ? 'border-[#e8c37b] bg-[#d6b26e]/20 text-[#f3d18d]'
                  : 'border-white/15 text-[#e5d8c2] hover:border-[#d6b26e]/60'
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              Scroll Tour
            </button>

            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              className="hidden sm:inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-[#e5d8c2] hover:border-[#d6b26e]/60 2xl:px-3 2xl:text-xs"
            >
              <Building2 className="h-3.5 w-3.5" />
              Suites & Facilities
            </button>

            <Link
              href="/admin"
              className="hidden lg:inline-flex shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-[#bcae96] hover:border-[#d6b26e]/60 hover:text-white 2xl:px-3 2xl:text-xs"
            >
              Admin
            </Link>

            <button
              type="button"
              onClick={() => openBookingModal({ roomId: sceneView === 'room' ? activeRoom?.id : null })}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#d6b26e] px-3 py-1.5 text-xs font-semibold text-[#17120c] transition hover:bg-[#e7c47d]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Reserve</span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile navigation menu"
              className="inline-flex xl:hidden rounded-full border border-white/15 p-1.5 text-[#f2e4ca]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Submenu */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#14100d] px-4 py-3 xl:hidden">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['guided', 'Guided Tour'],
                  ['free', 'Free Explore'],
                  ['floors', 'Floor Explorer'],
                  ['room', 'Room Tour'],
                  ['floorplan', 'Floor Plan'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setExplorationMode(mode as ExplorationMode);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    explorationMode === mode
                      ? 'border-[#e8c37b] bg-[#d6b26e] font-semibold text-[#17120c]'
                      : 'border-white/15 text-[#e5d8c2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2.5">
              {(['day', 'sunset', 'night'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLightingMode(m)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] capitalize ${
                    lightingMode === m ? 'border-[#e8c37b] text-[#e8c37b]' : 'border-white/15 text-[#bcae96]'
                  }`}
                >
                  {m}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setGalleryOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-[#e5d8c2]"
              >
                Suites & Facilities
              </button>
              <button
                type="button"
                onClick={() => {
                  setScrollStoryOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-[#e5d8c2]"
              >
                Scroll Tour
              </button>
              <Link href="/admin" className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-[#bcae96]">
                Admin
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 3. CONTEXTUAL EXPLORATION HUD (Hidden during intro overlay & full-screen scroll story) */}
      {!introOverlayVisible && !scrollStoryOpen && (
        <>
          {/* FLOOR EXPLORER VERTICAL RAIL (in Floors mode or Exterior View) */}
          {(explorationMode === 'floors' || sceneView === 'exterior') && (
            <aside
              aria-label="Architectural Floor Rail"
              className="fixed top-20 left-3 z-20 flex flex-col gap-1.5 rounded-2xl border border-[#d6b26e]/30 bg-[#120f0c]/84 p-2.5 text-[#f5ecd9] backdrop-blur-md sm:left-6"
            >
              <div className="px-1 text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
                Levels
              </div>
              {[...snapshot.floors].reverse().map((fl) => (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => {
                    setSelectedFloorNumber(fl.floorNumber);
                    if (sceneView !== 'exterior') {
                      enterFloorCorridor(fl.floorNumber);
                    }
                  }}
                  className={`flex items-center justify-between gap-3 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                    selectedFloorNumber === fl.floorNumber
                      ? 'bg-[#d6b26e] font-semibold text-[#17120c]'
                      : 'bg-[#1d1814]/80 text-[#dfd3bd] hover:bg-[#2a221b]'
                  }`}
                >
                  <span className="font-mono">L{fl.code}</span>
                  <span className="hidden sm:inline max-w-[135px] truncate">{fl.category}</span>
                </button>
              ))}

              {sceneView === 'exterior' && (
                <div className="mt-1 space-y-1.5 border-t border-white/10 pt-2">
                  <button
                    type="button"
                    onClick={() => setCutawayActive(!cutawayActive)}
                    className={`w-full rounded-lg border px-2.5 py-1.5 text-[11px] font-medium ${
                      cutawayActive
                        ? 'border-[#e8c37b] bg-[#2f2419] text-[#f6e3be]'
                        : 'border-white/15 bg-[#1b1612] text-[#dfd3bd]'
                    }`}
                  >
                    {cutawayActive ? 'Close Cutaway' : '3D Cutaway'}
                  </button>
                  <button
                    type="button"
                    onClick={() => enterFloorCorridor(selectedFloorNumber)}
                    className="w-full rounded-lg bg-[#d6b26e]/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#17120c]"
                  >
                    Enter Level {activeFloor?.code} →
                  </button>
                </div>
              )}

              {sceneView !== 'exterior' && (
                <button
                  type="button"
                  onClick={() => {
                    setSceneView('exterior');
                    setCutawayActive(true);
                  }}
                  className="mt-1 w-full rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-[#dfd3bd] hover:border-[#d6b26e]"
                >
                  ← Building Overview
                </button>
              )}
            </aside>
          )}

          {/* BOTTOM CONTEXT DOCK (Clean, concise single dock respecting 3D space) */}
          <div className="pointer-events-none fixed right-3 bottom-4 left-3 z-20 flex justify-center sm:right-6 sm:left-6">
            <div className="pointer-events-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b26e]/35 bg-[#120f0c]/88 px-4 py-3 text-[#f5ecd9] shadow-2xl backdrop-blur-md w-full">
              {/* CASE A: GUIDED TOUR */}
              {explorationMode === 'guided' && (
                <>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#d6b26e] uppercase">
                        {currentGuidedStop.stageLabel}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-[#dfd3bd]">
                        Guided Stop {activeGuidedIndex + 1}/{GUIDED_STOPS.length}
                      </span>
                    </div>
                    <p className="mt-0.5 font-serif text-base text-[#fff8ec] truncate">{currentGuidedStop.title}</p>
                    <p className="hidden text-xs text-[#c7baa5] sm:block truncate">{currentGuidedStop.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={activeGuidedIndex === 0}
                      onClick={() => jumpToGuidedStop(activeGuidedIndex - 1)}
                      aria-label="Previous guided stop"
                      className="rounded-full border border-white/15 p-2 disabled:opacity-35 hover:border-[#d6b26e]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={activeGuidedIndex >= GUIDED_STOPS.length - 1}
                      onClick={() => jumpToGuidedStop(activeGuidedIndex + 1)}
                      aria-label="Next guided stop"
                      className="rounded-full bg-[#d6b26e] px-4 py-2 text-xs font-semibold text-[#17120c] disabled:opacity-40"
                    >
                      <span className="inline-flex items-center gap-1">
                        Next Stop <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </div>
                </>
              )}

              {/* CASE B: ROOM TOUR OR FREE EXPLORE INSIDE ROOM */}
              {sceneView === 'room' && explorationMode !== 'guided' && activeRoom && activeCategory && (
                <div className="flex w-full flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
                        {activeRoom.roomNumber} · {activeCategory.name} · {activeCategory.areaSqm} m²
                      </span>
                      <p className="text-xs text-[#cfc2ad]">
                        Bathroom: {activeRoom.bathroom.stoneFinish} · Rain Shower{' '}
                        {activeRoom.bathroom.hasBathtub ? '+ Soaking Bathtub' : '(Shower Only)'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        aria-label="Select Guest Room"
                        value={activeRoom.id}
                        onChange={(e) => enterRoomTour(e.target.value, 'bedroom')}
                        className="rounded-full border border-[#d6b26e]/40 bg-[#1e1813] px-3 py-1 text-xs text-[#fff7e8]"
                      >
                        {snapshot.rooms.map((rm) => (
                          <option key={rm.id} value={rm.id}>
                            Room {rm.roomNumber} (L0{rm.floorNumber})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => openBookingModal({ roomId: activeRoom.id, categorySlug: activeCategory.slug })}
                        className="rounded-full bg-[#d6b26e] px-3.5 py-1 text-xs font-semibold text-[#17120c]"
                      >
                        Book {formatMoney(activeCategory.nightlyRatePaise, snapshot.hotel.currency)}/nt
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2">
                    {explorationMode === 'free' ? (
                      <span className="text-xs text-[#d6b26e]">
                        <span className="sm:hidden">Drag screen to look · Use pad to walk</span>
                        <span className="hidden sm:inline">Free Explore Active — Use WASD / Arrow Keys or Joystick + Drag to walk through doorways into the Bathroom &amp; Balcony.</span>
                      </span>
                    ) : (
                      availablePresets.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setActivePresetId(preset.id)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                            activePresetId === preset.id
                              ? 'border-[#f0cf88] bg-[#d6b26e] text-[#17120c]'
                              : 'border-white/15 bg-[#1e1813] text-[#e5d8c2] hover:border-[#d6b26e]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* CASE C: FLOOR CORRIDOR */}
              {sceneView === 'corridor' && explorationMode !== 'guided' && (
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
                      Corridor Walkthrough · {activeFloor?.name}
                    </span>
                    <p className="text-xs text-[#cfc2ad]">
                      Select any suite door in 3D or click a room button to walk across the threshold.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {floorRooms.map((rm) => (
                      <button
                        key={rm.id}
                        type="button"
                        onClick={() => enterRoomTour(rm.id, 'entrance')}
                        className="rounded-full border border-[#d6b26e]/45 bg-[#241d17] px-3 py-1 text-xs font-medium text-[#fff4de] hover:bg-[#332920]"
                      >
                        Enter Room {rm.roomNumber}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CASE D: FACILITY PAVILION */}
              {sceneView === 'facility' && explorationMode !== 'guided' && activeFacility && (
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
                      Level {String(activeFacility.floorNumber).padStart(2, '0')} · {activeFacility.category}
                    </span>
                    <p className="font-serif text-base text-[#fff8ec]">{activeFacility.name}</p>
                    <p className="text-xs text-[#c7baa5]">
                      {activeFacility.hours[0]?.dayRange}: {activeFacility.hours[0]?.openTime} –{' '}
                      {activeFacility.hours[0]?.closeTime} · {activeFacility.usageRestrictions}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {floorFacilities.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => enterFacilityView(f.slug)}
                        className={`rounded-full border px-3 py-1 text-xs transition ${
                          f.slug === activeFacility.slug
                            ? 'border-[#e8c37b] bg-[#d6b26e] font-semibold text-[#17120c]'
                            : 'border-white/15 bg-[#1e1813] text-[#e5d8c2] hover:border-[#d6b26e]'
                        }`}
                      >
                        {f.name.split(' ')[0]} {f.name.split(' ')[1] || ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CASE E: EXTERIOR IN FLOORS MODE */}
              {sceneView === 'exterior' && explorationMode === 'floors' && activeFloor && (
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
                      Architectural Cutaway Inspection
                    </span>
                    <p className="font-serif text-base text-[#fff8ec]">{activeFloor.name}</p>
                    <p className="text-xs text-[#c7baa5]">{activeFloor.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setExplorationMode('floorplan')}
                      className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-[#efe3cd] hover:border-[#d6b26e]"
                    >
                      Open 2D Blueprint
                    </button>
                    <button
                      type="button"
                      onClick={() => enterFloorCorridor(activeFloor.floorNumber)}
                      className="rounded-full bg-[#d6b26e] px-4 py-1.5 text-xs font-semibold text-[#17120c]"
                    >
                      Enter Floor {activeFloor.code} →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
