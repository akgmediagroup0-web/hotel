import React, { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, CreditCard, Lock, Search, ShieldCheck } from 'lucide-react';
import { ROOMS_DATA, SPECIAL_PACKAGES } from '../data/hotelData';
import type { BookingConfirmation } from '../types/hotel';

interface BookingSectionProps {
  selectedRoomId: string;
  selectedPackageId: string;
  onSelectRoomId: (roomId: string) => void;
  onSelectPackageId: (packageId: string) => void;
}

interface AvailabilityResult {
  available: boolean;
  availableRooms: number;
  requestedRooms: number;
  roomName: string;
  nights: number;
  nightlyRate: number;
  subtotal: number;
  packageApplied: string | null;
  packageRequirementNote: string | null;
  discountAmount: number;
  taxesAndLevies: number;
  totalCost: number;
}

function getDefaultDates() {
  const inDate = new Date();
  inDate.setDate(inDate.getDate() + 3);
  const outDate = new Date();
  outDate.setDate(outDate.getDate() + 6);
  return {
    checkIn: inDate.toISOString().split('T')[0],
    checkOut: outDate.toISOString().split('T')[0],
  };
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedRoomId,
  selectedPackageId,
  onSelectRoomId,
  onSelectPackageId,
}) => {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [mode, setMode] = useState<'reserve' | 'lookup'>('reserve');
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);

  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment-gateway-ready checkout fields
  const [paymentMethod, setPaymentMethod] = useState<'Visa' | 'Mastercard' | 'Amex' | 'Apple Pay'>(
    'Visa'
  );
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  // Lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<BookingConfirmation | null>(null);

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) ?? ROOMS_DATA[0];
  const selectedPkg = SPECIAL_PACKAGES.find((p) => p.id === selectedPackageId) ?? null;

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const localPricing = useMemo(() => {
    const validNights = Math.max(1, nights);
    const subtotal = selectedRoom.pricePerNight * validNights * roomsCount;
    const pkgEligible = Boolean(selectedPkg && validNights >= selectedPkg.minNights);
    const discountAmount =
      pkgEligible && selectedPkg ? Math.round((subtotal * selectedPkg.discountPercent) / 100) : 0;
    const taxesAndLevies = Math.round((subtotal - discountAmount) * 0.14);
    const totalCost = subtotal - discountAmount + taxesAndLevies;
    return {
      nights: validNights,
      subtotal,
      pkgEligible,
      discountAmount,
      taxesAndLevies,
      totalCost,
    };
  }, [selectedRoom, nights, roomsCount, selectedPkg]);

  useEffect(() => {
    setAvailability(null);
  }, [selectedRoomId, checkIn, checkOut, roomsCount, selectedPackageId]);

  const handleCheckAvailability = async () => {
    setBookingError(null);
    if (nights <= 0) {
      setBookingError('Check-out date must be after the check-in date.');
      return;
    }

    setCheckingAvailability(true);
    try {
      const res = await fetch('/api/bookings/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: selectedRoomId,
          checkIn,
          checkOut,
          roomsCount,
          packageId: selectedPackageId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookingError(data.error || 'Could not verify room availability.');
      } else {
        setAvailability(data);
      }
    } catch {
      setBookingError('Unable to reach the reservations desk. Please retry.');
    } finally {
      setCheckingAvailability(false);
    }
  };

  const formatCardNumberInput = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiryInput = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    if (nights <= 0) {
      setBookingError('Please select valid check-in and check-out dates.');
      return;
    }
    if (!guestName.trim() || guestName.trim().length < 2) {
      setBookingError('Please enter the primary guest full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setBookingError('Please provide a valid email address for your confirmation.');
      return;
    }
    if (phone.trim().length < 7) {
      setBookingError('Please provide a valid telephone number.');
      return;
    }
    if (paymentMethod !== 'Apple Pay') {
      const digits = cardNumber.replace(/\D/g, '');
      if (!cardholderName.trim() || digits.length < 13 || cardExpiry.length < 5 || cardCvc.length < 3) {
        setBookingError(
          'Please complete payment authorization details (cardholder, card number, expiry, and CVC) to secure your reservation.'
        );
        return;
      }
    }

    setSubmittingBooking(true);
    try {
      const last4 =
        paymentMethod === 'Apple Pay'
          ? 'APAY'
          : cardNumber.replace(/\D/g, '').slice(-4) || '4242';

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn,
          checkOut,
          adults,
          children,
          roomsCount,
          roomId: selectedRoomId,
          packageId: selectedPackageId || undefined,
          guestName,
          email,
          phone,
          specialRequests,
          paymentBrand: paymentMethod,
          paymentLast4: last4,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookingError(data.error || 'Reservation could not be finalized.');
      } else {
        setConfirmation(data);
        setCardNumber('');
        setCardCvc('');
      }
    } catch {
      setBookingError('Connection error while finalizing reservation.');
    } finally {
      setSubmittingBooking(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    if (!lookupCode.trim()) {
      setLookupError('Enter your confirmation reference (e.g. GR-2026-1042).');
      return;
    }
    setLookupLoading(true);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(lookupCode.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || 'Reservation not found.');
      } else {
        setLookupResult(data);
      }
    } catch {
      setLookupError('Unable to retrieve reservation at this moment.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <section
      id="booking"
      className="bg-[#F7F4EE] text-[#1C1814] py-24 lg:py-32 border-t border-[#1C1814]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Mode Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1C1814]/15">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#8A6D3B] font-semibold mb-3">
              Direct Reservations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Reserve Your Sanctuary
            </h2>
          </div>

          <div className="inline-flex border border-[#1C1814]/20 bg-[#EFEAE0] p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setMode('reserve')}
              className={`px-5 py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'reserve'
                  ? 'bg-[#1C1814] text-[#F7F4EE]'
                  : 'text-[#1C1814]/75 hover:text-[#1C1814]'
              }`}
            >
              New Reservation
            </button>
            <button
              type="button"
              onClick={() => setMode('lookup')}
              className={`px-5 py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'lookup'
                  ? 'bg-[#1C1814] text-[#F7F4EE]'
                  : 'text-[#1C1814]/75 hover:text-[#1C1814]'
              }`}
            >
              Manage Booking
            </button>
          </div>
        </div>

        {mode === 'lookup' ? (
          <div className="mt-12 max-w-2xl mx-auto bg-white border border-[#1C1814]/15 p-6 sm:p-10">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1814]">
              Retrieve Your Confirmation
            </h3>
            <p className="mt-2 text-sm text-[#4A4138]">
              Enter the confirmation code provided when you reserved your suite at THE GRAND ROYALE.
            </p>
            <form onSubmit={handleLookup} className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="e.g. GR-2026-4812"
                className="flex-1 border border-[#1C1814]/25 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#1C1814] uppercase focus:outline-none focus:border-[#1C1814]"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs tracking-[0.14em] uppercase font-semibold bg-[#1C1814] text-[#F7F4EE] hover:bg-[#C9A96E] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>{lookupLoading ? 'Searching...' : 'Find Booking'}</span>
              </button>
            </form>
            {lookupError && (
              <p className="mt-4 text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5">
                {lookupError}
              </p>
            )}
            {lookupResult && (
              <div className="mt-8 pt-6 border-t border-[#1C1814]/15 space-y-3 text-sm tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#8A6D3B] font-semibold">
                    {lookupResult.confirmationCode}
                  </span>
                  <span className="text-xs font-semibold text-emerald-800">
                    {lookupResult.status}
                  </span>
                </div>
                <p className="font-serif text-2xl text-[#1C1814]">{lookupResult.roomName}</p>
                <p className="text-[#4A4138]">
                  Guest: {lookupResult.guestName} · {lookupResult.roomsCount} Room(s) ·{' '}
                  {lookupResult.adults} Adults
                  {lookupResult.children > 0 ? `, ${lookupResult.children} Children` : ''}
                </p>
                <p className="text-[#4A4138]">
                  Stay: {lookupResult.checkIn} to {lookupResult.checkOut} ({lookupResult.nights}{' '}
                  nights)
                </p>
                <p className="font-semibold text-[#1C1814] pt-2">
                  Total Reserved: ${lookupResult.totalCost.toLocaleString()}
                </p>
              </div>
            )}
          </div>
        ) : confirmation ? (
          /* Confirmed Reservation Voucher */
          <div className="mt-12 max-w-3xl mx-auto bg-[#141210] text-[#F7F4EE] border border-[#C9A96E]/40 p-8 sm:p-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C9A96E]/25">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#C9A96E] shrink-0" />
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                    Reservation Confirmed
                  </p>
                  <h3 className="font-serif text-3xl mt-0.5">We Await Your Arrival</h3>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F4EE]/60">
                  Confirmation Code
                </p>
                <p className="font-serif text-2xl text-[#DFC594] tabular-nums">
                  {confirmation.confirmationCode}
                </p>
              </div>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-6 text-sm tabular-nums">
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">Stay Details</p>
                <p className="font-serif text-xl">{confirmation.roomName}</p>
                {confirmation.packageName && (
                  <p className="text-xs text-[#DFC594]">Package: {confirmation.packageName}</p>
                )}
                <p className="text-[#F7F4EE]/80">
                  Check-in: {confirmation.checkIn} (from 15:00)
                </p>
                <p className="text-[#F7F4EE]/80">
                  Check-out: {confirmation.checkOut} (until 12:00)
                </p>
                <p className="text-[#F7F4EE]/80">
                  {confirmation.nights} Nights · {confirmation.roomsCount} Suite(s) ·{' '}
                  {confirmation.adults} Adults
                  {confirmation.children > 0 ? `, ${confirmation.children} Children` : ''}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">
                  Guest &amp; Settlement
                </p>
                <p className="font-medium">{confirmation.guestName}</p>
                <p className="text-[#F7F4EE]/80">{confirmation.email}</p>
                <p className="text-[#F7F4EE]/80">{confirmation.phone}</p>
                <p className="text-[#F7F4EE]/80">
                  Guaranteed via {confirmation.paymentBrand}{' '}
                  {confirmation.paymentLast4 !== 'APAY'
                    ? `ending in ${confirmation.paymentLast4}`
                    : 'Concierge Express'}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-sm tabular-nums">
              <div className="flex justify-between text-[#F7F4EE]/75">
                <span>Accommodation Subtotal</span>
                <span>${confirmation.subtotal.toLocaleString()}</span>
              </div>
              {confirmation.discountAmount > 0 && (
                <div className="flex justify-between text-[#DFC594]">
                  <span>Package Privilege Savings</span>
                  <span>-${confirmation.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#F7F4EE]/75">
                <span>Taxes &amp; Estate Levies (14%)</span>
                <span>${confirmation.taxesAndLevies.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#C9A96E]/25 font-serif text-2xl text-[#F7F4EE]">
                <span>Total Confirmed Tariff</span>
                <span className="text-[#DFC594]">${confirmation.totalCost.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-6 py-3 text-xs tracking-[0.14em] uppercase font-medium border border-[#C9A96E]/40 text-[#F7F4EE] hover:border-[#C9A96E] cursor-pointer"
              >
                Print Confirmation
              </button>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="px-7 py-3 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] cursor-pointer"
              >
                Make Another Reservation
              </button>
            </div>
          </div>
        ) : (
          /* Reservation Form + Live Summary */
          <form onSubmit={handleBookingSubmit} className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-8 bg-white border border-[#1C1814]/15 p-6 sm:p-10">
              {/* Step 1: Dates, Occupancy & Suite */}
              <div>
                <h3 className="font-serif text-2xl text-[#1C1814] pb-3 border-b border-[#1C1814]/10">
                  01. Stay Dates &amp; Suite Selection
                </h3>

                <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Number of Rooms
                    </label>
                    <select
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Number(e.target.value))}
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Room / Suite' : 'Rooms / Suites'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Adults
                    </label>
                    <select
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Adult' : 'Adults'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Children
                    </label>
                    <select
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Child' : 'Children'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Room Selection *
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => onSelectRoomId(e.target.value)}
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                    >
                      {ROOMS_DATA.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} (${room.pricePerNight.toLocaleString()}/night · {room.sizeSqm} m²)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex-1">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Special Package Privilege (Optional)
                    </label>
                    <select
                      value={selectedPackageId}
                      onChange={(e) => onSelectPackageId(e.target.value)}
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                    >
                      <option value="">Best Available Flexible Rate (No Package)</option>
                      {SPECIAL_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({pkg.discountPercent}% off · min {pkg.minNights} nights)
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckAvailability}
                    disabled={checkingAvailability}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-semibold border border-[#1C1814] text-[#1C1814] hover:bg-[#1C1814] hover:text-[#F7F4EE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>
                      {checkingAvailability ? 'Checking...' : 'Check Room Availability'}
                    </span>
                  </button>
                </div>

                {availability && (
                  <div
                    className={`mt-4 p-4 border text-xs sm:text-sm ${
                      availability.available
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    {availability.available ? (
                      <p>
                        <strong>Available:</strong> {availability.availableRooms} {availability.roomName}(s)
                        open for {availability.nights} nights ({checkIn} to {checkOut}).
                        {availability.packageRequirementNote && (
                          <span className="block mt-1 text-amber-800">
                            Note: {availability.packageRequirementNote}
                          </span>
                        )}
                      </p>
                    ) : (
                      <p>
                        <strong>Limited Availability:</strong> Only {availability.availableRooms}{' '}
                        {availability.roomName}(s) remain for these dates. Please adjust room count
                        or dates.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Step 2: Guest Information */}
              <div>
                <h3 className="font-serif text-2xl text-[#1C1814] pb-3 border-b border-[#1C1814]/10">
                  02. Guest Information
                </h3>
                <div className="mt-5 grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Guest Full Name *
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Victoria Kensington"
                      required
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      required
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (310) 555-0192"
                      required
                      className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                    Airport Pickup, Bedding &amp; Dietary Notes
                  </label>
                  <input
                    type="text"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Private chauffeur arrival time, feather-free pillows, celebration..."
                    className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                  />
                </div>
              </div>

              {/* Step 3: Payment Gateway Ready Guarantee */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1C1814]/10">
                  <h3 className="font-serif text-2xl text-[#1C1814]">
                    03. Payment Guarantee
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#6A5E52]">
                    <Lock className="w-3.5 h-3.5 text-[#8A6D3B]" />
                    <span>256-Bit Encrypted · Payment Gateway Ready</span>
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {(['Visa', 'Mastercard', 'Amex', 'Apple Pay'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#1C1814] text-[#F7F4EE] border-[#1C1814]'
                          : 'bg-white text-[#1C1814] border-[#1C1814]/20 hover:border-[#1C1814]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'Apple Pay' ? (
                  <p className="mt-4 text-sm text-[#4A4138] bg-[#F7F4EE] border border-[#1C1814]/15 p-4">
                    Your suite will be held under an Apple Pay tokenized authorization. Settlement
                    is finalized at check-in.
                  </p>
                ) : (
                  <div className="mt-4 grid sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-5">
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        value={cardholderName}
                        onChange={(e) => setCardholderName(e.target.value)}
                        placeholder="Name on card"
                        className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814]"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                        Card Number *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumberInput(e.target.value))}
                          placeholder="4242 4242 4242 4242"
                          className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 pl-3.5 pr-9 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                        />
                        <CreditCard className="w-4 h-4 text-[#8A6D3B] absolute right-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                        Expiry *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiryInput(e.target.value))}
                        placeholder="MM/YY"
                        className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-3 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#6A5E52] mb-1.5">
                        CVC *
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="•••"
                        className="w-full border border-[#1C1814]/25 bg-[#F7F4EE]/40 px-2.5 py-2.5 text-sm text-[#1C1814] focus:outline-none focus:border-[#1C1814] tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>

              {bookingError && (
                <p className="text-xs sm:text-sm text-rose-800 bg-rose-50 border border-rose-200 px-4 py-3">
                  {bookingError}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingBooking}
                className="w-full py-4 text-xs tracking-[0.18em] uppercase font-semibold bg-[#1C1814] text-[#F7F4EE] hover:bg-[#C9A96E] hover:text-[#0B0A09] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submittingBooking
                  ? 'Finalizing Suite Reservation...'
                  : `Confirm Reservation · $${localPricing.totalCost.toLocaleString()}`}
              </button>
            </div>

            {/* Right Sticky Rate Summary Card */}
            <aside className="lg:col-span-4 bg-[#141210] text-[#F7F4EE] border border-[#C9A96E]/30 p-6 sm:p-8 lg:sticky lg:top-28">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                Reservation Summary
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl">{selectedRoom.name}</h3>
              <p className="mt-1 text-xs text-[#F7F4EE]/70 tabular-nums">
                {selectedRoom.sizeSqm} m² · {selectedRoom.bedType} · {selectedRoom.viewType}
              </p>

              <dl className="mt-6 pt-5 border-t border-white/10 space-y-3 text-sm tabular-nums">
                <div className="flex justify-between">
                  <dt className="text-[#F7F4EE]/70">Stay Duration</dt>
                  <dd>{nights > 0 ? `${nights} Nights` : 'Select dates'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#F7F4EE]/70">Accommodation</dt>
                  <dd>
                    {roomsCount} Suite(s) · {adults} Adults
                    {children > 0 ? `, ${children} Chd` : ''}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#F7F4EE]/70">
                    ${selectedRoom.pricePerNight.toLocaleString()} × {localPricing.nights}n ×{' '}
                    {roomsCount}
                  </dt>
                  <dd>${localPricing.subtotal.toLocaleString()}</dd>
                </div>

                {selectedPkg && (
                  <div className="flex justify-between text-[#DFC594]">
                    <dt>{selectedPkg.name}</dt>
                    <dd>
                      {localPricing.pkgEligible
                        ? `-$${localPricing.discountAmount.toLocaleString()}`
                        : `Min ${selectedPkg.minNights}n`}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between">
                  <dt className="text-[#F7F4EE]/70">Taxes &amp; Estate Levies (14%)</dt>
                  <dd>${localPricing.taxesAndLevies.toLocaleString()}</dd>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-[#C9A96E]/30 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">
                  Estimated Total
                </span>
                <span className="font-serif text-3xl text-[#DFC594] tabular-nums">
                  ${localPricing.totalCost.toLocaleString()}
                </span>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-xs text-[#F7F4EE]/70">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A96E] shrink-0" />
                  <span>Complimentary cancellation up to 48 hours prior to arrival.</span>
                </p>
                <p>No deposit charged until concierge verification &amp; arrival.</p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
};
