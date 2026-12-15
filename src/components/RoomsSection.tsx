import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, ArrowUpRight, Maximize2 } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';
import type { RoomSuite } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface RoomsSectionProps {
  onBookRoom: (roomId: string) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onBookRoom }) => {
  const [selectedRoom, setSelectedRoom] = useState<RoomSuite | null>(null);

  return (
    <section id="suites" className="bg-[#0B0A09] text-[#F7F4EE] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#C9A96E]/20">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
              Private Residences &amp; Quarters
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F7F4EE]">
              Luxury Rooms &amp; Suites
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F7F4EE]/75 max-w-md leading-relaxed">
            Each chamber is appointed in bespoke walnut millwork, Italian sateen bedding, and
            Calacatta marble with dedicated 24-hour butler service.
          </p>
        </div>

        {/* Rooms Grid: Asymmetric editorial rhythm (3 top, 2 flagship bottom) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {ROOMS_DATA.map((room, idx) => {
            const isFlagship = idx >= 3;
            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col bg-[#141210] border border-[#C9A96E]/20 transition-all duration-300 hover:border-[#C9A96E]/60 hover:-translate-y-1 [perspective:1200px] ${
                  isFlagship ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                {/* Suite Photograph */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1E1915]">
                  <LuxuryImage
                    src={room.image}
                    alt={`${room.name} interior at THE GRAND ROYALE`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    containerClassName="w-full h-full"
                    fallbackTitle={room.name}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-70"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    aria-label={`Inspect ${room.name} details`}
                    className="absolute top-4 right-4 w-10 h-10 bg-[#0B0A09]/70 backdrop-blur-md border border-[#C9A96E]/35 text-[#F7F4EE] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Suite Details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Quiet 1-line kicker + price */}
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                        {room.category}
                      </span>
                      <span className="text-sm font-medium text-[#F7F4EE] tabular-nums whitespace-nowrap">
                        <span className="font-serif text-xl text-[#DFC594]">
                          ${room.pricePerNight.toLocaleString()}
                        </span>{' '}
                        <span className="text-xs text-[#F7F4EE]/60">/ night</span>
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#F7F4EE]">
                      {room.name}
                    </h3>

                    {/* Unboxed Clean Metadata with middot separators */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#F7F4EE]/70 tabular-nums">
                      <span>{room.sizeSqm} m²</span>
                      <span aria-hidden="true">·</span>
                      <span>Up to {room.maxGuests} Guests</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.bedType}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#F7F4EE]/80">
                      {room.description}
                    </p>

                    {/* Curated Amenities */}
                    <ul className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {room.amenities.slice(0, 4).map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-[#F7F4EE]/75"
                        >
                          <Check className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" />
                          <span className="truncate">{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-7 pt-5 border-t border-[#C9A96E]/15 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="flex-1 py-3 px-4 text-xs tracking-[0.14em] uppercase font-medium border border-[#C9A96E]/35 text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookRoom(room.id)}
                      className="flex-1 py-3 px-4 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Suite Detail & Architectural Specification Modal */}
      {selectedRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="suite-modal-title"
        >
          <div className="relative w-full max-w-4xl bg-[#141210] border border-[#C9A96E]/35 text-[#F7F4EE] max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#141210]/95 backdrop-blur border-b border-[#C9A96E]/20">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                  {selectedRoom.floorplanWing}
                </p>
                <h3 id="suite-modal-title" className="font-serif text-2xl sm:text-3xl mt-0.5">
                  {selectedRoom.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRoom(null)}
                aria-label="Close suite details"
                className="w-10 h-10 flex items-center justify-center border border-[#C9A96E]/30 text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-7 aspect-[4/3] overflow-hidden bg-[#1E1915]">
                  <LuxuryImage
                    src={selectedRoom.image}
                    alt={`${selectedRoom.name} interior view`}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                {/* Architectural Suite Specification & Schematic Plate */}
                <div className="md:col-span-5 bg-[#0B0A09] border border-[#C9A96E]/20 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                      Architectural Specifications
                    </p>
                    <dl className="mt-4 space-y-3 text-sm tabular-nums">
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <dt className="text-[#F7F4EE]/60">Interior Area</dt>
                        <dd className="font-medium">{selectedRoom.sizeSqm} m²</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <dt className="text-[#F7F4EE]/60">Occupancy</dt>
                        <dd className="font-medium">Up to {selectedRoom.maxGuests} Guests</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <dt className="text-[#F7F4EE]/60">Bedding</dt>
                        <dd className="font-medium">{selectedRoom.bedType}</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <dt className="text-[#F7F4EE]/60">Aspect</dt>
                        <dd className="font-medium">{selectedRoom.viewType}</dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-[#F7F4EE]/60">Nightly Tariff</dt>
                        <dd className="font-serif text-xl text-[#DFC594]">
                          ${selectedRoom.pricePerNight.toLocaleString()}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Minimalist Architectural Floorplan SVG */}
                  <div className="mt-4 pt-4 border-t border-[#C9A96E]/15">
                    <svg
                      viewBox="0 0 260 72"
                      className="w-full h-16 text-[#C9A96E]/60"
                      aria-hidden="true"
                    >
                      <rect
                        x="4"
                        y="6"
                        width="252"
                        height="60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <line x1="100" y1="6" x2="100" y2="66" stroke="currentColor" strokeWidth="0.75" />
                      <line x1="185" y1="6" x2="185" y2="66" stroke="currentColor" strokeWidth="0.75" />
                      <text x="52" y="39" textAnchor="middle" fill="#F7F4EE" fontSize="8" opacity="0.7">
                        TERRACE
                      </text>
                      <text x="142" y="39" textAnchor="middle" fill="#F7F4EE" fontSize="8" opacity="0.7">
                        MASTER SALON
                      </text>
                      <text x="222" y="39" textAnchor="middle" fill="#F7F4EE" fontSize="8" opacity="0.7">
                        MARBLE BATH
                      </text>
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-xl text-[#DFC594]">Residence Overview</h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F7F4EE]/80">
                  {selectedRoom.description} {selectedRoom.extendedStory}
                </p>
              </div>

              <div>
                <h4 className="font-serif text-xl text-[#DFC594]">Included Privileges &amp; Amenities</h4>
                <ul className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedRoom.amenities.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#F7F4EE]/85 py-2 border-b border-white/10"
                    >
                      <Check className="w-4 h-4 text-[#C9A96E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#C9A96E]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-[#F7F4EE]/65">
                  Includes daily complimentary Wi-Fi, thermal spa access, and Les Clefs d&apos;Or
                  concierge assistance.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedRoom.id;
                    setSelectedRoom(null);
                    onBookRoom(targetId);
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reserve This Suite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
