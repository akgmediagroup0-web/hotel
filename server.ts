import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';

interface StoredBooking {
  confirmationCode: string;
  status: 'CONFIRMED';
  createdAt: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  roomsCount: number;
  roomId: string;
  roomName: string;
  packageId?: string;
  packageName?: string;
  guestName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  nightlyRate: number;
  subtotal: number;
  discountAmount: number;
  taxesAndLevies: number;
  totalCost: number;
  paymentLast4: string;
  paymentBrand: string;
}

interface HotelStore {
  bookings: StoredBooking[];
  diningReservations: Array<Record<string, unknown>>;
  eventEnquiries: Array<Record<string, unknown>>;
  newsletterSubscribers: Array<{ email: string; subscribedAt: string }>;
}

const ROOM_CATALOG: Record<
  string,
  { name: string; pricePerNight: number; totalInventory: number; maxGuests: number }
> = {
  'deluxe-room': { name: 'Deluxe Room', pricePerNight: 480, totalInventory: 18, maxGuests: 2 },
  'premium-room': { name: 'Premium Room', pricePerNight: 640, totalInventory: 12, maxGuests: 3 },
  'executive-suite': { name: 'Executive Suite', pricePerNight: 980, totalInventory: 8, maxGuests: 3 },
  'presidential-suite': { name: 'Presidential Suite', pricePerNight: 2400, totalInventory: 2, maxGuests: 4 },
  'royal-family-suite': { name: 'Royal Family Suite', pricePerNight: 3100, totalInventory: 2, maxGuests: 6 },
};

const PACKAGE_CATALOG: Record<string, { name: string; discountPercent: number; minNights: number }> = {
  'romantic-couple': { name: 'Romantic Couple Package', discountPercent: 15, minNights: 2 },
  'family-vacation': { name: 'Family Vacation Package', discountPercent: 12, minNights: 3 },
  'weekend-escape': { name: 'Weekend Luxury Escape', discountPercent: 10, minNights: 2 },
  'honeymoon-special': { name: 'Honeymoon Special', discountPercent: 20, minNights: 4 },
  'business-stay': { name: 'Business Stay Package', discountPercent: 14, minNights: 1 },
};

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'hotel_store.json');

async function readStore(): Promise<HotelStore> {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    return JSON.parse(raw) as HotelStore;
  } catch {
    return {
      bookings: [],
      diningReservations: [],
      eventEnquiries: [],
      newsletterSubscribers: [],
    };
  }
}

