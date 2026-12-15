import type {
  DiningVenue,
  FacilityItem,
  GalleryPhoto,
  GuestReview,
  RoomSuite,
  SpecialPackage,
} from '../types/hotel';

export const HOTEL_IMAGES = {
  heroExterior: '/src/assets/images/hero_grand_royale_1797316741333.jpg',
  deluxeRoom: '/src/assets/images/suite_deluxe_room_1797316741618.jpg',
  executiveRoyal: '/src/assets/images/suite_executive_royal_1797316741940.jpg',
  presidentialPalace: '/src/assets/images/suite_presidential_palace_1797316742345.jpg',
  fineDining: '/src/assets/images/dining_fine_cuisine_1797316742957.jpg',
  spaSanctuary: '/src/assets/images/spa_wellness_sanctuary_1797316743061.jpg',
} as const;

export const HOTEL_COORDINATES = {
  lat: 34.0736,
  lng: -118.4004,
};

export const HOTEL_CONTACT = {
  brand: 'THE GRAND ROYALE',
  tagline: 'Experience Luxury. Discover Comfort.',
  address: '100 Royale Promenade, Beverly Hills, CA 90210',
  phone: '+1 (310) 555-0192',
  whatsappNumber: '13105550192',
  email: 'concierge@thegrandroyale.com',
  eventsEmail: 'celebrations@thegrandroyale.com',
};

export const ROOMS_DATA: RoomSuite[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Signature Chamber',
    tagline: 'Sunlit limestone balconies framed in tailored walnut millwork.',
    description:
      'Designed as an intimate residential retreat with hand-loomed ivory linens, travertine bedside plinths, and private terrace dining over the cypress gardens.',
    extendedStory:
      'Every Deluxe Room pairs quiet architectural restraint with bespoke tactile materials—custom brushed-brass hardware, acoustic double-casement glazing, and an oversized Calacatta marble rain shower.',
    pricePerNight: 480,
    sizeSqm: 52,
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 1,
    bedType: 'King Bed',
    viewType: 'Cypress Courtyard',
    image: HOTEL_IMAGES.deluxeRoom,
    totalInventory: 18,
    floorplanWing: 'East Garden Wing · Floors 2–4',
    amenities: [
      'Private Limestone Balcony',
      'Calacatta Marble Rain Shower',
      '400-Thread Italian Sateen Linens',
      'In-Room Espresso & Sommelier Bar',
      'Dyson Acoustic Climate Control',
      '24-Hour Butler & Valet Call',
    ],
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'Terrace Residence',
    tagline: 'Elevated corner sanctuary with lounging alcove and marble soaking tub.',
    description:
      'Generously proportioned corner quarters bathed in morning light, offering a sculpted boucle reading salon, deep soaking bath, and uninterrupted colonnade vistas.',
    extendedStory:
      'Positioned along the sun-drenched southern facade, the Premium Room adds a dedicated dressing gallery, curated art monograph library, and evening turndown aromatherapy.',
    pricePerNight: 640,
    sizeSqm: 64,
    maxGuests: 3,
    maxAdults: 2,
    maxChildren: 1,
    bedType: 'California King',
    viewType: 'Reflecting Pool & Promenade',
    image: HOTEL_IMAGES.deluxeRoom,
    totalInventory: 12,
    floorplanWing: 'South Promenade Wing · Floors 3–5',
    amenities: [
      'Deep Travertine Soaking Tub',
      'Private Terrace Lounge',
      'Walk-In Cedar Dressing Closet',
      'Bang & Olufsen Acoustic Suite',
      'Complimentary Pressing & Valet',
      'Priority Atelier Dining Access',
    ],
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    category: 'Private Salon Suite',
    tagline: 'Separate parlor with marble hearth, private bar, and sunset veranda.',
    description:
      'Crafted for discerning travelers and extended stays, combining a dramatic espresso-paneled living salon and marble fireplace with a serene master bedroom.',
    extendedStory:
      'Enter through a private foyer into a warm bronze-lit entertaining parlor ideal for discreet executive meetings or candlelit private dining, complete with guest powder room.',
    pricePerNight: 980,
    sizeSqm: 96,
    maxGuests: 3,
    maxAdults: 3,
    maxChildren: 1,
    bedType: 'King Bed + Parlor',
    viewType: 'Panoramic Sunset Skyline',
    image: HOTEL_IMAGES.executiveRoyal,
    totalInventory: 8,
    floorplanWing: 'West Horizon Wing · Floors 5–7',
    amenities: [
      'Separate Dining & Living Salon',
      'Working Calacatta Marble Fireplace',
      'Chauffeur Airport Transfer (One-Way)',
      'Private Butler Pantry & Wine Fridge',
      'Dual-Vanity Spa Bath & Steam',
      'Executive Boardroom Privileges',
    ],
  },
  {
    id: 'presidential-suite',
    name: 'Presidential Suite',
    category: 'Flagship Penthouse',
    tagline: 'Monumental skyline residence in book-matched marble and champagne silk.',
    description:
      'Commanding the crown of The Grand Royale with floor-to-ceiling twilight glazing, a sculptural crystal chandelier salon, private wellness room, and dedicated butler.',
    extendedStory:
      'Encompassing an entire corner pavilion on the penthouse tier, the Presidential Suite delivers a private dining table for ten, private security vestibule, and complimentary round-trip chauffeur service.',
    pricePerNight: 2400,
    sizeSqm: 210,
    maxGuests: 4,
    maxAdults: 4,
    maxChildren: 2,
    bedType: 'Master King + Guest Suite',
    viewType: '360° City & Coastline Horizon',
    image: HOTEL_IMAGES.presidentialPalace,
    totalInventory: 2,
    floorplanWing: 'Penthouse Crown · Floor 9',
    amenities: [
      'Dedicated 24/7 Estate Butler',
      'Round-Trip Rolls-Royce Airport Transfer',
      'Private In-Suite Thermal Sauna',
      'Formal Dining Room for 10 Guests',
      'Private Sommelier Cellar Selection',
      'Direct Express Private Lift Access',
    ],
  },
  {
    id: 'royal-family-suite',
    name: 'Royal Family Suite',
    category: 'Two-Bedroom Estate Wing',
    tagline: 'Interconnected two-bedroom sanctuary built for multi-generational stays.',
    description:
      'Our largest residential wing unites two grand master bedrooms around an expansive hearth salon and wrap-around dining terrace tailored for families and entourages.',
    extendedStory:
      'Thoughtfully configured with a full butler kitchen, dual marble bathrooms, children’s bespoke welcome amenities, and private cabanas reserved poolside throughout your stay.',
    pricePerNight: 3100,
    sizeSqm: 285,
    maxGuests: 6,
    maxAdults: 4,
    maxChildren: 2,
    bedType: '2 King Beds + Twin Alcove',
    viewType: 'Full Estate & Pool Panorama',
    image: HOTEL_IMAGES.executiveRoyal,
    totalInventory: 2,
    floorplanWing: 'Royal East Pavilion · Floor 8',
    amenities: [
      'Two Master Suites + Connecting Salon',
      'Reserved Poolside Private Cabana',
      'Private Chef In-Suite Breakfast',
      'Dedicated Nanny & Concierge Desk',
      'Full Butler Kitchen & Powder Room',
      'Complimentary Chauffeur Sedan',
    ],
  },
];

