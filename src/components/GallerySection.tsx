import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_DATA } from '../data/hotelData';
import type { GalleryPhoto } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

const GALLERY_CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Hotel Exterior',
  'Luxury Bedrooms',
  'Swimming Pool',
  'Restaurant',
  'Lobby',
  'Spa',
  'Rooftop',
  'Events & Weddings',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  return (
    <section
      id="gallery"
      className="bg-[#0B0A09] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C9A96E]/20">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
              Architectural Impressions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Hotel Gallery
            </h2>
          </div>
          <p className="text-sm text-[#F7F4EE]/70 max-w-md">
            Select a category to inspect the residence, or click any plate to open full-screen
            editorial view.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Gallery Categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C9A96E] text-[#0B0A09] font-semibold'
                    : 'bg-[#141210] border border-[#C9A96E]/20 text-[#F7F4EE]/80 hover:border-[#C9A96E]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="group relative aspect-[4/3] overflow-hidden bg-[#141210] border border-[#C9A96E]/15 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              <LuxuryImage
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-4 right-4 w-9 h-9 bg-[#0B0A09]/70 backdrop-blur border border-[#C9A96E]/35 flex items-center justify-center text-[#F7F4EE] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#C9A96E]">
                  {photo.category}
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#F7F4EE]">{photo.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && visiblePhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0A09]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 border border-[#C9A96E]/35 text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] flex items-center justify-center cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {visiblePhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label="Previous image"
                className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141210]/80 border border-[#C9A96E]/35 text-[#F7F4EE] hover:border-[#C9A96E] flex items-center justify-center cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                aria-label="Next image"
                className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141210]/80 border border-[#C9A96E]/35 text-[#F7F4EE] hover:border-[#C9A96E] flex items-center justify-center cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="w-full max-w-5xl">
            <div className="aspect-[16/10] bg-[#141210] border border-[#C9A96E]/25 overflow-hidden">
              <LuxuryImage
                src={visiblePhotos[lightboxIndex].image}
                alt={visiblePhotos[lightboxIndex].title}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                  {visiblePhotos[lightboxIndex].category}
                </p>
                <h3 className="font-serif text-2xl mt-0.5">
                  {visiblePhotos[lightboxIndex].title}
                </h3>
                <p className="text-sm text-[#F7F4EE]/75 mt-1">
                  {visiblePhotos[lightboxIndex].caption}
                </p>
              </div>
              <span className="text-xs text-[#F7F4EE]/60 tabular-nums shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
