import { ROOMS_DATA, SPECIAL_PACKAGES } from '../data/hotelData';
import type { BookingConfirmation, BookingRequestPayload } from '../types/hotel';

export interface AvailabilityResponse {
  available: boolean;
  availableRooms: number;
  requestedRooms: number;
  roomId: string;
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

const STORAGE_KEYS = {
  bookings: 'grand_royale_bookings_v1',
  dining: 'grand_royale_dining_v1',
  events: 'grand_royale_events_v1',
  newsletter: 'grand_royale_newsletter_v1',
};

function readLocalList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeLocalList<T>(key: string, list: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore storage quota issues
  }
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function datesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

async function tryJsonFetch<T>(url: string, init?: RequestInit): Promise<{ ok: true; data: T } | { ok: false; status: number; error?: string } | null> {
  try {
    const res = await fetch(url, init);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Static hosts (e.g. Netlify SPA redirect) return HTML instead of JSON for /api/*
      return null;
    }
    const data = (await res.json()) as T & { error?: string };
    if (!res.ok) {
      return { ok: false, status: res.status, error: data.error };
    }
    return { ok: true, data };
  } catch {
    return null;
  }
}

export async function checkRoomAvailability(params: {
  roomId: string;
  checkIn: string;
  checkOut: string;
  roomsCount: number;
  packageId?: string;
}): Promise<AvailabilityResponse> {
  const remote = await tryJsonFetch<AvailabilityResponse>('/api/bookings/check-availability', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'Unable to verify room availability.');
    return remote.data;
  }

  // Static / Netlify client-side fallback
  const room = ROOMS_DATA.find((r) => r.id === params.roomId);
  if (!room) throw new Error('Selected suite category was not found.');

  const nights = calculateNights(params.checkIn, params.checkOut);
  if (nights <= 0) throw new Error('Check-out date must be after check-in date.');

  const requestedRooms = Math.max(1, Math.min(5, Number(params.roomsCount) || 1));
  const bookings = readLocalList<BookingConfirmation>(STORAGE_KEYS.bookings);
  const bookedCount = bookings.reduce((sum, b) => {
    if (b.roomId === params.roomId && datesOverlap(b.checkIn, b.checkOut, params.checkIn, params.checkOut)) {
      return sum + b.roomsCount;
    }
    return sum;
  }, 0);

  const availableRooms = Math.max(0, room.totalInventory - bookedCount);
  const pkg = params.packageId ? SPECIAL_PACKAGES.find((p) => p.id === params.packageId) : undefined;
  const packageEligible = Boolean(pkg && nights >= pkg.minNights);
  const subtotal = room.pricePerNight * nights * requestedRooms;
  const discountAmount = packageEligible && pkg ? Math.round((subtotal * pkg.discountPercent) / 100) : 0;
  const taxesAndLevies = Math.round((subtotal - discountAmount) * 0.14);
  const totalCost = subtotal - discountAmount + taxesAndLevies;

  return {
    available: availableRooms >= requestedRooms,
    availableRooms,
    requestedRooms,
    roomId: room.id,
    roomName: room.name,
    nights,
    nightlyRate: room.pricePerNight,
    subtotal,
    packageApplied: packageEligible && pkg ? pkg.name : null,
    packageRequirementNote:
      pkg && !packageEligible ? `${pkg.name} requires a minimum stay of ${pkg.minNights} nights.` : null,
    discountAmount,
    taxesAndLevies,
    totalCost,
  };
}

export async function createBooking(payload: BookingRequestPayload): Promise<BookingConfirmation> {
  const remote = await tryJsonFetch<BookingConfirmation>('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'Reservation could not be finalized.');
    const existing = readLocalList<BookingConfirmation>(STORAGE_KEYS.bookings);
    writeLocalList(STORAGE_KEYS.bookings, [remote.data, ...existing.filter((b) => b.confirmationCode !== remote.data.confirmationCode)]);
    return remote.data;
  }

  // Static / Netlify client-side fallback
  const availability = await checkRoomAvailability({
    roomId: payload.roomId,
    checkIn: payload.checkIn,
    checkOut: payload.checkOut,
    roomsCount: payload.roomsCount,
    packageId: payload.packageId,
  });

  if (!availability.available) {
    throw new Error(`Only ${availability.availableRooms} ${availability.roomName}(s) remain available for your selected dates.`);
  }

  const confirmationCode = `GR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const confirmation: BookingConfirmation = {
    confirmationCode,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    checkIn: payload.checkIn,
    checkOut: payload.checkOut,
    nights: availability.nights,
    adults: payload.adults,
    children: payload.children,
    roomsCount: availability.requestedRooms,
    roomId: payload.roomId,
    roomName: availability.roomName,
    packageName: availability.packageApplied || undefined,
    guestName: payload.guestName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    nightlyRate: availability.nightlyRate,
    subtotal: availability.subtotal,
    discountAmount: availability.discountAmount,
    taxesAndLevies: availability.taxesAndLevies,
    totalCost: availability.totalCost,
    paymentLast4: payload.paymentLast4 || '4242',
    paymentBrand: payload.paymentBrand || 'Card',
  };

  const bookings = readLocalList<BookingConfirmation>(STORAGE_KEYS.bookings);
  writeLocalList(STORAGE_KEYS.bookings, [confirmation, ...bookings]);
  return confirmation;
}

export async function lookupBooking(code: string): Promise<BookingConfirmation> {
  const normalized = code.trim().toUpperCase();
  const remote = await tryJsonFetch<BookingConfirmation>(`/api/bookings/${encodeURIComponent(normalized)}`);
  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'No reservation found matching that confirmation code.');
    return remote.data;
  }

  const bookings = readLocalList<BookingConfirmation>(STORAGE_KEYS.bookings);
  const match = bookings.find((b) => b.confirmationCode.toUpperCase() === normalized);
  if (!match) {
    throw new Error('No reservation found matching that confirmation code.');
  }
  return match;
}

export async function createDiningReservation(payload: {
  venueName: string;
  date: string;
  time: string;
  guests: number;
  guestName: string;
  email: string;
  phone: string;
  notes: string;
}): Promise<{ referenceCode: string }> {
  const remote = await tryJsonFetch<{ referenceCode: string }>('/api/dining-reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'Could not complete table reservation.');
    return remote.data;
  }

  const referenceCode = `DIN-${Math.floor(10000 + Math.random() * 90000)}`;
  const existing = readLocalList<Record<string, unknown>>(STORAGE_KEYS.dining);
  writeLocalList(STORAGE_KEYS.dining, [{ ...payload, referenceCode, createdAt: new Date().toISOString() }, ...existing]);
  return { referenceCode };
}

export async function createEventEnquiry(payload: {
  eventType: string;
  preferredDate: string;
  guestCount: number;
  venueSpace: string;
  fullName: string;
  email: string;
  phone: string;
  visionNotes: string;
}): Promise<{ enquiryCode: string }> {
  const remote = await tryJsonFetch<{ enquiryCode: string }>('/api/event-enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'Could not submit event enquiry.');
    return remote.data;
  }

  const enquiryCode = `EVT-${Math.floor(10000 + Math.random() * 90000)}`;
  const existing = readLocalList<Record<string, unknown>>(STORAGE_KEYS.events);
  writeLocalList(STORAGE_KEYS.events, [{ ...payload, enquiryCode, createdAt: new Date().toISOString() }, ...existing]);
  return { enquiryCode };
}

export async function subscribeNewsletter(email: string): Promise<{ subscribed: boolean; email: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const remote = await tryJsonFetch<{ subscribed: boolean; email: string }>('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: cleanEmail }),
  });

  if (remote) {
    if (!remote.ok) throw new Error(remote.error || 'Subscription failed.');
    return remote.data;
  }

  const existing = readLocalList<{ email: string; subscribedAt: string }>(STORAGE_KEYS.newsletter);
  if (!existing.some((item) => item.email === cleanEmail)) {
    writeLocalList(STORAGE_KEYS.newsletter, [
      ...existing,
      { email: cleanEmail, subscribedAt: new Date().toISOString() },
    ]);
  }
  return { subscribed: true, email: cleanEmail };
}
