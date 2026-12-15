/// <reference types="google.maps" />
import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
} from 'lucide-react';
import { HOTEL_CONTACT, HOTEL_COORDINATES } from '../data/hotelData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const AIRPORT_ORIGIN = { lat: 33.9416, lng: -118.4085 };

interface RouteComputeResult {
  path?: Array<google.maps.LatLng | google.maps.LatLngLiteral>;
  distanceMeters?: number;
  durationMillis?: number;
  viewport?: google.maps.LatLngBounds | google.maps.LatLngBoundsLiteral;
}

interface RoutesLibraryWithCompute {
  Route?: {
    computeRoutes: (request: {
      origin: google.maps.LatLngLiteral;
      destination: google.maps.LatLngLiteral;
      travelMode: string;
      fields: string[];
    }) => Promise<{ routes?: RouteComputeResult[] }>;
  };
}

const HotelMapInner: React.FC = () => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const routesLib = useMapsLibrary('routes') as RoutesLibraryWithCompute | null;
  const loadingStatus = useApiLoadingStatus();

  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [routeSummary, setRouteSummary] = useState<{
    distanceText: string;
    durationText: string;
  } | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }
    };
  }, []);

  const handleComputeAirportRoute = async () => {
    if (!routesLib?.Route || !mapsLib || !map || routeLoading) return;
    setRouteLoading(true);
    setRouteError(null);

    try {
      const response = await routesLib.Route.computeRoutes({
        origin: AIRPORT_ORIGIN,
        destination: HOTEL_COORDINATES,
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      const route = response.routes?.[0];
      if (!route) {
        setRouteError('Unable to calculate airport transfer route right now.');
        return;
      }

      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }

      if (route.path && route.path.length > 0) {
        polylineRef.current = new mapsLib.Polyline({
          path: route.path,
          geodesic: true,
          strokeColor: '#C9A96E',
          strokeOpacity: 0.95,
          strokeWeight: 4,
          map,
        });
      }

      if (route.viewport) {
        map.fitBounds(route.viewport, 48);
      }

      const km = route.distanceMeters ? (route.distanceMeters / 1000).toFixed(1) : '—';
      const mins = route.durationMillis ? Math.round(route.durationMillis / 60000) : null;

      setRouteSummary({
        distanceText: `${km} km`,
        durationText: mins !== null ? `${mins} min drive` : 'Approx. 35 min',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('429') ||
        message.includes('OVER_QUERY_LIMIT')
      ) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setRouteError('Route preview temporarily unavailable. Use Directions to open Google Maps.');
    } finally {
      setRouteLoading(false);
    }
  };

  const handleResetCenter = () => {
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }
    setRouteSummary(null);
    setRouteError(null);
    if (map) {
      map.panTo(HOTEL_COORDINATES);
      map.setZoom(15);
    }
  };

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-full min-h-[420px] bg-[#141210] border border-[#C9A96E]/25 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#C9A96E] mb-3" />
        <h3 className="font-serif text-2xl text-[#F7F4EE]">THE GRAND ROYALE</h3>
        <p className="mt-2 text-sm text-[#F7F4EE]/75 max-w-sm">{HOTEL_CONTACT.address}</p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${HOTEL_COORDINATES.lat},${HOTEL_COORDINATES.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 px-6 py-3 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09]"
        >
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[440px] lg:h-[520px] bg-[#141210] border border-[#C9A96E]/25">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={HOTEL_COORDINATES}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={HOTEL_COORDINATES}
          title="THE GRAND ROYALE"
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#C9A96E" borderColor="#0B0A09" glyphColor="#0B0A09" scale={1.2} />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
            <div className="p-1 text-[#1C1814]">
              <p className="font-serif text-base font-semibold tracking-wide">THE GRAND ROYALE</p>
              <p className="text-xs text-[#4A4138] mt-1">{HOTEL_CONTACT.address}</p>
              <p className="text-xs text-[#8A6D3B] mt-1.5 font-medium">
                24/7 Porte-Cochère &amp; Valet
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Map Floating Concierge Controls */}
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-[#0B0A09]/92 backdrop-blur-md border border-[#C9A96E]/35 p-4 text-[#F7F4EE]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#DFC594]">
            <Plane className="w-4 h-4 shrink-0" />
            <span className="font-medium">Airport Chauffeur Route</span>
          </div>
          {routeSummary ? (
            <button
              type="button"
              onClick={handleResetCenter}
              className="text-[11px] uppercase tracking-wider text-[#F7F4EE]/70 hover:text-[#C9A96E] cursor-pointer"
            >
              Reset View
            </button>
          ) : null}
        </div>

        {routeSummary ? (
          <p className="mt-2 text-xs text-[#F7F4EE]/85 tabular-nums">
            From LAX International Terminal: <strong>{routeSummary.durationText}</strong> (
            {routeSummary.distanceText})
          </p>
        ) : (
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleComputeAirportRoute}
              disabled={!routesLib || routeLoading}
              className="px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {routeLoading ? 'Calculating...' : 'Preview LAX Route'}
            </button>
          </div>
        )}

        {routeError && <p className="mt-2 text-[11px] text-amber-300">{routeError}</p>}
      </div>
    </div>
  );
};