export const FACILITIES_DATA: FacilityItem[] = [
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    category: 'Thermal & Outdoor',
    description:
      'Heated 35-meter black basalt infinity pool and indoor thermal colonnade surrounded by private limestone cabanas.',
    hours: '06:30 – 22:00',
    iconName: 'Waves',
    featuredImage: HOTEL_IMAGES.spaSanctuary,
  },
  {
    id: 'luxury-spa',
    title: 'Luxury Spa & Wellness',
    category: 'Holistic Sanctuary',
    description:
      'Subterranean travertine hammam, hydrotherapy vitality circuits, and bespoke cellular facials by master therapists.',
    hours: '08:00 – 21:30',
    iconName: 'Sparkles',
    featuredImage: HOTEL_IMAGES.spaSanctuary,
  },
  {
    id: 'fitness-center',
    title: 'Fitness Center',
    category: 'Performance Studio',
    description:
      'Sunlit Technogym Artis studio, Reformer Pilates conservatory, and private personal training on request.',
    hours: 'Open 24 Hours',
    iconName: 'Dumbbell',
  },
  {
    id: 'free-wifi',
    title: 'Free Wi-Fi',
    category: 'Estate Connectivity',
    description:
      'Dedicated multi-gigabit fiber network with private encrypted VLANs across all suites, terraces, and salons.',
    hours: 'Complimentary 24/7',
    iconName: 'Wifi',
  },
  {
    id: 'room-service',
    title: '24/7 Room Service',
    category: 'Private In-Suite Dining',
    description:
      'White-glove table-side presentation from Atelier Royale kitchens delivered discreetly at any hour.',
    hours: 'Open 24 Hours',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'airport-pickup',
    title: 'Airport Pickup',
    category: 'Private Aviation & Chauffeur',
    description:
      'Bespoke fleet of flagship sedans and tarmac meet-and-greet coordination for commercial and private arrivals.',
    hours: 'By Prior Arrangement',
    iconName: 'Plane',
  },
  {
    id: 'conference-hall',
    title: 'Conference Hall',
    category: 'Executive Gatherings',
    description:
      'Sound-isolated walnut boardrooms and grand plenary halls equipped with 4K projection and simultaneous interpretation.',
    hours: '07:00 – 23:00',
    iconName: 'Presentation',
  },
  {
    id: 'private-parking',
    title: 'Private Parking',
    category: 'Subterranean Valet',
    description:
      'Discreet underground motor court with 24-hour attended valet, detailing bay, and high-speed EV chargers.',
    hours: 'Open 24 Hours',
    iconName: 'Car',
  },
  {
    id: 'laundry-service',
    title: 'Laundry Service',
    category: 'Atelier Valet Care',
    description:
      'Same-day couture pressing, organic dry cleaning, shoe care, and climate-controlled garment steaming.',
    hours: '07:00 – 22:00',
    iconName: 'Shirt',
  },
  {
    id: 'concierge-service',
    title: 'Concierge Service',
    category: 'Les Clefs d’Or Desk',
    description:
      'Dedicated Les Clefs d’Or concierges securing private museum viewings, yacht charters, and Michelin tables.',
    hours: 'Open 24 Hours',
    iconName: 'BellRing',
  },
];

