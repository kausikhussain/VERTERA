'use client';

import React from 'react';
import { X, Compass } from 'lucide-react';
import { useHotel } from '@/store/HotelContext';

export function ArchitecturalPopover() {
  const { inspectedObject, setInspectedObject, setActivePresetId, sceneView } = useHotel();

  if (!inspectedObject || sceneView !== 'room') return null;

  return (
    <aside
      aria-label="Architectural feature detail"
      className="fixed right-4 bottom-24 z-30 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#d6b26e]/45 bg-[#14100d]/92 p-4 text-[#f5ecd9] shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] tracking-[0.2em] text-[#d6b26e] uppercase">
            Architectural Specification · {inspectedObject.zone}
          </span>
          <h3 className="mt-0.5 font-serif text-base text-[#fff8ed]">{inspectedObject.label}</h3>
        </div>
        <button
          type="button"
          onClick={() => setInspectedObject(null)}
          aria-label="Close architectural specification"
          className="rounded-full p-1 text-[#bfb39d] hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#d7cbb7]">{inspectedObject.description}</p>

      <dl className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
        <div className="flex justify-between gap-2">
          <dt className="text-[#9e917d]">Material Finish</dt>
          <dd className="text-right font-medium text-[#f2e4ca]">{inspectedObject.material}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#9e917d]">Dimensions</dt>
          <dd className="text-right font-mono text-[#e2d4bc]">{inspectedObject.dimensions}</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => {
          setActivePresetId(inspectedObject.zone === 'bathroom' ? 'bathroom' : inspectedObject.zone === 'balcony' ? 'balcony' : 'bedroom');
        }}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#d6b26e]/50 bg-[#231b14] py-1.5 text-[11px] font-medium text-[#f4e4c4] hover:border-[#f0cf88]"
      >
        <Compass className="h-3.5 w-3.5" />
        Frame This Feature
      </button>
    </aside>
  );
}
