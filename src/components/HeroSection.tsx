import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface HeroSectionProps {
  onExploreRooms: () => void;
  onBookStay: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreRooms, onBookStay }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0A09]"
    >
      {/* Full-screen cinematic slow-motion hotel backdrop */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: [1.08, 1.0, 1.05] }}
        transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="absolute inset-0 will-change-transform"
      >
        <LuxuryImage
          src={HOTEL_IMAGES.heroExterior}
          alt="THE GRAND ROYALE neoclassical limestone facade and illuminated twilight reflecting pool"
          className="w-full h-full object-cover object-center"
          containerClassName="w-full h-full"
        />
      </motion.div>

      {/* Atmospheric ambient warm reflection & measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B0A09]/70 via-[#0B0A09]/35 to-[#0B0A09]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/65 via-transparent to-[#0B0A09]/55"
      />

      {/* Centered Editorial Focal Anchor */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.28em] uppercase text-[#DFC594] mb-6"
        >
          Experience Luxury &nbsp;·&nbsp; Discover Comfort
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] font-medium tracking-tight text-[#F7F4EE] max-w-4xl mx-auto"
        >
          Where Luxury Meets Extraordinary Experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg leading-relaxed text-[#F7F4EE]/85 max-w-2xl mx-auto font-normal"
        >
          An intimate five-star sanctuary of limestone colonnades, private butler-serviced suites,
          rooftop gastronomy, and subterranean thermal waters crafted for unhurried stays.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onBookStay}
            className="w-full sm:w-auto px-8 py-4 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
          >
            Book Your Stay
          </button>

          <button
            type="button"
            onClick={onExploreRooms}
            className="w-full sm:w-auto px-8 py-4 text-xs tracking-[0.16em] uppercase font-semibold border border-[#F7F4EE]/40 bg-[#0B0A09]/40 backdrop-blur-md text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
          >
            Explore Rooms
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#introduction"
        aria-label="Scroll to Hotel Introduction"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F7F4EE]/75 hover:text-[#C9A96E] transition-colors group"
      >
        <span className="text-[11px] tracking-[0.26em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-[#C9A96E]" />
        </motion.span>
      </a>
    </section>
  );
};