export const DINING_DATA: DiningVenue[] = [
  {
    id: 'atelier-royale',
    name: 'Atelier Royale',
    type: 'Fine Dining Experience',
    cuisine: 'Contemporary French-Californian Tasting',
    description:
      'An intimate candlelit tasting room celebrating seasonal coastal foraging, dry-aged heritage cuts, and rare cellar vintages curated by our Master Sommelier.',
    hours: 'Tue – Sun · 18:00 – 23:00',
    dressCode: 'Evening Elegant',
    image: HOTEL_IMAGES.fineDining,
    signatureDishes: [
      {
        name: 'Hokkaido Scallop & Black Winter Truffle',
        detail: 'Champagne beurre blanc, sea fennel, ossetra caviar',
        price: '$54',
      },
      {
        name: 'A5 Miyazaki Striploin au Poivre',
        detail: 'Smoked bone marrow jus, charred heirloom leek',
        price: '$118',
      },
      {
        name: 'Grand Cru Tasting Menu (9 Courses)',
        detail: 'Optional Sommelier Reserve Wine Pairing available',
        price: '$245',
      },
    ],
  },
  {
    id: 'ciel-rooftop',
    name: 'Ciel Rooftop Lounge',
    type: 'Rooftop Restaurant & Champagne Terrace',
    cuisine: 'Mediterranean Crudo & Wood-Fired Grill',
    description:
      'Perched above the illuminated colonnade with panoramic twilight city views, fire-pit banquettes, artisanal botanical cocktails, and live acoustic jazz.',
    hours: 'Daily · 16:30 – 01:00',
    dressCode: 'Smart Chic',
    image: HOTEL_IMAGES.fineDining,
    signatureDishes: [
      {
        name: 'Bluefin Toro Tartare & Yuzu Kosho',
        detail: 'Crispy brioche feuille, pickled finger lime',
        price: '$42',
      },
      {
        name: 'Whole Dover Sole Meunière',
        detail: 'Brown butter, caper berries, fingerling confit',
        price: '$86',
      },
      {
        name: 'The Royale Golden Negroni',
        detail: 'Aged botanical gin, saffron vermouth, gold leaf',
        price: '$28',
      },
    ],
  },
  {
    id: 'lorangerie-brasserie',
    name: "L'Orangerie Brasserie",
    type: 'Multi-Cuisine Restaurant',
    cuisine: 'Global Heritage & Artisanal Classics',
    description:
      'Open-air marble courtyard dining seamlessly bridging European brasserie craft, refined Levantine mezze, and hand-rolled Piedmontese pastas from noon till late.',
    hours: 'Daily · 11:30 – 23:30',
    dressCode: 'Resort Smart',
    image: HOTEL_IMAGES.heroExterior,
    signatureDishes: [
      {
        name: 'Hand-Cut Tagliolini al Tartufo Bianco',
        detail: '36-month Parmigiano emulsion, cultured Normandy butter',
        price: '$62',
      },
      {
        name: 'Chargrilled Branzino & Saffron Fennel',
        detail: 'Preserved Amalfi lemon, olive oil crushed potatoes',
        price: '$58',
      },
      {
        name: 'Saffron Lobster Risotto',
        detail: 'Acquerello carnaroli, roasted coral reduction',
        price: '$68',
      },
    ],
  },
  {
    id: 'conservatory-buffet',
    name: 'The Conservatory',
    type: 'Grand Breakfast Buffet',
    cuisine: 'Viennoiserie, Cold-Pressed Elixirs & À La Minute',
    description:
      'Start each morning under vaulted glass arches with warm Normandy butter pastries, wildflower honeycomb, caviar eggs benedict, and single-origin espresso.',
    hours: 'Daily · 06:30 – 11:00',
    dressCode: 'Morning Casual',
    image: HOTEL_IMAGES.deluxeRoom,
    signatureDishes: [
      {
        name: 'The Grand Royale Morning Table',
        detail: 'Full artisan buffet, smoked salmon, seasonal orchard fruits',
        price: '$65',
      },
      {
        name: 'Truffled Soft-Scrambled Brioche',
        detail: 'Chive crème fraîche, aged Gruyère',
        price: '$36',
      },
      {
        name: 'Champagne & Oyster Morning Pairing',
        detail: 'Glass of Dom Pérignon Vintage with chilled oysters',
        price: '$95',
      },
    ],
  },
];