export const LocationSection: React.FC = () => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${HOTEL_COORDINATES.lat},${HOTEL_COORDINATES.lng}`;
  const whatsappUrl = `https://wa.me/${HOTEL_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello THE GRAND ROYALE Concierge, I would like assistance with a reservation.'
  )}`;

  return (
    <section
      id="location"
      className="bg-[#0B0A09] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#C9A96E]/20">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] font-semibold mb-3">
              Arrival &amp; Concierge Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Location &amp; Contact
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F7F4EE]/75 max-w-md leading-relaxed">
            Situated on the quiet tree-lined Promenade in Beverly Hills, moments from haute couture
            boutiques and private aviation terminals.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Interactive Google Map */}
          <div className="lg:col-span-7">
            {MAPS_API_KEY ? (
              <APIProvider apiKey={MAPS_API_KEY} language="en" region="US" libraries={['marker', 'routes']}>
                <HotelMapInner />
              </APIProvider>
            ) : (
              <div className="w-full h-[440px] lg:h-[520px] bg-[#141210] border border-[#C9A96E]/25 flex flex-col items-center justify-center p-8 text-center">
                <Compass className="w-8 h-8 text-[#C9A96E] mb-3" />
                <h3 className="font-serif text-2xl">THE GRAND ROYALE</h3>
                <p className="mt-2 text-sm text-[#F7F4EE]/75">{HOTEL_CONTACT.address}</p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 px-6 py-3 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09]"
                >
                  Get Directions
                </a>
              </div>
            )}
          </div>

          {/* Contact & Direct Concierge Panel */}
          <div className="lg:col-span-5 bg-[#141210] border border-[#C9A96E]/25 p-7 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                  Flagship Estate Address
                </p>
                <div className="mt-2 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C9A96E] mt-0.5 shrink-0" />
                  <p className="text-base text-[#F7F4EE] leading-relaxed">
                    {HOTEL_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F4EE]/55">
                      24/7 Reservations &amp; Concierge
                    </p>
                    <a
                      href={`tel:${HOTEL_CONTACT.phone.replace(/[^\d+]/g, '')}`}
                      className="text-base text-[#F7F4EE] hover:text-[#C9A96E] transition-colors tabular-nums"
                    >
                      {HOTEL_CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C9A96E] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F4EE]/55">
                      Electronic Correspondence
                    </p>
                    <a
                      href={`mailto:${HOTEL_CONTACT.email}`}
                      className="text-base text-[#F7F4EE] hover:text-[#C9A96E] transition-colors"
                    >
                      {HOTEL_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 grid sm:grid-cols-2 gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs tracking-[0.14em] uppercase font-semibold bg-[#C9A96E] text-[#0B0A09] hover:bg-[#DFC594] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Directions</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs tracking-[0.14em] uppercase font-semibold border border-[#C9A96E]/45 text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-[#F7F4EE]/60">
                Follow THE GRAND ROYALE
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 border border-[#C9A96E]/30 flex items-center justify-center text-[#F7F4EE] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
