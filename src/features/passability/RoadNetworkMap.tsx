import { Fragment, useEffect, useRef, useState } from 'react';
import {
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  ZoomControl,
  useMap,
} from 'react-leaflet';
import type { LatLngBoundsExpression } from 'leaflet';
import { Layers, LocateFixed, WifiOff } from 'lucide-react';
import { Badge, LoadingState } from '@/components';
import { useSafeMapTeardown, useTheme } from '@/hooks';
import type {
  RoadIncidentReport,
  RoadSegmentSummary,
  VehicleFilterValue,
} from '@/types';
import {
  HAZARD_CATEGORY_LABELS,
  PASSABILITY_META,
  VERIFICATION_STATE_LABELS,
  cn,
  getIncidentCondition,
} from '@/utils';

const RWANDA_CENTER: [number, number] = [-1.9403, 29.8739];
const DEFAULT_ZOOM = 9;

// Space kept clear at the top of the map so popups do not open under the controls
const CONTROLS_INSET = 72;
const CONTROLS_INSET_WITH_LAYERS = 116;
const POPUP_HEIGHT = 250;

export interface RoadNetworkMapProps {
  segments: RoadSegmentSummary[];
  incidents?: RoadIncidentReport[];
  selectedSegmentId?: string | null;
  selectedIncidentId?: string | null;
  selectedVehicle?: VehicleFilterValue;
  onSelectSegment?: (segmentId: string) => void;
  onSelectIncident?: (incidentId: string) => void;
  showLayerControls?: boolean;
  className?: string;
}

interface ViewportSyncProps {
  selectedSegment: RoadSegmentSummary | null;
  selectedIncident: RoadIncidentReport | null;
  resetSignal: number;
  topInset: number;
}

function ViewportSync({
  selectedSegment,
  selectedIncident,
  resetSignal,
  topInset,
}: ViewportSyncProps) {
  const map = useMap();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (selectedIncident) {
      const zoom = Math.max(map.getZoom(), 11);
      // Centre the marker, or place it lower on short maps so its popup fits
      const offsetY = Math.max(0, topInset + POPUP_HEIGHT - map.getSize().y / 2);
      const center = map.unproject(
        map.project(selectedIncident.coordinates, zoom).subtract([0, offsetY]),
        zoom
      );
      map.setView(center, zoom, { animate: true });
      return;
    }

    if (selectedSegment && selectedSegment.coordinates.length > 0) {
      const bounds: LatLngBoundsExpression = selectedSegment.coordinates;
      map.fitBounds(bounds, {
        padding: [48, 48],
        maxZoom: 12,
        animate: true,
      });
    }
  }, [map, selectedSegment, selectedIncident, topInset]);

  useEffect(() => {
    if (resetSignal > 0) {
      map.setView(RWANDA_CENTER, DEFAULT_ZOOM, { animate: true });
    }
  }, [map, resetSignal]);

  useSafeMapTeardown(map);

  return null;
}

/**
 * Leaflet map of roads and incidents, used in both portals.
 * Background tiles come from OpenStreetMap, which needs no API key. If they do
 * not load, roads and incidents are shown on a plain grid.
 */
