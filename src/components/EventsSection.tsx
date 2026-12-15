import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

const EVENT_TYPES = [
  'Luxury Wedding Reception',
  'Birthday Celebration',
  'Corporate Summit & Meeting',
  'Private Cocktail Party',
  'Grand Banquet Gala',
];

const VENUE_SPACES = [
  { name: 'The Grand Ballroom', capacity: 'Up to 320 Seated · 480 Reception' },
  { name: 'Marble Courtyard & Reflecting Basin', capacity: 'Up to 220 Twilight Gala' },
  { name: 'Walnut Executive Boardroom', capacity: 'Up to 28 Seated' },
  { name: 'Ciel Rooftop Private Terrace', capacity: 'Up to 120 Sunset Cocktail' },
];

export const EventsSection: React.FC = () => {
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [preferredDate, setPreferredDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  });
  const [guestCount, setGuestCount] = useState(120);
  const [venueSpace, setVenueSpace] = useState(VENUE_SPACES[0].name);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visionNotes, setVisionNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enquiryCode, setEnquiryCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your full name and a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/event-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          preferredDate,
          guestCount,
          venueSpace,
          fullName,
          email,
          phone,
          visionNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit your event enquiry.');
      } else {
        setEnquiryCode(data.enquiryCode);
      }
    } catch {
      setError('Connection error while contacting our celebrations atelier.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="events"
      className="bg-[#141210] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Showcase: Weddings, Galas, Corporate & Private Parties */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
                Celebrations &amp; Gatherings
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12]">
                Events, Weddings &amp; Grand Banquets
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F7F4EE]/75">
                Whether orchestrating a black-tie wedding reception beneath crystal chandeliers, an
                intimate milestone birthday dinner, or a confidential executive summit, our Private
                Events Atelier designs every floral, acoustic, and culinary nuance.
              </p>

              <div className="mt-8 aspect-[16/10] overflow-hidden bg-[#0B0A09] border border-[#C9A96E]/20">
                <LuxuryImage
                  src={HOTEL_IMAGES.heroExterior}
                  alt="THE GRAND ROYALE wedding courtyard and banquet estate"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              {VENUE_SPACES.map((space) => (
                <div key={space.name} className="pb-3 border-b border-white/10 sm:border-b-0">
                  <p className="font-serif text-lg text-[#DFC594]">{space.name}</p>
                  <p className="text-xs text-[#F7F4EE]/65 mt-0.5 tabular-nums">{space.capacity}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Event Enquiry Form */}
          <div className="lg:col-span-6 bg-[#0B0A09] border border-[#C9A96E]/25 p-6 sm:p-10 flex flex-col justify-center">
            {enquiryCode ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#C9A96E] mx-auto" />
                <h3 className="font-serif text-3xl text-[#F7F4EE]">Enquiry Received</h3>
                <p className="text-sm text-[#F7F4EE]/80 max-w-md mx-auto leading-relaxed">
                  Our Senior Director of Celebrations will contact you within 4 business hours with
                  availability for <span className="text-[#DFC594]">{venueSpace}</span> on{' '}
                  {preferredDate}.
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E] tabular-nums">
                  Enquiry Reference: {enquiryCode}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryCode(null);
                    setVisionNotes('');
                  }}
                  className="mt-4 px-7 py-3 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-4 border-b border-white/10">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                    Private Events Atelier
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                    Request an Event Proposal
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Occasion Type
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Preferred Venue Space
                    </label>
                    <select
                      value={venueSpace}
                      onChange={(e) => setVenueSpace(e.target.value)}
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    >
                      {VENUE_SPACES.map((space) => (
                        <option key={space.name} value={space.name}>
                          {space.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      required
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Estimated Guests
                    </label>
                    <input
                      type="number"
                      min={8}
                      max={500}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value) || 50)}
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      required
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      required
                      className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (310) 000-0000"
                    className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                    Celebration Vision &amp; Catering Notes
                  </label>
                  <textarea
                    rows={3}
                    value={visionNotes}
                    onChange={(e) => setVisionNotes(e.target.value)}
                    placeholder="Floral mood, room block needs, audio-visual setup, private tastings..."
                    className="w-full bg-[#141210] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                  />
                </div>

                {error && (
                  <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/30 px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? 'Sending Enquiry...' : 'Submit Event Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
