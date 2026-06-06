import React, { useEffect, useRef, useState } from 'react';

// Gujarat city coordinates lookup (demo)
const CITY_COORDS = {
  'Ahmedabad': [23.0225, 72.5714],
  'Surat': [21.1702, 72.8311],
  'Vadodara': [22.3072, 73.1812],
  'Rajkot': [22.3039, 70.8022],
  'Gandhinagar': [23.2156, 72.6369],
  'Anand': [22.5645, 72.9289],
  'Nadiad': [22.6916, 72.8634],
  'Mehsana': [23.5880, 72.3693],
  'Bhavnagar': [21.7645, 72.1519],
  'Jamnagar': [22.4707, 70.0577],
  'Junagadh': [21.5222, 70.4579],
  'Bharuch': [21.7051, 72.9959],
  'Navsari': [20.9467, 72.9520],
  'Valsad': [20.5992, 72.9342],
  'Morbi': [22.8173, 70.8376],
  'Bhuj': [23.2420, 69.6669],
  'Porbandar': [21.6417, 69.6293],
  'Botad': [22.1693, 71.6682],
  'Godhra': [22.7789, 73.6143],
  'Patan': [23.8493, 72.1266],
  'Amreli': [21.6027, 71.2213],
  'Palanpur': [24.1725, 72.4385],
  'Veraval': [20.9071, 70.3630],
};

function getCoord(cityName) {
  if (!cityName) return [23.0225, 72.5714];
  const key = Object.keys(CITY_COORDS).find(k =>
    city => cityName.toLowerCase().includes(k.toLowerCase())
  );
  // Simple contains-check
  for (const k of Object.keys(CITY_COORDS)) {
    if (cityName.toLowerCase().includes(k.toLowerCase())) return CITY_COORDS[k];
  }
  return [23.0225, 72.5714]; // default Ahmedabad
}

function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export default function LiveTracking({ pickupCity, dropCity, rideStatus }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  const activeStatuses = ['DriverOnTheWay', 'DriverArrived', 'RideInProgress'];
  const isActive = activeStatuses.includes(rideStatus);

  const start = getCoord(pickupCity);
  const end   = getCoord(dropCity);
  const center = lerp(start, end, 0.5);
  const duration = rideStatus === 'RideInProgress' ? 120000 : 60000;

  // Status label
  const statusLabel = {
    DriverOnTheWay:  'Driver is on the way',
    DriverArrived:   'Driver has arrived',
    RideInProgress:  'Ride in progress',
  }[rideStatus] || '';

  // Leaflet map init
  useEffect(() => {
    if (!isActive) return;

    let L, map, pickupMarker, dropMarker, polyline, cabMarker;

    const initMap = async () => {
      try {
        L = await import('leaflet');
        await import('leaflet/dist/leaflet.css');

        // Fix icon paths
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
          iconUrl: require('leaflet/dist/images/marker-icon.png'),
          shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
        });

        if (!mapContainerRef.current || mapRef.current) return;

        map = L.map(mapContainerRef.current, { zoomControl: false, scrollWheelZoom: false })
          .setView(center, 9);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap'
        }).addTo(map);

        pickupMarker = L.marker(start).addTo(map).bindPopup(`Pickup: ${pickupCity}`);
        dropMarker   = L.marker(end)  .addTo(map).bindPopup(`Drop: ${dropCity}`);
        polyline     = L.polyline([start, end], { color: '#5DBE3A', dashArray: '8 6', weight: 3 }).addTo(map);

        // Cab icon
        const cabIcon = L.divIcon({
          html: `<div style="width:32px;height:32px;background:#5DBE3A;border-radius:50%;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
            <svg style="width:16px;height:16px;" fill="white" viewBox="0 0 24 24">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z"/>
            </svg>
          </div>`,
          className: '',
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });

        cabMarker = L.marker(start, { icon: cabIcon }).addTo(map).bindPopup('Your cab is here');
        mapRef.current = map;
        markerRef.current = cabMarker;
        setMapReady(true);
      } catch (e) {
        console.warn('Leaflet load error:', e);
      }
    };

    initMap();

    return () => {
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
      cancelAnimationFrame(animRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  // Animate cab marker
  useEffect(() => {
    if (!isActive || !mapReady || !markerRef.current) return;
    startTimeRef.current = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const t = Math.min(elapsed / duration, 1);
      const pos = lerp(start, end, t);
      markerRef.current?.setLatLng(pos);
      if (t < 1) animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, rideStatus, isActive]);

  if (!isActive) return null;

  return (
    <div className="rounded-xl overflow-hidden border border-[#E8E8E8] shadow-sm">
      {/* Header */}
      <div className="bg-[#F0F9EB] px-4 py-2.5 flex items-center gap-2">
        <span className="w-2 h-2 bg-[#5DBE3A] rounded-full animate-pulse" />
        <span className="text-sm font-medium text-[#2D6B14]">Live Tracking (Demo)</span>
        <span className="text-xs text-[#4A7A20] ml-auto">{statusLabel}</span>
      </div>

      {/* Map */}
      <div ref={mapContainerRef} style={{ height: '280px', width: '100%' }} />

      {/* Footer */}
      <div className="px-4 py-2.5 bg-[#F8F8F6] text-xs text-[#8A8A8A] flex justify-between">
        <span>From: {pickupCity}</span>
        <span>To: {dropCity}</span>
      </div>
    </div>
  );
}