export function RoadNetworkMap({
  segments,
  incidents = [],
  selectedSegmentId = null,
  selectedIncidentId = null,
  selectedVehicle = 'all',
  onSelectSegment,
  onSelectIncident,
  showLayerControls = false,
  className,
}: RoadNetworkMapProps) {
  const { isDark } = useTheme();
  const [tileStatus, setTileStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [resetSignal, setResetSignal] = useState(0);
  const [showRoads, setShowRoads] = useState(true);
  const [showIncidents, setShowIncidents] = useState(true);
  const loadedTileCount = useRef(0);

  const topInset = showLayerControls ? CONTROLS_INSET_WITH_LAYERS : CONTROLS_INSET;

  const selectedSegment =
    segments.find((segment) => segment.id === selectedSegmentId) ?? null;
  const selectedIncident =
    incidents.find((incident) => incident.id === selectedIncidentId) ?? null;

  return (
    <div
      className={cn(
        'relative isolate z-0 overflow-hidden rounded-[6px] border border-[#a9bdae] bg-[#ebe6d9] dark:border-[#374a42] dark:bg-[#151e1a]',
        className
      )}
    >
      {/* Sample data label and counts */}
      <div
        className={cn(
          'pointer-events-none absolute left-3 z-[400] flex flex-wrap items-center gap-2 pr-24',
          // Drop below the layer toggles where the map is too narrow for one row
          showLayerControls ? 'top-14 xl:top-3' : 'top-3'
        )}
      >
        <Badge tone="amber" className="shadow-[var(--shadow-sm)]">
          Illustrative Sample Data
        </Badge>
        <span className="rounded-[4px] border border-[#c7d2ca] bg-white/95 px-2.5 py-0.5 text-xs font-medium text-[#303a36] shadow-[var(--shadow-xs)] dark:border-[#374a42] dark:bg-[#18221e]/95 dark:text-[#f2efe7]">
          {showRoads ? `${segments.length} roads` : 'Roads hidden'}
          {incidents.length > 0 && showIncidents
            ? ` · ${incidents.length} incidents`
            : ''}
        </span>
      </div>

      {/* Layer toggles and reset button */}
      <div className="absolute top-3 right-3 z-[400] flex flex-wrap items-center justify-end gap-2">
        {showLayerControls && (
          <div className="inline-flex items-center gap-1 rounded-[4px] border border-[#a9bdae] bg-white/95 p-1 text-xs shadow-[var(--shadow-sm)] dark:border-[#374a42] dark:bg-[#18221e]/95">
            <Layers
              className="ml-1 h-3.5 w-3.5 text-[#55635d] dark:text-[#9eb3a5]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setShowRoads((v) => !v)}
              aria-pressed={showRoads}
              className={cn(
                'rounded-[3px] px-2 py-0.5 font-medium transition-colors',
                showRoads
                  ? 'bg-[#245b50] text-white dark:bg-[#2e7667]'
                  : 'text-[#303a36] hover:bg-[#f5f1e8] dark:text-[#d5dfd8] dark:hover:bg-[#24352f]'
              )}
            >
              Roads
            </button>
            <button
              type="button"
              onClick={() => setShowIncidents((v) => !v)}
              aria-pressed={showIncidents}
              className={cn(
                'rounded-[3px] px-2 py-0.5 font-medium transition-colors',
                showIncidents
                  ? 'bg-[#c76d50] text-white dark:bg-[#d67b5e] dark:text-[#111815]'
                  : 'text-[#303a36] hover:bg-[#f5f1e8] dark:text-[#d5dfd8] dark:hover:bg-[#24352f]'
              )}
            >
              Incidents
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setResetSignal((n) => n + 1)}
          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#a9bdae] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1f2623] shadow-[var(--shadow-sm)] transition-colors hover:bg-[#faf8f3] hover:text-[#245b50] dark:border-[#374a42] dark:bg-[#18221e] dark:text-[#f2efe7] dark:hover:bg-[#24352f] dark:hover:text-[#66c4af]"
          aria-label="Reset map view to Rwanda overview"
        >
          <LocateFixed
            className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Reset View</span>
        </button>
      </div>

      {/* Tile loading and error messages */}
      {tileStatus === 'loading' && (
        <div className="pointer-events-none absolute bottom-10 left-3 z-[400]">
          <LoadingState compact label="Loading map…" />
        </div>
      )}

      {tileStatus === 'fallback' && (
        <div
          role="status"
          className="absolute bottom-10 left-3 right-14 z-[400] flex items-start gap-2 rounded-[4px] border border-[#e7a35b] bg-[#fdf4ea]/95 px-3 py-2 text-xs text-[#7a4812] shadow-[var(--shadow-sm)] sm:right-auto sm:max-w-md dark:border-[#7d531b] dark:bg-[#31220d]/95 dark:text-[#f7c779]"
        >
          <WifiOff
            className="mt-0.5 h-4 w-4 shrink-0 text-[#c2781a] dark:text-[#e7a35b]"
            aria-hidden="true"
          />
          <span>
            The background map could not be loaded. You can still select the sample roads
            and incidents.
          </span>
        </div>
      )}

      <MapContainer
        center={RWANDA_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={7}
        maxZoom={16}
        zoomControl={false}
        scrollWheelZoom
        className="cip-map-container h-full w-full"
        aria-label="Map of feeder road conditions in Rwanda"
      >
        <ZoomControl position="bottomright" />
        <ViewportSync
          selectedSegment={selectedSegment}
          selectedIncident={selectedIncident}
          resetSignal={resetSignal}
          topInset={topInset}
        />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="opacity-90 saturate-75"
          eventHandlers={{
            tileload: () => {
              loadedTileCount.current += 1;
              setTileStatus('ready');
            },
            load: () => {
              if (loadedTileCount.current > 0) {
                setTileStatus('ready');
              }
            },
            tileerror: () => {
              if (loadedTileCount.current === 0) {
                setTileStatus('fallback');
              }
            },
          }}
        />

        {/* Roads */}
        {showRoads &&
          segments.map((segment) => {
            const isSelected = segment.id === selectedSegmentId;
            const effectiveStatus =
              selectedVehicle === 'all'
                ? segment.status
                : segment.vehiclePassability[selectedVehicle];
            const meta = PASSABILITY_META[effectiveStatus];
            const startPoint = segment.coordinates[0];
            const endPoint = segment.coordinates[segment.coordinates.length - 1];

            return (
              <Fragment key={segment.id}>
                <Polyline
                  positions={segment.coordinates}
                  pathOptions={{
                    color: isSelected
                      ? isDark
                        ? '#f2efe7'
                        : '#1f2623'
                      : isDark
                        ? '#111815'
                        : '#ffffff',
                    weight: isSelected ? 11 : 8,
                    opacity: isSelected ? 0.95 : 0.9,
                    lineCap: 'round',
                    lineJoin: 'round',
                  }}
                  eventHandlers={{
                    click: () => onSelectSegment?.(segment.id),
                  }}
                />

                <Polyline
                  positions={segment.coordinates}
                  pathOptions={{
                    color: meta.strokeColor,
                    weight: isSelected ? 6 : 4.5,
                    opacity: 1,
                    dashArray: meta.dashArray,
                    lineCap: 'round',
                    lineJoin: 'round',
                  }}
                  eventHandlers={{
                    click: () => onSelectSegment?.(segment.id),
                  }}
                >
                  <Tooltip sticky direction="top" opacity={0.97}>
                    <div className="space-y-0.5 text-xs">
                      <div className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                        {segment.name}
                      </div>
                      <div className="text-[#55635d] dark:text-[#9eb3a5]">
                        {segment.sampleDistrict} &bull;{' '}
                        <span className="font-semibold" style={{ color: meta.strokeColor }}>
                          {meta.label}
                        </span>
                      </div>
                    </div>
                  </Tooltip>
                </Polyline>

                {isSelected && startPoint && endPoint && (
                  <>
                    <CircleMarker
                      center={startPoint}
                      radius={5}
                      pathOptions={{
                        color: '#1f2623',
                        weight: 2,
                        fillColor: '#ffffff',
                        fillOpacity: 1,
                      }}
                    />
                    <CircleMarker
                      center={endPoint}
                      radius={5}
                      pathOptions={{
                        color: '#1f2623',
                        weight: 2,
                        fillColor: meta.strokeColor,
                        fillOpacity: 1,
                      }}
                    />
                  </>
                )}
              </Fragment>
            );
          })}

        {/* Incidents */}
        {showIncidents &&
          incidents.map((incident) => {
            const isSelected = incident.id === selectedIncidentId;
            const meta = PASSABILITY_META[getIncidentCondition(incident)];
            const verificationMeta =
              VERIFICATION_STATE_LABELS[incident.verificationState];

            return (
              <CircleMarker
                key={incident.id}
                center={incident.coordinates}
                radius={isSelected ? 10 : 7.5}
                pathOptions={{
                  color: isSelected ? '#1f2623' : '#ffffff',
                  weight: isSelected ? 3 : 2,
                  fillColor: meta.strokeColor,
                  fillOpacity: 0.95,
                }}
                eventHandlers={{
                  click: () => onSelectIncident?.(incident.id),
                }}
              >
                <Tooltip direction="top" offset={[0, -6]} opacity={0.97}>
                  <div className="space-y-0.5 text-xs">
                    <div className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                      {HAZARD_CATEGORY_LABELS[incident.hazardCategory]} ({incident.id})
                    </div>
                    <div className="text-[#55635d] dark:text-[#9eb3a5]">
                      {incident.roadName} &bull; {meta.label}
                    </div>
                  </div>
                </Tooltip>
                <Popup autoPanPaddingTopLeft={[5, topInset]}>
                  <div className="min-w-[200px] space-y-1.5 text-xs text-[#1f2623] dark:text-[#f2efe7]">
                    <div className="font-mono text-[11px] font-semibold text-[#55635d] dark:text-[#9eb3a5]">
                      {incident.id} (Sample Incident)
                    </div>
                    <div className="font-bold">{incident.roadName}</div>
                    <div>
                      <span className="font-semibold">Condition:</span>{' '}
                      <span style={{ color: meta.strokeColor }}>{meta.label}</span>
                    </div>
                    <div>
                      <span className="font-semibold">Verification:</span>{' '}
                      {verificationMeta.label}
                    </div>
                    <p className="text-[#55635d] dark:text-[#d5dfd8]">
                      {incident.summary}
                    </p>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
      </MapContainer>
    </div>
  );
}
