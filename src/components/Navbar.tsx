import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookStayClick: () => void;
}

const NAV_LINKS = [
  { label: 'Suites', href: '#suites' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Dining', href: '#dining' },
  { label: 'Events', href: '#events' },
  { label: 'Location', href: '#location' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookStayClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0A09]/90 backdrop-blur-md border-b border-[#C9A96E]/20 py-3.5'
          : 'bg-gradient-to-b from-[#0B0A09]/80 via-[#0B0A09]/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl tracking-[0.18em] font-semibold text-[#F7F4EE] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
        >
          THE GRAND ROYALE
        </a>

        {/* Zone 2: Concise single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-[#F7F4EE]/85 hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookStayClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
          >
            Book Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F7F4EE] border border-[#C9A96E]/30 hover:border-[#C9A96E] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0A09]/98 backdrop-blur-lg border-t border-[#C9A96E]/20 px-6 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-base font-medium text-[#F7F4EE] hover:text-[#C9A96E] py-2 border-b border-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookStayClick();
              }}
              className="mt-2 w-full py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors"
            >
              Book Stay
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
