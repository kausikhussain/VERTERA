'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ArrowRight } from 'lucide-react';
import { GUIDED_STOPS, useHotel } from '@/store/HotelContext';

gsap.registerPlugin(ScrollTrigger);

export function ScrollStoryOverlay() {
  const {
    scrollStoryOpen,
    setScrollStoryOpen,
    jumpToGuidedStop,
    activeGuidedIndex,
    openBookingModal,
    enterRoomTour,
  } = useHotel();

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollStoryOpen || !containerRef.current) return;
    const scroller = containerRef.current;
    const sections = scroller.querySelectorAll<HTMLElement>('[data-story-stage]');
    const triggers: ScrollTrigger[] = [];

    sections.forEach((sec, idx) => {
      const st = ScrollTrigger.create({
        scroller,
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => jumpToGuidedStop(idx),
        onEnterBack: () => jumpToGuidedStop(idx),
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [scrollStoryOpen, jumpToGuidedStop]);

  if (!scrollStoryOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-20 overflow-y-auto scroll-smooth"
      aria-label="Scroll-driven 8-stage architectural walkthrough"
    >
      {/* Floating Sticky Exit & Progress Bar */}
      <div className="pointer-events-none fixed top-20 right-4 z-30 flex items-center gap-2 sm:right-8">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#d6b26e]/40 bg-[#120f0c]/88 px-3.5 py-1.5 text-xs text-[#f4e8d2] backdrop-blur-md">
          <span className="font-mono text-[#d6b26e]">
            {String(activeGuidedIndex + 1).padStart(2, '0')} / {String(GUIDED_STOPS.length).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline">Scroll Journey (Reverse supported)</span>
          <button
            type="button"
            onClick={() => setScrollStoryOpen(false)}
            className="ml-1 flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 text-[11px] hover:border-[#d6b26e]"
          >
            <X className="h-3 w-3" />
            Exit Scroll
          </button>
        </div>
      </div>

      {GUIDED_STOPS.map((stop, idx) => (
        <section
          key={stop.id}
          data-story-stage={stop.id}
          className="pointer-events-none flex min-h-screen items-end px-4 pb-16 sm:items-center sm:px-10 sm:pb-0"
        >
          <div className="pointer-events-auto max-w-md rounded-2xl border border-[#d6b26e]/35 bg-[#120f0c]/82 p-5 text-[#f6eedf] shadow-2xl backdrop-blur-md">
            <span className="text-[10px] font-semibold tracking-[0.26em] text-[#d6b26e] uppercase">
              {stop.stageLabel}
            </span>
            <h2 className="mt-1.5 font-serif text-2xl text-[#fff7e8]">{stop.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#d7cbb7]">{stop.subtitle}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {stop.roomId && (
                <button
                  type="button"
                  onClick={() => {
                    setScrollStoryOpen(false);
                    enterRoomTour(stop.roomId!, stop.presetId || 'bedroom');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b26e]/60 px-3.5 py-1.5 text-xs font-medium text-[#f7ebd4] hover:border-[#f2cf88]"
                >
                  Inspect Room in Free Mode
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              {idx === GUIDED_STOPS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setScrollStoryOpen(false);
                    openBookingModal();
                  }}
                  className="rounded-full bg-[#d6b26e] px-4 py-1.5 text-xs font-semibold text-[#17120c]"
                >
                  Check Availability & Reserve
                </button>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
