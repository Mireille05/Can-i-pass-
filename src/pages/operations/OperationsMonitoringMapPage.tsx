import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RefreshCw, Search, X, XCircle } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IncidentDetailPanel,
  MapLegend,
  NoticeBanner,
  PageHeader,
  RoadDetailPanel,
  SelectInput,
  TextInput,
} from '@/components';
import { useOperationsData } from '@/features/operations';
import { RoadNetworkMap } from '@/features/passability';
import { useDocumentTitle } from '@/hooks';
import type { PassabilityStatus, VehicleFilterValue } from '@/types';
import {
  VEHICLE_CLASS_LABELS,
  VERIFICATION_STATE_LABELS,
  getIncidentCondition,
} from '@/utils';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Condition Statuses' },
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Not Recently Assessed' },
];

const SEGMENT_STATUS_UPDATE_OPTIONS = [
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Not Recently Assessed' },
];

const VEHICLE_OPTIONS = [
  { value: 'all', label: 'All Vehicles' },
  { value: 'pedestrian', label: VEHICLE_CLASS_LABELS.pedestrian },
  { value: 'motorcycle', label: VEHICLE_CLASS_LABELS.motorcycle },
  { value: 'passenger_car', label: VEHICLE_CLASS_LABELS.passenger_car },
  { value: 'four_by_four', label: VEHICLE_CLASS_LABELS.four_by_four },
  { value: 'light_truck', label: VEHICLE_CLASS_LABELS.light_truck },
  { value: 'heavy_truck', label: VEHICLE_CLASS_LABELS.heavy_truck },
];

/**
 * Operations Monitoring Map (/ops/map):
 * Map of all roads and reports, with filters, layer toggles and controls for
 * reviewing a report or changing the condition of a road.
 */
