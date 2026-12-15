import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { SPECIAL_PACKAGES } from '../data/hotelData';

interface PackagesSectionProps {
  onSelectPackage: (packageId: string, recommendedRoomId: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section
      id="offers"
      className="bg-[#141210] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#C9A96E]/20">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
              Curated Privileges
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Special Offers &amp; Stay Packages
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F7F4EE]/75 max-w-md leading-relaxed">
            Seasonal arrangements pairing suite privileges with Michelin-caliber dining, spa
            rituals, and chauffeur transfers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIAL_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col justify-between p-7 sm:p-8 bg-[#0B0A09] border border-[#C9A96E]/20 hover:border-[#C9A96E]/60 transition-colors ${
                idx === 3 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                  <span className="font-serif text-2xl text-[#C9A96E] tabular-nums">
                    {pkg.index}.
                  </span>
                  <span className="text-xs tracking-[0.14em] uppercase text-[#DFC594] tabular-nums">
                    Save {pkg.discountPercent}% · Min {pkg.minNights}{' '}
                    {pkg.minNights === 1 ? 'Night' : 'Nights'}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium text-[#F7F4EE]">
                  {pkg.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EE]/75">
                  {pkg.subtitle}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {pkg.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-xs text-[#F7F4EE]/80">
                      <Check className="w-3.5 h-3.5 text-[#C9A96E] mt-0.5 shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id, pkg.recommendedRoomId)}
                  className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase font-semibold text-[#C9A96E] hover:text-[#DFC594] transition-colors cursor-pointer"
                >
                  <span>Apply Package to Stay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
