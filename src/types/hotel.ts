export interface RoomSuite {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  extendedStory: string;
  pricePerNight: number;
  sizeSqm: number;
  maxGuests: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  viewType: string;
  image: string;
  totalInventory: number;
  amenities: string[];
  floorplanWing: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  hours: string;
  iconName:
    | 'Waves'
    | 'Sparkles'
    | 'Dumbbell'
    | 'Wifi'
    | 'UtensilsCrossed'
    | 'Plane'
    | 'Presentation'
    | 'Car'
    | 'Shirt'
    | 'BellRing';
  featuredImage?: string;
}

export interface DiningVenue {
  id: string;
  name: string;
  type: string;
  cuisine: string;
  description: string;
  hours: string;
  dressCode: string;
  signatureDishes: {
    name: string;
    detail: string;
    price: string;
  }[];
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category:
    | 'Hotel Exterior'
    | 'Luxury Bedrooms'
    | 'Swimming Pool'
    | 'Restaurant'
    | 'Lobby'
    | 'Spa'
    | 'Rooftop'
    | 'Events & Weddings';
  caption: string;
  image: string;
  aspectClass?: string;
}

export interface SpecialPackage {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  discountPercent: number;
  minNights: number;
  perks: string[];
  recommendedRoomId: string;
}

export interface GuestReview {
  id: string;
  guestName: string;
  initials: string;
  origin: string;
  suiteStayed: string;
  stayDate: string;
  rating: number;
  quote: string;
}

export interface BookingRequestPayload {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  roomId: string;
  packageId?: string;
  guestName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  paymentBrand?: string;
  paymentLast4?: string;
}

export interface BookingConfirmation {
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
  packageName?: string;
  guestName: string;
  email: string;
  phone: string;
  nightlyRate: number;
  subtotal: number;
  discountAmount: number;
  taxesAndLevies: number;
  totalCost: number;
  paymentLast4: string;
  paymentBrand: string;
}
