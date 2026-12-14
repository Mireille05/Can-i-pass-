import { useState } from 'react';
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  ZoomControl,
  useMapEvents,
} from 'react-leaflet';
import { WifiOff } from 'lucide-react';
import { useSafeMapTeardown } from '@/hooks';
import { cn } from '@/utils';

const RWANDA_CENTER: [number, number] = [-1.9403, 29.8739];

export interface LocationPickerMapProps {
  latitude: number;
  longitude: number;
  onChange: (lat: number, lng: number) => void;
  className?: string;
}

function MapClickHandler({
  onSelect,
}: {
  onSelect: (lat: number, lng: number) => void;
}) {
  const map = useMapEvents({
    click(event) {
      onSelect(
        Number(event.latlng.lat.toFixed(5)),
        Number(event.latlng.lng.toFixed(5))
      );
    },
  });
  useSafeMapTeardown(map);
  return null;
}

/**
 * Small map on the report form for choosing where the problem is.
 */
export function LocationPickerMap({
  latitude,
  longitude,
  onChange,
  className,
}: LocationPickerMapProps) {
  const [tileFailed, setTileFailed] = useState(false);

  return (
    <div
      className={cn(
        'relative isolate z-0 overflow-hidden rounded-[6px] border border-[#a9bdae] bg-[#ebe6d9] dark:border-[#374a42] dark:bg-[#151e1a]',
        className
      )}
    >
      <div className="pointer-events-none absolute top-2.5 left-2.5 z-[400] rounded-[4px] border border-[#c7d2ca] bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#303a36] shadow-[var(--shadow-xs)] dark:border-[#374a42] dark:bg-[#18221e]/95 dark:text-[#f2efe7]">
        Click the map to mark the location
      </div>

      {tileFailed && (
        <div
          role="status"
          className="absolute bottom-9 left-2.5 right-12 z-[400] flex items-center gap-2 rounded-[4px] border border-[#e7a35b] bg-[#fdf4ea]/95 px-2.5 py-1.5 text-[11px] text-[#7a4812] dark:border-[#7d531b] dark:bg-[#31220d]/95 dark:text-[#f7c779]"
        >
          <WifiOff
            className="h-3.5 w-3.5 shrink-0 text-[#c2781a] dark:text-[#e7a35b]"
            aria-hidden="true"
          />
          <span>The background map did not load. You can still mark a location.</span>
        </div>
      )}

      <MapContainer
        center={[latitude || RWANDA_CENTER[0], longitude || RWANDA_CENTER[1]]}
        zoom={9}
        minZoom={7}
        maxZoom={16}
        zoomControl={false}
        className="cip-map-container h-full w-full cursor-crosshair"
        aria-label="Map for choosing the location of the road problem"
      >
        <ZoomControl position="bottomright" />
        <MapClickHandler onSelect={onChange} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="opacity-90 saturate-75"
          eventHandlers={{
            tileload: () => setTileFailed(false),
            tileerror: () => setTileFailed(true),
          }}
        />

        <CircleMarker
          center={[latitude, longitude]}
          radius={9}
          pathOptions={{
            color: '#1f2623',
            weight: 2.5,
            fillColor: '#c76d50',
            fillOpacity: 1,
          }}
        />
      </MapContainer>
    </div>
  );
}
