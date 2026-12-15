import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Linkedin, Mail, X } from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Subscription failed.');
      } else {
        setSubscribed(true);
        setNewsletterEmail('');
      }
    } catch {
      setError('Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#070605] text-[#F7F4EE] border-t border-[#C9A96E]/20 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="font-serif text-2xl tracking-[0.18em] font-semibold text-[#F7F4EE]"
            >
              THE GRAND ROYALE
            </a>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
              {HOTEL_CONTACT.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#F7F4EE]/70 max-w-sm">
              A neoclassical five-star sanctuary uniting timeless architectural elegance, bespoke
              butler-serviced suites, rooftop gastronomy, and thermal wellness.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THE GRAND ROYALE Instagram"
                className="w-9 h-9 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE]/80 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THE GRAND ROYALE LinkedIn"
                className="w-9 h-9 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE]/80 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${HOTEL_CONTACT.email}`}
                aria-label="Email THE GRAND ROYALE"
                className="w-9 h-9 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE]/80 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E] font-semibold">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75">
              <li>
                <a href="#introduction" className="hover:text-[#C9A96E] transition-colors">
                  Our Heritage
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-[#C9A96E] transition-colors">
                  Fine Dining
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C9A96E] transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#C9A96E] transition-colors">
                  Special Offers
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#C9A96E] transition-colors">
                  Events &amp; Weddings
                </a>
              </li>
            </ul>
          </div>

          {/* Rooms & Suites */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E] font-semibold">
              Suites &amp; Services
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75">
              <li>
                <a href="#suites" className="hover:text-[#C9A96E] transition-colors">
                  Deluxe &amp; Premium Rooms
                </a>
              </li>
              <li>
                <a href="#suites" className="hover:text-[#C9A96E] transition-colors">
                  Executive Suite
                </a>
              </li>
              <li>
                <a href="#suites" className="hover:text-[#C9A96E] transition-colors">
                  Presidential Suite
                </a>
              </li>
              <li>
                <a href="#suites" className="hover:text-[#C9A96E] transition-colors">
                  Royal Family Suite
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#C9A96E] transition-colors">
                  Thermal Spa &amp; Pool
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E] font-semibold">
              Private Dispatch
            </p>
            <p className="text-sm text-[#F7F4EE]/75">
              Receive seasonal culinary invitations, suite privileges, and private cultural salons.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#DFC594] bg-[#141210] border border-[#C9A96E]/30 px-4 py-3">
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you. You are enrolled in The Grand Royale Dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  aria-label="Newsletter email address"
                  className="flex-1 bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="pt-2 text-xs text-[#F7F4EE]/60 space-y-1">
              <p>{HOTEL_CONTACT.address}</p>
              <p className="tabular-nums">
                {HOTEL_CONTACT.phone} &nbsp;·&nbsp; {HOTEL_CONTACT.email}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F4EE]/55">
          <p>&copy; {new Date().getFullYear()} THE GRAND ROYALE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#C9A96E] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#C9A96E] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-[#141210] border border-[#C9A96E]/35 p-6 sm:p-8 text-[#F7F4EE] space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-[#C9A96E]/20">
              <h3 className="font-serif text-2xl">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="w-9 h-9 border border-[#C9A96E]/30 flex items-center justify-center hover:border-[#C9A96E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="text-sm text-[#F7F4EE]/80 space-y-3 leading-relaxed">
                <p>
                  THE GRAND ROYALE treats all guest reservations, dining requests, and private
                  celebration enquiries with strict confidentiality. Guest contact records are used
                  exclusively to fulfill your stay and concierge arrangements.
                </p>
                <p>
                  Interactive mapping services on this website are powered by Google Maps Platform
                  and are governed by the{' '}
                  <a
                    href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#C9A96E]"
                  >
                    Google Privacy Policy
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="text-sm text-[#F7F4EE]/80 space-y-3 leading-relaxed">
                <p>
                  Standard check-in commences at 15:00 and check-out concludes at 12:00. Flexible
                  reservations may be modified or cancelled without penalty up to 48 hours prior to
                  scheduled arrival.
                </p>
                <p>
                  By using the interactive map and route features, you agree to be bound by the{' '}
                  <a
                    href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#C9A96E]"
                  >
                    Google Maps/Google Earth Additional Terms of Service
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#C9A96E]"
                  >
                    Google Maps Platform Terms of Service
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
