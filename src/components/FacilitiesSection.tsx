import React from 'react';
import { motion } from 'motion/react';
import {
  Waves,
  Sparkles,
  Dumbbell,
  Wifi,
  UtensilsCrossed,
  Plane,
  Presentation,
  Car,
  Shirt,
  BellRing,
} from 'lucide-react';
import { FACILITIES_DATA, HOTEL_IMAGES } from '../data/hotelData';
import type { FacilityItem } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

const ICON_MAP: Record<FacilityItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Waves,
  Sparkles,
  Dumbbell,
  Wifi,
  UtensilsCrossed,
  Plane,
  Presentation,
  Car,
  Shirt,
  BellRing,
};

export const FacilitiesSection: React.FC = () => {
  return (
    <section
      id="facilities"
      className="bg-[#141210] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Featured Spa/Pool Showcase Split */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch pb-16 border-b border-[#C9A96E]/20">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
                Wellness &amp; Estate Services
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12]">
                Curated Amenities for Effortless Living.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#F7F4EE]/75">
                From our subterranean black basalt thermal infinity pool and holistic spa sanctuary
                to private aviation transfers and 24-hour Les Clefs d&apos;Or concierge care, every
                service operates with silent precision.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">Thermal Pool</p>
                <p className="mt-1 text-[#F7F4EE]/85 tabular-nums">35m Heated Basalt Sanctuary</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">Private Fleet</p>
                <p className="mt-1 text-[#F7F4EE]/85">Rolls-Royce &amp; Maybach Transfers</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[420px] overflow-hidden bg-[#0B0A09]">
            <LuxuryImage
              src={HOTEL_IMAGES.spaSanctuary}
              alt="THE GRAND ROYALE subterranean thermal spa and heated infinity pool"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              containerClassName="w-full h-full min-h-[340px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#DFC594]">
                  The Thermal Colonnade &amp; Spa
                </p>
                <p className="font-serif text-2xl text-[#F7F4EE] mt-0.5">
                  Indoor-Outdoor Mineral Pool &amp; Hammam
                </p>
              </div>
              <span className="text-xs text-[#F7F4EE]/80 tabular-nums">Open Daily · 06:30 – 22:00</span>
            </div>
          </div>
        </div>

        {/* All 10 Facilities Architectural Index */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#C9A96E]/15 border border-[#C9A96E]/15">
          {FACILITIES_DATA.map((facility, idx) => {
            const IconComponent = ICON_MAP[facility.iconName];
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#141210] p-6 sm:p-7 flex flex-col justify-between hover:bg-[#1A1714] transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 border border-[#C9A96E]/30 flex items-center justify-center text-[#C9A96E] group-hover:bg-[#C9A96E] group-hover:text-[#0B0A09] transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] tracking-[0.16em] uppercase text-[#F7F4EE]/45 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#F7F4EE]">{facility.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F4EE]/70">
                    {facility.description}
                  </p>
                </div>

                <p className="mt-5 pt-3 border-t border-white/10 text-[11px] tracking-wide text-[#C9A96E]/90 tabular-nums">
                  {facility.hours}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
