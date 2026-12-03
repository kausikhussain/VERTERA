'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ExplorationMode,
  FacilityRecord,
  FloorRecord,
  InteractiveRoomObject,
  LightingMode,
  PropertySnapshot,
  RoomCategoryRecord,
  RoomRecord,
} from '@/types/hotel';

export type SceneView = 'exterior' | 'corridor' | 'room' | 'facility';

export interface GuidedStop {
  id: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  sceneView: SceneView;
  floorNumber: number;
  roomId?: string;
  facilitySlug?: string;
  presetId?: string;
  cutawayActive?: boolean;
}

export const GUIDED_STOPS: GuidedStop[] = [
  {
    id: 'arrival',
    stageLabel: '01 / Arrival',
    title: 'Coastal Architectural Silhouette',
    subtitle: 'Seven sculptural tiers rising over the Arabian Sea headboard peninsula.',
    sceneView: 'exterior',
    floorNumber: 0,
    cutawayActive: false,
  },
  {
    id: 'cutaway',
    stageLabel: '02 / Building Elevation',
    title: 'Interactive Architectural Cutaway',
    subtitle: 'Slice across Level 02 to inspect wing orientation, elevator core, and balconies.',
    sceneView: 'exterior',
    floorNumber: 2,
    cutawayActive: true,
  },
  {
    id: 'corridor',
    stageLabel: '03 / Floor Corridor',
    title: 'Quiet Timber & Travertine Gallery',
    subtitle: 'Step inside Level 02 to stroll the indirect-lit guestroom wing and choose a suite.',
    sceneView: 'corridor',
    floorNumber: 2,
  },
  {
    id: 'bedroom',
    stageLabel: '04 / Suite Sanctuary',
    title: 'Deluxe Oceanfront King Bedroom',
    subtitle: 'Hand-finished European walnut headboard framing uninterrupted horizon terraces.',
    sceneView: 'room',
    floorNumber: 2,
    roomId: 'rm-201',
    presetId: 'bedroom',
  },
  {
    id: 'bathroom',
    stageLabel: '05 / Connected Bath',
    title: 'Walk-Through Travertine Spa Bath',
    subtitle: 'Step past the open stone pocket door to inspect the monolith vanity, rain shower & tub.',
    sceneView: 'room',
    floorNumber: 2,
    roomId: 'rm-201',
    presetId: 'bathroom',
  },
  {
    id: 'balcony',
    stageLabel: '06 / Terrace Outlook',
    title: 'Cantilevered Arabian Sea Loggia',
    subtitle: 'Triple-glazed acoustic sliders open directly onto your private oceanfront deck.',
    sceneView: 'room',
    floorNumber: 2,
    roomId: 'rm-201',
    presetId: 'balcony',
  },
  {
    id: 'dining',
    stageLabel: '07 / Culinary Pavilion',
    title: 'Brasserie Solis & Boardroom',
    subtitle: 'Level 05 unites wood-fired coastal gastronomy, Café Aurelia, and private executive salons.',
    sceneView: 'facility',
    floorNumber: 5,
    facilitySlug: 'brasserie-solis',
  },
  {
    id: 'rooftop',
    stageLabel: '08 / Sky Sanctuary',
    title: 'Rooftop Infinity Pool & Thermal Spa',
    subtitle: 'Ascend to Level 06 for heated saltwater lap swimming, spa rituals, and sunset fire lounges.',
    sceneView: 'facility',
    floorNumber: 6,
    facilitySlug: 'infinity-sky-pool',
  },
];

