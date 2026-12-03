import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { routeCoords, type TripStop } from '../../data/route';
import { GoogleMapsBadge } from '../BrandAssets';

interface JourneyMapProps {
  mode: 'paris' | 'plan' | 'driving';
  stops?: TripStop[];
  carProgress?: number; // 0..1
  highlightedStopId?: string | null;
  badgePosition?: 'bottom-left' | 'top-left' | 'bottom-right';
}

function interpolateRoute(coords: [number, number][], t: number): { pos: [number, number]; angle: number } {
  const clamped = Math.max(0, Math.min(1, t));
  if (coords.length < 2) return { pos: coords[0] ?? [48.8566, 2.3522], angle: 210 };
  const totalSegments = coords.length - 1;
  const scaled = clamped * totalSegments;
  const idx = Math.min(totalSegments - 1, Math.floor(scaled));
  const frac = scaled - idx;
  const [lat1, lng1] = coords[idx];
  const [lat2, lng2] = coords[idx + 1];
  const lat = lat1 + (lat2 - lat1) * frac;
  const lng = lng1 + (lng2 - lng1) * frac;
  const angle = (Math.atan2(lng2 - lng1, lat2 - lat1) * 180) / Math.PI;
  return { pos: [lat, lng], angle };
}

const MapController: React.FC<{
  mode: 'paris' | 'plan' | 'driving';
  carPos: [number, number];
}> = ({ mode, carPos }) => {
  const map = useMap();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      map.invalidateSize();
      if (mode === 'paris') {
        map.setView([48.8566, 2.3522], 11, { animate: false });
      } else if (mode === 'plan') {
        const bounds = L.latLngBounds(routeCoords);
        map.fitBounds(bounds, { padding: [36, 36], animate: false });
      } else {
        map.setView(carPos, 10, { animate: true, duration: 0.4 });
      }
    }, 50);
    return () => window.clearTimeout(timer);
  }, [map, mode]);

  useEffect(() => {
    if (mode === 'driving') {
      map.panTo(carPos, { animate: true, duration: 0.35 });
    }
  }, [map, mode, carPos]);

  return null;
};

export const JourneyMap: React.FC<JourneyMapProps> = ({
  mode,
  stops = [],
  carProgress = 0,
  highlightedStopId = null,
  badgePosition,
}) => {
  const { pos: carPos, angle: carAngle } = useMemo(
    () => interpolateRoute(routeCoords, carProgress),
    [carProgress]
  );

  const parisPulseIcon = useMemo(
    () =>
      L.divIcon({
        className: 'custom-paris-dot',
        html: `
          <div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
            <span class="car-pulse-ring" style="position:absolute;width:26px;height:26px;border-radius:999px;background:rgba(239,223,0,0.45);"></span>
            <span style="position:relative;width:12px;height:12px;border-radius:999px;background:#EFDF00;border:2px solid #000000;"></span>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      }),
    []
  );

  const carArrowIcon = useMemo(
    () =>
      L.divIcon({
        className: 'custom-car-arrow',
        html: `
          <div style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;transform:rotate(${carAngle}deg);">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 3L24 23L14 18.5L4 23L14 3Z" fill="#FFFFFF" stroke="#EFDF00" stroke-width="2.5" stroke-linejoin="round"/>
            </svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      }),
    [carAngle]
  );

  const createStopIcon = (stop: TripStop, isHighlighted: boolean) => {
    if (stop.type === 'charger_attraction') {
      return L.divIcon({
        className: 'custom-charger-marker',
        html: `
          <div style="display:flex;align-items:center;gap:4px;">
            <div style="width:28px;height:28px;border-radius:999px;background:#EFDF00;color:#000;border:2px solid #000;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;${
              isHighlighted ? 'box-shadow:0 0 0 4px rgba(239,223,0,0.5);' : ''
            }">${stop.n}</div>
            <div style="width:24px;height:24px;border-radius:999px;background:#FFFFFF;color:#000;border:2px solid #000;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;">⚡</div>
          </div>
        `,
        iconSize: [56, 28],
        iconAnchor: [14, 14],
      });
    }
    return L.divIcon({
      className: 'custom-stop-marker',
      html: `
        <div style="width:28px;height:28px;border-radius:999px;background:${
          stop.label === 'partner' ? '#C9B8FF' : '#EFDF00'
        };color:#000000;border:2px solid #000000;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;${
        isHighlighted ? 'box-shadow:0 0 0 4px rgba(239,223,0,0.5);' : ''
      }">${stop.n}</div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
  };

  const resolvedBadgePos =
    badgePosition ?? (mode === 'driving' ? 'bottom-right' : 'bottom-left');

  const badgePosClass =
    resolvedBadgePos === 'top-left'
      ? 'top-3 left-3'
      : resolvedBadgePos === 'bottom-right'
      ? 'bottom-16 right-4'
      : 'bottom-3 left-3';

  return (
    <div className="w-full h-full relative bg-cabin-bg">
      <div className={`absolute ${badgePosClass} z-[500] pointer-events-none`}>
        <GoogleMapsBadge />
      </div>
      <MapContainer
        center={[48.8566, 2.3522]}
        zoom={11}
        zoomControl={false}
        scrollWheelZoom={false}
        dragging={mode !== 'driving'}
        doubleClickZoom={false}
        className="w-full h-full z-0"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        <MapController mode={mode} carPos={carPos} />

        {mode === 'paris' && <Marker position={[48.8566, 2.3522]} icon={parisPulseIcon} />}

        {(mode === 'plan' || mode === 'driving') && (
          <>
            {/* 9px black outline underneath for contrast */}
            <Polyline
              positions={routeCoords}
              pathOptions={{ color: '#000000', weight: 9, opacity: 0.9, lineCap: 'round' }}
            />
            {/* 5px Renault Yellow route */}
            <Polyline
              positions={routeCoords}
              pathOptions={{ color: '#EFDF00', weight: 5, opacity: 1, lineCap: 'round' }}
            />
          </>
        )}

        {mode === 'plan' &&
          stops.map((stop) => (
            <Marker
              key={stop.id}
              position={stop.coord}
              icon={createStopIcon(stop, highlightedStopId === stop.id)}
            />
          ))}

        {mode === 'driving' && (
          <>
            {stops.map((stop) => (
              <Marker key={stop.id} position={stop.coord} icon={createStopIcon(stop, false)} />
            ))}
            <Marker position={carPos} icon={carArrowIcon} zIndexOffset={1000} />
          </>
        )}
      </MapContainer>
    </div>
  );
};