export function OperationsMonitoringMapPage() {
  useDocumentTitle('Operations Monitoring Map');
  const {
    segments,
    incidents,
    updateIncidentVerification,
    updateSegmentStatus,
  } = useOperationsData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PassabilityStatus | 'all'>('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilterValue>('all');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(
    incidents[0]?.id ?? null
  );
  const [segmentDraftStatus, setSegmentDraftStatus] =
    useState<PassabilityStatus>('passable');

  const districtOptions = useMemo(() => {
    const unique = Array.from(
      new Set([
        ...segments.map((s) => s.sampleDistrict),
        ...incidents.map((i) => i.sampleDistrict),
      ])
    );
    return [
      { value: 'all', label: 'All Sample Zones' },
      ...unique.map((d) => ({ value: d, label: d })),
    ];
  }, [segments, incidents]);

  const filteredSegments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return segments.filter((seg) => {
      const effectiveStatus =
        vehicleFilter === 'all' ? seg.status : seg.vehiclePassability[vehicleFilter];
      const matchesStatus = statusFilter === 'all' || effectiveStatus === statusFilter;
      const matchesDistrict =
        districtFilter === 'all' || seg.sampleDistrict === districtFilter;
      const matchesSearch =
        !q ||
        seg.id.toLowerCase().includes(q) ||
        seg.name.toLowerCase().includes(q) ||
        seg.sampleDistrict.toLowerCase().includes(q);
      return matchesStatus && matchesDistrict && matchesSearch;
    });
  }, [segments, searchQuery, statusFilter, districtFilter, vehicleFilter]);

  const filteredIncidents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return incidents.filter((inc) => {
      const matchesStatus =
        statusFilter === 'all' || getIncidentCondition(inc) === statusFilter;
      const matchesDistrict =
        districtFilter === 'all' || inc.sampleDistrict === districtFilter;
      const matchesSearch =
        !q ||
        inc.id.toLowerCase().includes(q) ||
        inc.roadName.toLowerCase().includes(q) ||
        inc.sampleDistrict.toLowerCase().includes(q);
      return matchesStatus && matchesDistrict && matchesSearch;
    });
  }, [incidents, searchQuery, statusFilter, districtFilter]);

  const activeIncident =
    filteredIncidents.find((i) => i.id === selectedIncidentId) ?? null;
  const activeSegment =
    filteredSegments.find((s) => s.id === selectedSegmentId) ?? null;

  useEffect(() => {
    if (activeSegment) {
      setSegmentDraftStatus(activeSegment.status);
    }
  }, [activeSegment?.id, activeSegment?.status]);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operations Portal"
        title="Monitoring Map"
        description="View the sample roads and reported incidents, review a report, or update the condition of a road."
        meta={<Badge tone="amber">Sample Data</Badge>}
      />

      {/* Filters */}
      <Card className="p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <label htmlFor="ops-map-search" className="sr-only">
              Search roads and incidents
            </label>
            <Search
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#55635d] dark:text-[#9eb3a5]"
              aria-hidden="true"
            />
            <TextInput
              id="ops-map-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search road ID, incident ID, or zone…"
              className="pl-9 pr-8"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-2.5 right-2.5 text-[#55635d] hover:text-[#1f2623] dark:text-[#9eb3a5] dark:hover:text-[#f2efe7]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lg:col-span-3">
            <SelectInput
              aria-label="Filter by condition"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PassabilityStatus | 'all')
              }
              options={STATUS_OPTIONS}
            />
          </div>

          <div className="lg:col-span-3">
            <SelectInput
              aria-label="Filter by sample zone"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              options={districtOptions}
            />
          </div>

          <div className="lg:col-span-2">
            <SelectInput
              aria-label="Filter by vehicle type"
              value={vehicleFilter}
              onChange={(e) => setVehicleFilter(e.target.value as VehicleFilterValue)}
              options={VEHICLE_OPTIONS}
            />
          </div>
        </div>
      </Card>

      {/* Map and details panel */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <RoadNetworkMap
            segments={filteredSegments}
            incidents={filteredIncidents}
            selectedSegmentId={activeSegment?.id ?? null}
            selectedIncidentId={activeIncident?.id ?? null}
            selectedVehicle={vehicleFilter}
            showLayerControls
            onSelectSegment={(id) => {
              setSelectedIncidentId(null);
              setSelectedSegmentId(id);
            }}
            onSelectIncident={(id) => {
              setSelectedSegmentId(null);
              setSelectedIncidentId(id);
            }}
            className="h-[440px] sm:h-[520px] lg:h-[620px]"
          />
          <MapLegend showIncidentKey />
        </div>

        <div className="space-y-4 lg:col-span-4">
          {activeIncident ? (
            <IncidentDetailPanel
              incident={activeIncident}
              onClose={() => setSelectedIncidentId(null)}
              actions={
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                    Review This Report (Demo)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                      onClick={() =>
                        updateIncidentVerification(activeIncident.id, 'verified')
                      }
                    >
                      Verify
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Clock className="h-3.5 w-3.5" />}
                      onClick={() =>
                        updateIncidentVerification(activeIncident.id, 'pending_review')
                      }
                    >
                      Pending
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      leftIcon={<XCircle className="h-3.5 w-3.5" />}
                      onClick={() =>
                        updateIncidentVerification(activeIncident.id, 'rejected')
                      }
                    >
                      Dismiss
                    </Button>
                  </div>
                </div>
              }
            />
          ) : activeSegment ? (
            <RoadDetailPanel
              segment={activeSegment}
              selectedVehicle={vehicleFilter}
              showReportAction={false}
              onClose={() => setSelectedSegmentId(null)}
              actions={
                <div className="space-y-2.5">
                  <label
                    htmlFor="ops-segment-status-update"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]"
                  >
                    Update Road Condition (Demo)
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <SelectInput
                      id="ops-segment-status-update"
                      value={segmentDraftStatus}
                      onChange={(e) =>
                        setSegmentDraftStatus(e.target.value as PassabilityStatus)
                      }
                      options={SEGMENT_STATUS_UPDATE_OPTIONS}
                    />
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                      onClick={() =>
                        updateSegmentStatus(activeSegment.id, segmentDraftStatus)
                      }
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              }
            />
          ) : filteredIncidents.length === 0 && filteredSegments.length === 0 ? (
            <EmptyState
              title="No matching roads or incidents"
              description="Change your filters to see the sample roads and incidents."
            />
          ) : (
            <NoticeBanner tone="info" title="Select a Road or Incident">
              Click a road or incident on the map to see its details, affected vehicles and
              review status.
            </NoticeBanner>
          )}

          {/* List of incidents on the map */}
          {filteredIncidents.length > 0 && (
            <Card>
              <div className="border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-2.5 dark:border-[#2a3933] dark:bg-[#1f2b26]">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                  Incidents on the Map ({filteredIncidents.length})
                </h2>
              </div>
              <ul className="max-h-60 divide-y divide-[#e2e6e0] overflow-y-auto dark:divide-[#2a3933]">
                {filteredIncidents.map((inc) => {
                  const vMeta = VERIFICATION_STATE_LABELS[inc.verificationState];
                  return (
                    <li key={inc.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSegmentId(null);
                          setSelectedIncidentId(inc.id);
                        }}
                        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs hover:bg-[#faf8f3] dark:hover:bg-[#1f2b26]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                            {inc.roadName}
                          </p>
                          <p className="font-mono text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                            {inc.id} &bull; {inc.reportedAtDisplay}
                          </p>
                        </div>
                        <Badge tone={vMeta.tone}>{inc.verificationState}</Badge>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