export const GALLERY_DATA: GalleryPhoto[] = [
  {
    id: 'gal-exterior',
    title: 'Twilight Porte-Cochère & Reflecting Basin',
    category: 'Hotel Exterior',
    caption: 'Neoclassical limestone colonnade illuminated against the evening sky.',
    image: HOTEL_IMAGES.heroExterior,
  },
  {
    id: 'gal-bedrooms-1',
    title: 'Presidential Master Sanctuary',
    category: 'Luxury Bedrooms',
    caption: 'Book-matched bronze marble and bespoke champagne silk upholstery.',
    image: HOTEL_IMAGES.presidentialPalace,
  },
  {
    id: 'gal-pool',
    title: 'Subterranean Thermal Infinity Pool',
    category: 'Swimming Pool',
    caption: 'Heated basalt lap sanctuary framed in monumental travertine arches.',
    image: HOTEL_IMAGES.spaSanctuary,
  },
  {
    id: 'gal-restaurant',
    title: 'Atelier Royale Candlelit Tasting Room',
    category: 'Restaurant',
    caption: 'Nine-course seasonal gastronomy served beside panoramic dusk views.',
    image: HOTEL_IMAGES.fineDining,
  },
  {
    id: 'gal-lobby',
    title: 'The Grand Marble Colonnade & Salon',
    category: 'Lobby',
    caption: 'Architectural arrival hall featuring crystal chandeliers and warm hearth.',
    image: HOTEL_IMAGES.executiveRoyal,
  },
  {
    id: 'gal-spa',
    title: 'The Royal Thermal Wellness Spa',
    category: 'Spa',
    caption: 'Quiet restorative stone colonnades overlooking serene twilight waters.',
    image: HOTEL_IMAGES.spaSanctuary,
  },
  {
    id: 'gal-rooftop',
    title: 'Ciel Rooftop Champagne Terrace',
    category: 'Rooftop',
    caption: 'Elevated open-air dining perched above the luminous city skyline.',
    image: HOTEL_IMAGES.fineDining,
  },
  {
    id: 'gal-events',
    title: 'Private Courtyard Galas & Weddings',
    category: 'Events & Weddings',
    caption: 'Tailored black-tie celebrations across our illuminated estate grounds.',
    image: HOTEL_IMAGES.heroExterior,
  },
  {
    id: 'gal-bedrooms-2',
    title: 'Deluxe Garden Balcony Chamber',
    category: 'Luxury Bedrooms',
    caption: 'Tailored walnut paneling opening onto private sunlit terraces.',
    image: HOTEL_IMAGES.deluxeRoom,
  },
];

