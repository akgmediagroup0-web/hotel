/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { HOTEL_CONTACT } from './data/hotelData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionSection } from './components/IntroductionSection';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { DiningSection } from './components/DiningSection';
import { GallerySection } from './components/GallerySection';
import { PackagesSection } from './components/PackagesSection';
import { BookingSection } from './components/BookingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EventsSection } from './components/EventsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedRoomId, setSelectedRoomId] = useState('presidential-suite');
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [showEntranceCurtain, setShowEntranceCurtain] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEntranceCurtain(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    scrollToSection('booking');
  };

  const handleSelectPackage = (packageId: string, recommendedRoomId: string) => {
    setSelectedPackageId(packageId);
    setSelectedRoomId(recommendedRoomId);
    scrollToSection('booking');
  };

  const whatsappUrl = `https://wa.me/${HOTEL_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello THE GRAND ROYALE Concierge, I would like to enquire about a suite reservation.'
  )}`;

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F7F4EE]">
      {/* Required Google Maps Platform Demo Quota Banner (Case A) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Subtle Luxury Entrance Curtain */}
      <AnimatePresence>
        {showEntranceCurtain && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-[#0B0A09] flex flex-col items-center justify-center pointer-events-none"
          >
            <p className="font-serif text-2xl sm:text-3xl tracking-[0.28em] text-[#F7F4EE]">
              THE GRAND ROYALE
            </p>
            <p className="mt-2 text-[11px] tracking-[0.3em] uppercase text-[#C9A96E]">
              Experience Luxury · Discover Comfort
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar onBookStayClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection
          onExploreRooms={() => scrollToSection('suites')}
          onBookStay={() => scrollToSection('booking')}
        />
        <IntroductionSection />
        <RoomsSection onBookRoom={handleBookRoom} />
        <FacilitiesSection />
        <DiningSection />
        <GallerySection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <BookingSection
          selectedRoomId={selectedRoomId}
          selectedPackageId={selectedPackageId}
          onSelectRoomId={setSelectedRoomId}
          onSelectPackageId={setSelectedPackageId}
        />
        <TestimonialsSection />
        <EventsSection />
        <LocationSection />
      </main>

      <Footer />

      {/* Discreet Floating WhatsApp Concierge Action */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Concierge via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#141210]/95 backdrop-blur-md border border-[#C9A96E]/50 text-[#F7F4EE] hover:bg-[#C9A96E] hover:text-[#0B0A09] shadow-xl transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
        <span className="hidden sm:inline text-xs tracking-[0.14em] uppercase font-medium">
          Concierge
        </span>
      </a>
    </div>
  );
}