interface HotelContextValue {
  snapshot: PropertySnapshot;
  refreshSnapshot: () => Promise<void>;
  lightingMode: LightingMode;
  setLightingMode: (mode: LightingMode) => void;
  explorationMode: ExplorationMode;
  setExplorationMode: (mode: ExplorationMode) => void;
  sceneView: SceneView;
  setSceneView: (view: SceneView) => void;
  selectedFloorNumber: number;
  setSelectedFloorNumber: (floor: number) => void;
  cutawayActive: boolean;
  setCutawayActive: (v: boolean) => void;
  selectedRoomId: string;
  setSelectedRoomId: (roomId: string) => void;
  selectedFacilitySlug: string;
  setSelectedFacilitySlug: (slug: string) => void;
  activePresetId: string;
  setActivePresetId: (presetId: string) => void;
  activeGuidedIndex: number;
  jumpToGuidedStop: (index: number) => void;
  enterFloorCorridor: (floorNumber: number) => void;
  enterRoomTour: (roomId: string, presetId?: string) => void;
  enterFacilityView: (slug: string) => void;
  inspectedObject: InteractiveRoomObject | null;
  setInspectedObject: (obj: InteractiveRoomObject | null) => void;
  bookingModalOpen: boolean;
  bookingPrefillRoomId: string | null;
  bookingPrefillCategorySlug: string | null;
  openBookingModal: (opts?: { roomId?: string | null; categorySlug?: string | null }) => void;
  closeBookingModal: () => void;
  galleryOpen: boolean;
  setGalleryOpen: (v: boolean) => void;
  scrollStoryOpen: boolean;
  setScrollStoryOpen: (v: boolean) => void;
  introOverlayVisible: boolean;
  dismissIntroOverlay: () => void;
  activeFloor: FloorRecord | undefined;
  activeRoom: RoomRecord | undefined;
  activeCategory: RoomCategoryRecord | undefined;
  activeFacility: FacilityRecord | undefined;
  joystickVectorRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const HotelContext = createContext<HotelContextValue | null>(null);

export function HotelProvider({
  initialSnapshot,
  children,
}: {
  initialSnapshot: PropertySnapshot;
  children: React.ReactNode;
}) {
  const [snapshot, setSnapshot] = useState<PropertySnapshot>(initialSnapshot);
  const [lightingMode, setLightingMode] = useState<LightingMode>('sunset');
  const [explorationMode, setExplorationModeState] = useState<ExplorationMode>('guided');
  const [sceneView, setSceneView] = useState<SceneView>('exterior');
  const [selectedFloorNumber, setSelectedFloorNumber] = useState<number>(2);
  const [cutawayActive, setCutawayActive] = useState<boolean>(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('rm-201');
  const [selectedFacilitySlug, setSelectedFacilitySlug] = useState<string>('infinity-sky-pool');
  const [activePresetId, setActivePresetId] = useState<string>('bedroom');
  const [activeGuidedIndex, setActiveGuidedIndex] = useState<number>(0);
  const [inspectedObject, setInspectedObject] = useState<InteractiveRoomObject | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingPrefillRoomId, setBookingPrefillRoomId] = useState<string | null>(null);
  const [bookingPrefillCategorySlug, setBookingPrefillCategorySlug] = useState<string | null>(null);
  const [galleryOpen, setGalleryOpen] = useState<boolean>(false);
  const [scrollStoryOpen, setScrollStoryOpen] = useState<boolean>(false);
  const [introOverlayVisible, setIntroOverlayVisible] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const joystickVectorRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const refreshSnapshot = useCallback(async () => {
    try {
      const res = await fetch('/api/property', { cache: 'no-store' });
      if (res.ok) {
        const next = (await res.json()) as PropertySnapshot;
        setSnapshot(next);
      }
    } catch {
      // Keep last known snapshot on transient failure
    }
  }, []);

  const jumpToGuidedStop = useCallback((index: number) => {
    const safeIdx = Math.max(0, Math.min(GUIDED_STOPS.length - 1, index));
    const stop = GUIDED_STOPS[safeIdx];
    setActiveGuidedIndex(safeIdx);
    setSceneView(stop.sceneView);
    setSelectedFloorNumber(stop.floorNumber);
    setCutawayActive(Boolean(stop.cutawayActive));
    if (stop.roomId) setSelectedRoomId(stop.roomId);
    if (stop.facilitySlug) setSelectedFacilitySlug(stop.facilitySlug);
    if (stop.presetId) setActivePresetId(stop.presetId);
    setInspectedObject(null);
  }, []);

  const setExplorationMode = useCallback(
    (mode: ExplorationMode) => {
      setExplorationModeState(mode);
      setIntroOverlayVisible(false);
      setInspectedObject(null);

      if (mode === 'guided') {
        setScrollStoryOpen(false);
        jumpToGuidedStop(activeGuidedIndex);
      } else if (mode === 'floors') {
        setSceneView('exterior');
        setCutawayActive(true);
      } else if (mode === 'room') {
        setSceneView('room');
        setCutawayActive(false);
      } else if (mode === 'free') {
        if (sceneView === 'exterior') {
          setSceneView('room');
        }
        setCutawayActive(false);
      }
    },
    [activeGuidedIndex, jumpToGuidedStop, sceneView]
  );

  const enterFloorCorridor = useCallback(
    (floorNumber: number) => {
      setIntroOverlayVisible(false);
      setSelectedFloorNumber(floorNumber);
      setCutawayActive(false);
      setInspectedObject(null);
      if (floorNumber === 0 || floorNumber === 5 || floorNumber === 6) {
        const fac = snapshot.facilities.find((f) => f.floorNumber === floorNumber);
        if (fac) {
          setSelectedFacilitySlug(fac.slug);
          setSceneView('facility');
          setExplorationModeState('floors');
          return;
        }
      }
      setSceneView('corridor');
      setExplorationModeState('floors');
    },
    [snapshot.facilities]
  );

  const enterRoomTour = useCallback(
    (roomId: string, presetId = 'entrance') => {
      const target = snapshot.rooms.find((r) => r.id === roomId || r.roomNumber === roomId);
      if (!target) return;
      setIntroOverlayVisible(false);
      setSelectedRoomId(target.id);
      setSelectedFloorNumber(target.floorNumber);
      setActivePresetId(presetId);
      setSceneView('room');
      setExplorationModeState('room');
      setCutawayActive(false);
      setInspectedObject(null);
    },
    [snapshot.rooms]
  );

  const enterFacilityView = useCallback(
    (slug: string) => {
      const fac = snapshot.facilities.find((f) => f.slug === slug);
      if (!fac) return;
      setIntroOverlayVisible(false);
      setSelectedFacilitySlug(fac.slug);
      setSelectedFloorNumber(fac.floorNumber);
      setSceneView('facility');
      setExplorationModeState('floors');
      setCutawayActive(false);
      setInspectedObject(null);
    },
    [snapshot.facilities]
  );

  const openBookingModal = useCallback(
    (opts?: { roomId?: string | null; categorySlug?: string | null }) => {
      setBookingPrefillRoomId(opts?.roomId ?? null);
      setBookingPrefillCategorySlug(opts?.categorySlug ?? null);
      setBookingModalOpen(true);
    },
    []
  );

  const closeBookingModal = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  const dismissIntroOverlay = useCallback(() => {
    setIntroOverlayVisible(false);
  }, []);

  const activeFloor = useMemo(
    () => snapshot.floors.find((f) => f.floorNumber === selectedFloorNumber),
    [snapshot.floors, selectedFloorNumber]
  );

  const activeRoom = useMemo(
    () => snapshot.rooms.find((r) => r.id === selectedRoomId) || snapshot.rooms[0],
    [snapshot.rooms, selectedRoomId]
  );

  const activeCategory = useMemo(
    () => snapshot.categories.find((c) => c.id === activeRoom?.categoryId) || snapshot.categories[0],
    [snapshot.categories, activeRoom]
  );

  const activeFacility = useMemo(
    () => snapshot.facilities.find((f) => f.slug === selectedFacilitySlug) || snapshot.facilities[0],
    [snapshot.facilities, selectedFacilitySlug]
  );

  const value: HotelContextValue = {
    snapshot,
    refreshSnapshot,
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
    selectedRoomId,
    setSelectedRoomId,
    selectedFacilitySlug,
    setSelectedFacilitySlug,
    activePresetId,
    setActivePresetId,
    activeGuidedIndex,
    jumpToGuidedStop,
    enterFloorCorridor,
    enterRoomTour,
    enterFacilityView,
    inspectedObject,
    setInspectedObject,
    bookingModalOpen,
    bookingPrefillRoomId,
    bookingPrefillCategorySlug,
    openBookingModal,
    closeBookingModal,
    galleryOpen,
    setGalleryOpen,
    scrollStoryOpen,
    setScrollStoryOpen,
    introOverlayVisible,
    dismissIntroOverlay,
    activeFloor,
    activeRoom,
    activeCategory,
    activeFacility,
    joystickVectorRef,
    reducedMotion,
  };

  return <HotelContext.Provider value={value}>{children}</HotelContext.Provider>;
}

export function useHotel(): HotelContextValue {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error('useHotel must be used inside HotelProvider');
  return ctx;
}