export const SPECIAL_PACKAGES: SpecialPackage[] = [
  {
    id: 'romantic-couple',
    index: '01',
    name: 'Romantic Couple Package',
    subtitle: 'Private twilight terrace supper, rose petal turndown, and couples hammam.',
    discountPercent: 15,
    minNights: 2,
    recommendedRoomId: 'premium-room',
    perks: [
      '15% privilege on suite nightly rate',
      'Chilled vintage champagne upon arrival',
      '60-minute couples thermal spa ritual',
      'Late 15:00 departure privilege',
    ],
  },
  {
    id: 'family-vacation',
    index: '02',
    name: 'Family Vacation Package',
    subtitle: 'Spacious multi-bedroom sanctuary with reserved cabana and morning breakfast.',
    discountPercent: 12,
    minNights: 3,
    recommendedRoomId: 'royal-family-suite',
    perks: [
      '12% privilege on 3+ night stays',
      'Daily Conservatory breakfast for up to 6 guests',
      'Reserved poolside family cabana',
      'Complimentary children’s welcome atelier',
    ],
  },
  {
    id: 'weekend-escape',
    index: '03',
    name: 'Weekend Luxury Escape',
    subtitle: 'Friday through Sunday immersion with dining credit and valet parking.',
    discountPercent: 10,
    minNights: 2,
    recommendedRoomId: 'deluxe-room',
    perks: [
      '10% weekend stay reduction',
      '$150 Atelier Royale or Ciel dining credit',
      'Complimentary subterranean valet parking',
      'Priority poolside daybed reservation',
    ],
  },
  {
    id: 'honeymoon-special',
    index: '04',
    name: 'Honeymoon Special',
    subtitle: 'Unforgettable newlywed indulgence with chauffeur transfer and suite upgrade.',
    discountPercent: 20,
    minNights: 4,
    recommendedRoomId: 'presidential-suite',
    perks: [
      '20% privilege on 4+ night honeymoon stays',
      'Private chauffeur airport arrival & departure',
      'Candlelit 5-course private balcony dinner',
      'Complimentary couples hydrothermal suite',
    ],
  },
  {
    id: 'business-stay',
    index: '05',
    name: 'Business Stay Package',
    subtitle: 'Streamlined executive comfort with boardroom access and couture pressing.',
    discountPercent: 14,
    minNights: 1,
    recommendedRoomId: 'executive-suite',
    perks: [
      '14% corporate executive rate privilege',
      '2 hours daily private Walnut Boardroom access',
      'Same-day suit & shirt pressing service',
      'Express breakfast & encrypted fiber VLAN',
    ],
  },
];

export const TESTIMONIALS_DATA: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Victoria Kensington',
    initials: 'VK',
    origin: 'London, United Kingdom',
    suiteStayed: 'Presidential Suite',
    stayDate: 'October 2026',
    rating: 5,
    quote:
      'From the quiet serenity of the limestone arrival courtyard to our butler anticipating every detail before we voiced it, The Grand Royale sets an extraordinary benchmark for modern five-star hospitality.',
  },
  {
    id: 'rev-2',
    guestName: 'Alexandre Beaumont',
    initials: 'AB',
    origin: 'Geneva, Switzerland',
    suiteStayed: 'Executive Suite',
    stayDate: 'November 2026',
    rating: 5,
    quote:
      'Atelier Royale rivals the finest dining rooms in Paris, and returning afterwards to a crackling marble hearth in the Executive Suite felt effortlessly residential. Truly peerless craftsmanship.',
  },
  {
    id: 'rev-3',
    guestName: 'Sora & Kenji Takahashi',
    initials: 'ST',
    origin: 'Tokyo, Japan',
    suiteStayed: 'Royal Family Suite',
    stayDate: 'September 2026',
    rating: 5,
    quote:
      'Three generations of our family stayed together in complete comfort. The subterranean thermal pool at dawn was unforgettable—architectural calm without a single discordant note.',
  },
  {
    id: 'rev-4',
    guestName: 'Elena Rostova',
    initials: 'ER',
    origin: 'New York, United States',
    suiteStayed: 'Premium Room',
    stayDate: 'December 2026',
    rating: 5,
    quote:
      'We celebrated our anniversary on the Ciel Rooftop terrace overlooking the city lights. Every material in the suite—travertine, brushed brass, Italian linen—whispers enduring luxury.',
  },
];
