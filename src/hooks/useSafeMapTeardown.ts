import { useLayoutEffect } from 'react';
import type { Map as LeafletMap } from 'leaflet';

/**
 * Cancels Leaflet's pending zoom-animation callback before the map is destroyed.
 *
 * Leaflet 1.9 finishes a zoom animation from a 250 ms timer that map.remove()
 * does not clear. If the user leaves the page mid-zoom, that timer reads the
 * deleted map pane and throws "Cannot read properties of undefined (reading
 * '_leaflet_pos')". Leaflet skips the callback when `_animatingZoom` is false,
 * and offers no public API to cancel it.
 *
 * This must be a layout effect: its cleanup runs before MapContainer's own
 * useEffect cleanup calls map.remove(). A useEffect cleanup in a child of
 * MapContainer runs after it, so it must never call methods on the map.
 * Pan and fly animations need no handling; map.remove() already stops them.
 */
export function useSafeMapTeardown(map: LeafletMap): void {
  useLayoutEffect(() => {
    return () => {
      (map as LeafletMap & { _animatingZoom?: boolean })._animatingZoom = false;
    };
  }, [map]);
}
