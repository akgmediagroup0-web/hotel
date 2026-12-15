import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle2, X } from 'lucide-react';
import { DINING_DATA } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

export const DiningSection: React.FC = () => {
  const [activeVenueId, setActiveVenueId] = useState(DINING_DATA[0].id);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);

  const [venueName, setVenueName] = useState(DINING_DATA[0].name);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const activeVenue = DINING_DATA.find((v) => v.id === activeVenueId) ?? DINING_DATA[0];

  const openReservationModal = (presetVenue: string) => {
    setVenueName(presetVenue);
    setConfirmationRef(null);
    setFormError(null);
    setReserveModalOpen(true);
  };

  const handleReserveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!guestName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide your full name and a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/dining-reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          venueName,
          date,
          time,
          guests,
          guestName,
          email,
          phone,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not complete table reservation.');
      } else {
        setConfirmationRef(data.referenceCode);
      }
    } catch {
      setFormError('Connection error while contacting the dining concierge.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="dining"
      className="bg-[#F7F4EE] text-[#1C1814] py-24 lg:py-32 border-t border-[#1C1814]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Interactive Venue Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1C1814]/15">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#8A6D3B] font-semibold mb-3">
              Culinary Artistry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Restaurants &amp; Rooftop Dining
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Dining venues"
            className="flex flex-wrap gap-2"
          >
            {DINING_DATA.map((venue) => {
              const isSelected = venue.id === activeVenue.id;
              return (
                <button
                  key={venue.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveVenueId(venue.id)}
                  className={`px-4 py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C1814] text-[#F7F4EE]'
                      : 'bg-transparent border border-[#1C1814]/20 text-[#1C1814]/75 hover:border-[#1C1814]'
                  }`}
                >
                  {venue.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Venue Spotlight */}
        <motion.div
          key={activeVenue.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
        >
          {/* Photography */}
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#1C1814]">
            <LuxuryImage
              src={activeVenue.image}
              alt={`${activeVenue.name} dining atmosphere`}
              className="w-full h-full object-cover"
              containerClassName="w-full h-full min-h-[340px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/75 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F7F4EE]">
              <span className="tracking-[0.18em] uppercase text-[#DFC594]">{activeVenue.type}</span>
              <span>Dress Code: {activeVenue.dressCode}</span>
            </div>
          </div>

          {/* Culinary Narrative & Tasting Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8A6D3B] font-semibold">
                {activeVenue.cuisine}
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1C1814]">
                {activeVenue.name}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A4138]">
                {activeVenue.description}
              </p>

              {/* Opening Hours */}
              <div className="mt-6 flex items-center gap-3 py-3 border-y border-[#1C1814]/15 text-sm text-[#1C1814] tabular-nums">
                <Clock className="w-4 h-4 text-[#8A6D3B] shrink-0" />
                <span className="font-medium">Opening Hours:</span>
                <span className="text-[#4A4138]">{activeVenue.hours}</span>
              </div>

              {/* Signature Dishes */}
              <div className="mt-7">
                <p className="text-xs tracking-[0.18em] uppercase text-[#6A5E52] mb-4">
                  From the Seasonal Menu
                </p>
                <div className="space-y-4">
                  {activeVenue.signatureDishes.map((dish) => (
                    <div
                      key={dish.name}
                      className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#1C1814]/10"
                    >
                      <div>
                        <p className="font-serif text-lg font-medium text-[#1C1814]">{dish.name}</p>
                        <p className="text-xs text-[#6A5E52] mt-0.5">{dish.detail}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#1C1814] tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openReservationModal(activeVenue.name)}
                className="px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#1C1814] text-[#F7F4EE] hover:bg-[#C9A96E] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Reserve a Table
              </button>
              <span className="text-xs text-[#6A5E52]">
                Private dining rooms &amp; sommelier pairings available on request.
              </span>
            </div>
          </div>
        </motion.div>

        {/* All-Venue Opening Hours Summary Strip */}
        <div className="mt-16 pt-10 border-t border-[#1C1814]/15 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DINING_DATA.map((venue) => (
            <button
              key={venue.id}
              type="button"
              onClick={() => setActiveVenueId(venue.id)}
              className={`text-left p-5 border transition-colors cursor-pointer ${
                venue.id === activeVenue.id
                  ? 'border-[#1C1814] bg-[#EFEAE0]'
                  : 'border-[#1C1814]/15 hover:border-[#1C1814]/40'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D3B]">{venue.type}</p>
              <p className="mt-1 font-serif text-xl font-medium text-[#1C1814]">{venue.name}</p>
              <p className="mt-2 text-xs text-[#4A4138] tabular-nums">{venue.hours}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Table Reservation Modal */}
      {reserveModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dining-modal-title"
        >
          <div className="relative w-full max-w-lg bg-[#141210] border border-[#C9A96E]/35 text-[#F7F4EE] p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C9A96E]/20">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                  Culinary Concierge
                </p>
                <h3 id="dining-modal-title" className="font-serif text-2xl sm:text-3xl mt-0.5">
                  Reserve a Table
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReserveModalOpen(false)}
                aria-label="Close table reservation"
                className="w-10 h-10 flex items-center justify-center border border-[#C9A96E]/30 hover:border-[#C9A96E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmationRef ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#C9A96E] mx-auto" />
                <h4 className="font-serif text-2xl text-[#F7F4EE]">Table Confirmed</h4>
                <p className="text-sm text-[#F7F4EE]/80">
                  We look forward to welcoming {guests} guests to{' '}
                  <span className="text-[#DFC594]">{venueName}</span> on {date} at {time}.
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E] tabular-nums">
                  Reference: {confirmationRef}
                </p>
                <button
                  type="button"
                  onClick={() => setReserveModalOpen(false)}
                  className="mt-4 px-7 py-3 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleReserveSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                    Dining Venue
                  </label>
                  <select
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                    className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                  >
                    {DINING_DATA.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} — {v.type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Time
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                    >
                      {['08:30', '12:30', '18:00', '19:00', '19:30', '20:30', '21:15'].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={14}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value) || 2)}
                      className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                      Guest Name *
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full Name"
                      required
                      className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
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
                      placeholder="guest@domain.com"
                      required
                      className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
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
                    className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#C9A96E] mb-1.5">
                    Dietary &amp; Seating Preferences
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Terrace table, sommelier pairing, allergies..."
                    className="w-full bg-[#0B0A09] border border-[#C9A96E]/30 px-3.5 py-2.5 text-sm text-[#F7F4EE] focus:outline-none focus:border-[#C9A96E]"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/30 px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 text-xs tracking-[0.16em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? 'Confirming Table...' : 'Confirm Table Reservation'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