async function writeStore(store: HotelStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function datesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

function countBookedRooms(bookings: StoredBooking[], roomId: string, checkIn: string, checkOut: string): number {
  return bookings.reduce((sum, booking) => {
    if (booking.roomId === roomId && datesOverlap(booking.checkIn, booking.checkOut, checkIn, checkOut)) {
      return sum + booking.roomsCount;
    }
    return sum;
  }, 0);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'the-grand-royale' });
  });

  app.post('/api/bookings/check-availability', async (req, res) => {
    try {
      const { roomId, checkIn, checkOut, roomsCount = 1, packageId } = req.body ?? {};
      const room = ROOM_CATALOG[String(roomId)];
      if (!room) {
        return res.status(400).json({ error: 'Selected suite category was not found.' });
      }
      const nights = calculateNights(String(checkIn), String(checkOut));
      if (nights <= 0) {
        return res.status(400).json({ error: 'Check-out date must be after check-in date.' });
      }
      const requestedRooms = Math.max(1, Math.min(5, Number(roomsCount) || 1));
      const store = await readStore();
      const bookedCount = countBookedRooms(store.bookings, String(roomId), String(checkIn), String(checkOut));
      const availableRooms = Math.max(0, room.totalInventory - bookedCount);
      const isAvailable = availableRooms >= requestedRooms;

      const pkg = packageId ? PACKAGE_CATALOG[String(packageId)] : undefined;
      const packageEligible = Boolean(pkg && nights >= pkg.minNights);
      const subtotal = room.pricePerNight * nights * requestedRooms;
      const discountAmount = packageEligible && pkg ? Math.round((subtotal * pkg.discountPercent) / 100) : 0;
      const discountedSubtotal = subtotal - discountAmount;
      const taxesAndLevies = Math.round(discountedSubtotal * 0.14);
      const totalCost = discountedSubtotal + taxesAndLevies;

      return res.json({
        available: isAvailable,
        availableRooms,
        requestedRooms,
        roomId: String(roomId),
        roomName: room.name,
        nights,
        nightlyRate: room.pricePerNight,
        subtotal,
        packageApplied: packageEligible && pkg ? pkg.name : null,
        packageRequirementNote:
          pkg && !packageEligible
            ? `${pkg.name} requires a minimum stay of ${pkg.minNights} nights.`
            : null,
        discountAmount,
        taxesAndLevies,
        totalCost,
      });
    } catch {
      return res.status(500).json({ error: 'Unable to verify suite availability right now.' });
    }
  });

  app.post('/api/bookings', async (req, res) => {
    try {
      const {
        checkIn,
        checkOut,
        adults = 2,
        children = 0,
        roomsCount = 1,
        roomId,
        packageId,
        guestName,
        email,
        phone,
        specialRequests,
        paymentBrand = 'Visa',
        paymentLast4 = '4242',
      } = req.body ?? {};

      const room = ROOM_CATALOG[String(roomId)];
      if (!room) {
        return res.status(400).json({ error: 'Please select a valid room or suite.' });
      }
      const nights = calculateNights(String(checkIn), String(checkOut));
      if (nights <= 0) {
        return res.status(400).json({ error: 'Check-out date must follow check-in date.' });
      }
      if (!guestName || String(guestName).trim().length < 2) {
        return res.status(400).json({ error: 'Please enter the primary guest full name.' });
      }
      const emailStr = String(email || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }
      const phoneStr = String(phone || '').trim();
      if (phoneStr.length < 7) {
        return res.status(400).json({ error: 'Please provide a valid contact phone number.' });
      }

      const requestedRooms = Math.max(1, Math.min(5, Number(roomsCount) || 1));
      const store = await readStore();
      const bookedCount = countBookedRooms(store.bookings, String(roomId), String(checkIn), String(checkOut));
      const availableRooms = Math.max(0, room.totalInventory - bookedCount);

      if (availableRooms < requestedRooms) {
        return res.status(409).json({
          error: `Only ${availableRooms} ${room.name}(s) remain available for your selected dates.`,
        });
      }

      const pkg = packageId ? PACKAGE_CATALOG[String(packageId)] : undefined;
      const packageEligible = Boolean(pkg && nights >= pkg.minNights);
      const subtotal = room.pricePerNight * nights * requestedRooms;
      const discountAmount = packageEligible && pkg ? Math.round((subtotal * pkg.discountPercent) / 100) : 0;
      const taxesAndLevies = Math.round((subtotal - discountAmount) * 0.14);
      const totalCost = subtotal - discountAmount + taxesAndLevies;

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const confirmationCode = `GR-2026-${randomSuffix}`;

      const confirmation: StoredBooking = {
        confirmationCode,
        status: 'CONFIRMED',
        createdAt: new Date().toISOString(),
        checkIn: String(checkIn),
        checkOut: String(checkOut),
        nights,
        adults: Number(adults) || 1,
        children: Number(children) || 0,
        roomsCount: requestedRooms,
        roomId: String(roomId),
        roomName: room.name,
        packageId: packageEligible && pkg ? String(packageId) : undefined,
        packageName: packageEligible && pkg ? pkg.name : undefined,
        guestName: String(guestName).trim(),
        email: emailStr,
        phone: phoneStr,
        specialRequests: specialRequests ? String(specialRequests).trim().slice(0, 500) : undefined,
        nightlyRate: room.pricePerNight,
        subtotal,
        discountAmount,
        taxesAndLevies,
        totalCost,
        paymentLast4: String(paymentLast4).replace(/\D/g, '').slice(-4) || '4242',
        paymentBrand: String(paymentBrand || 'Card').slice(0, 24),
      };

      store.bookings.unshift(confirmation);
      await writeStore(store);

      return res.status(201).json(confirmation);
    } catch {
      return res.status(500).json({ error: 'Unable to complete booking at this moment.' });
    }
  });

  app.get('/api/bookings/:code', async (req, res) => {
    try {
      const code = String(req.params.code || '').trim().toUpperCase();
      const store = await readStore();
      const match = store.bookings.find((b) => b.confirmationCode.toUpperCase() === code);
      if (!match) {
        return res.status(404).json({ error: 'No reservation found matching that confirmation code.' });
      }
      return res.json(match);
    } catch {
      return res.status(500).json({ error: 'Failed to retrieve reservation.' });
    }
  });

  app.post('/api/dining-reservations', async (req, res) => {
    try {
      const { venueName, date, time, guests, guestName, email, phone, notes } = req.body ?? {};
      if (!venueName || !date || !time || !guestName || !email) {
        return res.status(400).json({ error: 'Please complete all required dining reservation fields.' });
      }
      const store = await readStore();
      const referenceCode = `DIN-${Math.floor(10000 + Math.random() * 90000)}`;
      const record = {
        referenceCode,
        venueName: String(venueName),
        date: String(date),
        time: String(time),
        guests: Number(guests) || 2,
        guestName: String(guestName).trim(),
        email: String(email).trim(),
        phone: String(phone || '').trim(),
        notes: String(notes || '').trim(),
        createdAt: new Date().toISOString(),
      };
      store.diningReservations.unshift(record);
      await writeStore(store);
      return res.status(201).json(record);
    } catch {
      return res.status(500).json({ error: 'Unable to process dining reservation.' });
    }
  });

  app.post('/api/event-enquiries', async (req, res) => {
    try {
      const { eventType, preferredDate, guestCount, venueSpace, fullName, email, phone, visionNotes } =
        req.body ?? {};
      if (!eventType || !preferredDate || !fullName || !email) {
        return res.status(400).json({ error: 'Please complete all required event enquiry fields.' });
      }
      const store = await readStore();
      const enquiryCode = `EVT-${Math.floor(10000 + Math.random() * 90000)}`;
      const record = {
        enquiryCode,
        eventType: String(eventType),
        preferredDate: String(preferredDate),
        guestCount: Number(guestCount) || 50,
        venueSpace: String(venueSpace || 'The Grand Ballroom'),
        fullName: String(fullName).trim(),
        email: String(email).trim(),
        phone: String(phone || '').trim(),
        visionNotes: String(visionNotes || '').trim(),
        createdAt: new Date().toISOString(),
      };
      store.eventEnquiries.unshift(record);
      await writeStore(store);
      return res.status(201).json(record);
    } catch {
      return res.status(500).json({ error: 'Unable to submit event enquiry.' });
    }
  });

  app.post('/api/newsletter', async (req, res) => {
    try {
      const emailStr = String(req.body?.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      const store = await readStore();
      if (!store.newsletterSubscribers.some((s) => s.email === emailStr)) {
        store.newsletterSubscribers.push({
          email: emailStr,
          subscribedAt: new Date().toISOString(),
        });
        await writeStore(store);
      }
      return res.status(201).json({ subscribed: true, email: emailStr });
    } catch {
      return res.status(500).json({ error: 'Unable to subscribe at this time.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THE GRAND ROYALE server listening on http://localhost:${PORT}`);
  });
}

void startServer();
