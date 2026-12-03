'use client';

import React, { useState } from 'react';
import { X, Compass, Calendar, Bath, BedDouble, Clock, Search } from 'lucide-react';
import { formatMoney } from '@/lib/format';
import { useHotel } from '@/store/HotelContext';

type Tab = 'rooms' | 'facilities' | 'lookup';

export function RoomsAndFacilitiesDrawer() {
  const {
    snapshot,
    galleryOpen,
    setGalleryOpen,
    enterRoomTour,
    enterFacilityView,
    openBookingModal,
  } = useHotel();

  const [tab, setTab] = useState<Tab>('rooms');
  const [refInput, setRefInput] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<Record<string, unknown> | null>(null);

  if (!galleryOpen) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/reservations/${encodeURIComponent(refInput.trim())}?token=${encodeURIComponent(tokenInput.trim())}`,
        { cache: 'no-store' }
      );
      const data = (await res.json()) as Record<string, unknown>;
      if (!res.ok) {
        setLookupError(String(data.error || 'Reservation lookup denied.'));
      } else {
        setLookupResult(data);
      }
    } catch {
      setLookupError('Network error while looking up reservation.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#090807]/82 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-label="Rooms, Facilities and Reservation Directory"
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#d6b26e]/35 bg-[#15120f] text-[#f5ecd9] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6b26e]/20 px-4 py-3.5 sm:px-6">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#d6b26e] uppercase">
              {snapshot.hotel.subtitle}
            </p>
            <h2 className="font-serif text-xl text-[#fff8ec]">Suites, Facilities & Bookings</h2>
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                ['rooms', `Accommodations (${snapshot.categories.length})`],
                ['facilities', `Facilities (${snapshot.facilities.length})`],
                ['lookup', 'My Reservation'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  tab === key
                    ? 'border-[#e8c37b] bg-[#d6b26e] text-[#17120c]'
                    : 'border-white/15 bg-[#1f1a15] text-[#dfd2bc] hover:border-[#d6b26e]/60'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              aria-label="Close directory"
              className="ml-1 rounded-full border border-white/15 p-1.5 text-[#ded2be] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === 'rooms' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#d6b26e]/25 bg-[#1c1712] px-4 py-2.5 text-xs text-[#cfc2ad]">
                Notice: Gallery previews are procedural <strong>Illustrative 3D Renderings</strong> generated directly
                from our Three.js architectural scenes — enter any suite to walk through the bedroom, connected bath, and terrace live.
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {snapshot.categories.map((cat) => {
                  const catRooms = snapshot.rooms.filter((r) => r.categoryId === cat.id);
                  const primaryRoom = catRooms[0];
                  const heroMedia = cat.media[0];
                  return (
                    <article
                      key={cat.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#d6b26e]/25 bg-[#1b1612]"
                    >
                      <div className="relative h-48 w-full bg-[#100d0b]">
                        {heroMedia ? (
                          <img
                            src={heroMedia.imageUrl}
                            alt={heroMedia.title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : null}
                        <span className="absolute bottom-2.5 left-3 rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 text-[10px] tracking-wider text-[#f3e6cf] uppercase backdrop-blur-sm">
                          Illustrative 3D Render · {cat.areaSqm} m²
                        </span>
                        <span className="absolute top-2.5 right-3 rounded-full bg-[#14110e]/90 px-3 py-1 text-xs font-semibold text-[#e6c37b]">
                          {formatMoney(cat.nightlyRatePaise, snapshot.hotel.currency)} / night
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="font-serif text-lg text-[#fff7e8]">{cat.name}</h3>
                        <p className="mt-0.5 text-xs text-[#d6b26e]">{cat.tagline}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#d2c6b3]">{cat.description}</p>

                        <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#e5d8c3]">
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5">
                            <BedDouble className="h-3 w-3 text-[#d6b26e]" />
                            {cat.bedConfig}
                          </span>
                          {primaryRoom && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5">
                              <Bath className="h-3 w-3 text-[#d6b26e]" />
                              {primaryRoom.bathroom.hasBathtub ? 'Rain Shower & Soaking Bath' : 'Walk-in Rain Shower'}
                            </span>
                          )}
                        </div>

                        {/* Individual rooms in this category */}
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                          {catRooms.map((rm) => (
                            <button
                              key={rm.id}
                              type="button"
                              onClick={() => {
                                setGalleryOpen(false);
                                enterRoomTour(rm.id, 'bedroom');
                              }}
                              className="rounded-lg border border-[#d6b26e]/35 bg-[#241d17] px-2.5 py-1 text-[11px] text-[#f4e6ce] hover:border-[#f0cf88]"
                            >
                              Room {rm.roomNumber} (L0{rm.floorNumber})
                            </button>
                          ))}
                        </div>

                        <div className="mt-4 flex gap-2">
                          {primaryRoom && (
                            <button
                              type="button"
                              onClick={() => {
                                setGalleryOpen(false);
                                enterRoomTour(primaryRoom.id, 'bedroom');
                              }}
                              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#d6b26e]/60 py-2 text-xs font-medium text-[#f5e7cf] hover:border-[#f2cf88]"
                            >
                              <Compass className="h-3.5 w-3.5" />
                              Inspect Suite 3D
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setGalleryOpen(false);
                              openBookingModal({ categorySlug: cat.slug });
                            }}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#d6b26e] py-2 text-xs font-semibold text-[#17120c] hover:bg-[#e7c47d]"
                          >
                            <Calendar className="h-3.5 w-3.5" />
                            Check & Book
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'facilities' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {snapshot.facilities.map((fac) => {
                const media = fac.media[0];
                return (
                  <article
                    key={fac.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#d6b26e]/25 bg-[#1b1612]"
                  >
                    <div className="relative h-40 w-full bg-[#100d0b]">
                      {media ? (
                        <img
                          src={media.imageUrl}
                          alt={fac.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : null}
                      <span className="absolute top-2.5 left-3 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] tracking-wider text-[#e6c37b] uppercase">
                        Level {String(fac.floorNumber).padStart(2, '0')} · {fac.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-serif text-base text-[#fff7e8]">{fac.name}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#cfc2ae]">{fac.description}</p>

                      <div className="mt-3 space-y-1 text-[11px] text-[#e5d8c3]">
                        {fac.hours.map((h, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 shrink-0 text-[#d6b26e]" />
                            <span>
                              {h.dayRange}: {h.openTime}–{h.closeTime}
                            </span>
                          </div>
                        ))}
                        <p className="text-[11px] text-[#a89a84]">{fac.usageRestrictions}</p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {fac.services.slice(0, 3).map((s) => (
                          <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-[#d8cbb7]">
                            {s}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setGalleryOpen(false);
                          enterFacilityView(fac.slug);
                        }}
                        className="mt-4 flex items-center justify-center gap-1.5 rounded-full border border-[#d6b26e]/60 py-1.5 text-xs font-medium text-[#f5e7cf] hover:border-[#f2cf88]"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        Explore Pavilion in 3D
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {tab === 'lookup' && (
            <div className="mx-auto max-w-xl rounded-2xl border border-[#d6b26e]/30 bg-[#1b1612] p-5">
              <h3 className="font-serif text-lg text-[#fff7e8]">Retrieve Guest Reservation Receipt</h3>
              <p className="mt-1 text-xs text-[#cfc2ad]">
                For guest privacy, reservations require both the unique Booking Reference and private Access Token generated during checkout.
              </p>

              <form onSubmit={handleLookup} className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs text-[#d8cbb7]" htmlFor="lookup-ref">
                    Booking Reference
                  </label>
                  <input
                    id="lookup-ref"
                    value={refInput}
                    onChange={(e) => setRefInput(e.target.value)}
                    placeholder="GH-26-XXXXXX"
                    required
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#100d0b] px-3 py-2 text-sm text-[#fff7e8] focus:border-[#d6b26e] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#d8cbb7]" htmlFor="lookup-token">
                    Private Reservation Token
                  </label>
                  <input
                    id="lookup-token"
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="48-character verification token"
                    required
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#100d0b] px-3 py-2 font-mono text-xs text-[#fff7e8] focus:border-[#d6b26e] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d6b26e] px-5 py-2 text-xs font-semibold text-[#17120c]"
                >
                  <Search className="h-3.5 w-3.5" />
                  {lookupLoading ? 'Verifying...' : 'Retrieve Reservation'}
                </button>
              </form>

              {lookupError && (
                <p className="mt-3 rounded-lg border border-red-400/35 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                  {lookupError}
                </p>
              )}

              {lookupResult && (
                <div className="mt-4 space-y-2 rounded-xl border border-[#d6b26e]/35 bg-[#120f0c] p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#a89a84]">Reference / Status</span>
                    <span className="font-semibold text-[#e8c37b]">
                      {String(lookupResult.bookingReference)} · {String(lookupResult.status)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a89a84]">Suite / Room</span>
                    <span>
                      {String(lookupResult.roomName)} (L0{String(lookupResult.floorNumber)})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a89a84]">Dates</span>
                    <span>
                      {String(lookupResult.checkIn)} → {String(lookupResult.checkOut)} ({String(lookupResult.nights)} nights)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a89a84]">Total</span>
                    <span className="font-semibold">
                      {formatMoney(Number(lookupResult.totalPaise), String(lookupResult.currency))}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
