import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/hotelData';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS_DATA[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section
      id="reviews"
      className="bg-[#0B0A09] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
          Guest Chronicles
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
          Reflections from Our Residents
        </h2>

        <div className="mt-14 relative border border-[#C9A96E]/25 bg-[#141210] px-6 py-12 sm:px-14 sm:py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Star Rating */}
              <div
                className="flex items-center justify-center gap-1.5 text-[#C9A96E]"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#C9A96E]" />
                ))}
              </div>

              <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-3xl leading-relaxed text-[#F7F4EE] max-w-3xl mx-auto">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="flex flex-col items-center gap-3 pt-2">
                <div className="w-12 h-12 rounded-full border border-[#C9A96E]/50 bg-[#0B0A09] flex items-center justify-center font-serif text-lg tracking-wider text-[#DFC594]">
                  {current.initials}
                </div>
                <div>
                  <p className="font-medium text-base text-[#F7F4EE]">{current.guestName}</p>
                  <p className="text-xs text-[#F7F4EE]/65 mt-0.5">
                    {current.origin} &nbsp;·&nbsp; {current.suiteStayed} &nbsp;·&nbsp;{' '}
                    {current.stayDate}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous guest review"
              className="w-11 h-11 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View review by ${item.guestName}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-[#C9A96E]' : 'w-2.5 bg-[#F7F4EE]/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next guest review"
              className="w-11 h-11 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
