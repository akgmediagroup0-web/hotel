import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

export const IntroductionSection: React.FC = () => {
  const [dossierOpen, setDossierOpen] = useState(false);

  return (
    <section
      id="introduction"
      className="relative bg-[#F7F4EE] text-[#1C1814] py-24 lg:py-32 border-t border-[#C9A96E]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#8A6D3B] font-semibold mb-4">
                Heritage &amp; Hospitality &nbsp;·&nbsp; Established 1928
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] font-medium text-[#1C1814]">
                A Neoclassical Sanctuary Crafted for Quiet Perfection.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#4A4138] max-w-xl">
                Originally commissioned in 1928 as a private Riviera-inspired estate, THE GRAND
                ROYALE has welcomed statesmen, luminaries, and discerning travelers for nearly a
                century. Following a meticulous architectural restoration in book-matched marble,
                travertine, and dark walnut, the residence unites timeless European poise with
                effortless contemporary ease.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4A4138] max-w-xl">
                Every arrival begins beside our black basalt reflecting basin, guided discreetly by
                Les Clefs d&apos;Or concierges and private suite butlers devoted to the art of
                personalized calm.
              </p>
            </div>

            {/* Clean Architectural Estate Figures (No Boxes/Pills) */}
            <div className="mt-10 pt-8 border-t border-[#1C1814]/15 grid grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1814] tabular-nums">
                  42
                </p>
                <p className="mt-1 text-xs tracking-wide text-[#6A5E52]">Private Suites &amp; Wings</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1814] tabular-nums">
                  4
                </p>
                <p className="mt-1 text-xs tracking-wide text-[#6A5E52]">Signature Dining Venues</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1814] tabular-nums">
                  24/7
                </p>
                <p className="mt-1 text-xs tracking-wide text-[#6A5E52]">Dedicated Estate Butler</p>
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={() => setDossierOpen(true)}
                className="inline-flex items-center gap-3 px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#1C1814] text-[#F7F4EE] hover:bg-[#C9A96E] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Architectural Dual-Frame Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative min-h-[420px] lg:min-h-full flex flex-col justify-between"
          >
            <div className="relative h-full w-full overflow-hidden bg-[#1C1814]">
              <LuxuryImage
                src={HOTEL_IMAGES.executiveRoyal}
                alt="THE GRAND ROYALE Executive Salon featuring espresso millwork and marble hearth"
                className="w-full h-full object-cover min-h-[420px] lg:h-full transition-transform duration-700 hover:scale-[1.03]"
                containerClassName="w-full h-full min-h-[420px]"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/35 to-transparent p-6 sm:p-8">
                <p className="text-xs tracking-[0.2em] uppercase text-[#DFC594]">
                  The West Horizon Salon
                </p>
                <p className="mt-1 font-serif text-xl text-[#F7F4EE]">
                  Hand-finished espresso oak, Calacatta gold marble, and sunset loggias.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Heritage Dossier Modal */}
      {dossierOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/80 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="heritage-dossier-title"
        >
          <div className="relative w-full max-w-3xl bg-[#141210] border border-[#C9A96E]/30 text-[#F7F4EE] max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#141210]/95 backdrop-blur border-b border-[#C9A96E]/20">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                  Estate Monograph
                </p>
                <h3 id="heritage-dossier-title" className="font-serif text-2xl sm:text-3xl mt-0.5">
                  The Story of THE GRAND ROYALE
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDossierOpen(false)}
                aria-label="Close heritage story"
                className="w-10 h-10 flex items-center justify-center border border-[#C9A96E]/30 text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="aspect-[16/9] overflow-hidden">
                <LuxuryImage
                  src={HOTEL_IMAGES.heroExterior}
                  alt="THE GRAND ROYALE facade at dusk"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-6 py-4 border-y border-[#C9A96E]/20">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">1928</p>
                  <p className="mt-1 text-sm text-[#F7F4EE]/85">
                    Inaugural limestone pavilion completed by Beaux-Arts artisans.
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">2024</p>
                  <p className="mt-1 text-sm text-[#F7F4EE]/85">
                    Subterranean basalt thermal spa &amp; penthouse suites unveiled.
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">Five Stars</p>
                  <p className="mt-1 text-sm text-[#F7F4EE]/85">
                    Recipient of international distinction for service &amp; gastronomy.
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#F7F4EE]/80">
                <p>
                  Guided by the philosophy that true hospitality is felt rather than announced, our
                  estate maintains a remarkable 3-to-1 staff-to-suite ratio. From custom-blended
                  botanical bath elixirs to private sommelier cellar tastings, every stay is tailored
                  quietly around your personal rhythm.
                </p>
                <p>
                  Our private gardens span four landscaped acres of Mediterranean cypress, olive
                  groves, and heated reflecting terraces—just moments from international couture
                  houses yet completely insulated from the pace of the city.
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <a
                  href="#suites"
                  onClick={() => setDossierOpen(false)}
                  className="px-6 py-3 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors"
                >
                  Explore Our Suites
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
