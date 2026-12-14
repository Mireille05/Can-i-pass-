import { useMemo, useState } from 'react';
import { MapPin, Search, ShieldCheck, X } from 'lucide-react';
import {
  Badge,
  Card,
  EmptyState,
  IncidentDetailPanel,
  MapLegend,
  NoticeBanner,
  PageHeader,
  PassabilityBadge,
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
  cn,
  getIncidentCondition,
} from '@/utils';

const VEHICLE_OPTIONS = [
  { value: 'all', label: 'All Vehicles' },
  { value: 'pedestrian', label: VEHICLE_CLASS_LABELS.pedestrian },
  { value: 'motorcycle', label: VEHICLE_CLASS_LABELS.motorcycle },
  { value: 'passenger_car', label: VEHICLE_CLASS_LABELS.passenger_car },
  { value: 'four_by_four', label: VEHICLE_CLASS_LABELS.four_by_four },
  { value: 'light_truck', label: VEHICLE_CLASS_LABELS.light_truck },
  { value: 'heavy_truck', label: VEHICLE_CLASS_LABELS.heavy_truck },
];

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Not Recently Assessed' },
];

/**
 * Explore Roads page (/map): filters and road list on the left, map and details
 * of the selected road or incident on the right.
 */
export function ExploreRoadsPage() {
  useDocumentTitle('Explore Roads');
  const { segments, publicIncidents: incidents } = useOperationsData();

  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<PassabilityStatus | 'all'>('all');
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilterValue>('all');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);

  const districtOptions = useMemo(() => {
    const unique = Array.from(new Set(segments.map((s) => s.sampleDistrict)));
    return [
      { value: 'all', label: 'All Sample Zones' },
      ...unique.map((d) => ({ value: d, label: d })),
    ];
  }, [segments]);

  const getEffectiveStatus = (segment: (typeof segments)[number]) =>
    vehicleFilter === 'all'
      ? segment.status
      : segment.vehiclePassability[vehicleFilter];

  const filteredSegments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return segments.filter((segment) => {
      const effectiveStatus = getEffectiveStatus(segment);
      const matchesStatus = statusFilter === 'all' || effectiveStatus === statusFilter;
      const matchesDistrict =
        districtFilter === 'all' || segment.sampleDistrict === districtFilter;
      const matchesSearch =
        !q ||
        segment.name.toLowerCase().includes(q) ||
        segment.id.toLowerCase().includes(q) ||
        segment.sampleDistrict.toLowerCase().includes(q);

      return matchesStatus && matchesDistrict && matchesSearch;
    });
  }, [segments, searchQuery, districtFilter, statusFilter, vehicleFilter]);

  const activeSegment =
    filteredSegments.find((s) => s.id === selectedSegmentId) ?? null;
  const activeSegmentId = activeSegment?.id ?? null;

  // Incidents follow the roads on screen: the selected road, or else every road
  // matching the filters. Reports not linked to a listed road are matched on
  // their own details instead.
  const filteredIncidents = useMemo(() => {
    if (activeSegmentId) {
      return incidents.filter((inc) => inc.segmentId === activeSegmentId);
    }

    const q = searchQuery.trim().toLowerCase();
    const allSegmentIds = new Set(segments.map((s) => s.id));
    const shownSegmentIds = new Set(filteredSegments.map((s) => s.id));

    return incidents.filter((inc) => {
      if (allSegmentIds.has(inc.segmentId)) return shownSegmentIds.has(inc.segmentId);

      const matchesDistrict =
        districtFilter === 'all' || inc.sampleDistrict === districtFilter;
      const matchesStatus =
        statusFilter === 'all' ||
        (getIncidentCondition(inc) === statusFilter &&
          (vehicleFilter === 'all' || inc.affectedVehicles.includes(vehicleFilter)));
      const matchesSearch =
        !q ||
        inc.roadName.toLowerCase().includes(q) ||
        inc.id.toLowerCase().includes(q) ||
        inc.sampleDistrict.toLowerCase().includes(q);

      return matchesDistrict && matchesStatus && matchesSearch;
    });
  }, [
    incidents,
    segments,
    filteredSegments,
    activeSegmentId,
    searchQuery,
    districtFilter,
    statusFilter,
    vehicleFilter,
  ]);

  const activeIncident =
    filteredIncidents.find((i) => i.id === selectedIncidentId) ?? null;

  const resetFilters = () => {
    setSearchQuery('');
    setDistrictFilter('all');
    setStatusFilter('all');
    setVehicleFilter('all');
    setSelectedSegmentId(null);
    setSelectedIncidentId(null);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Traveller Portal"
        title="Explore Feeder Roads"
        description="Filter the sample roads by zone, vehicle or condition. Select a road or incident to see its details."
        meta={<Badge tone="amber">Sample Data</Badge>}
      />

      {/* Two columns */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: filters and road list */}
        <div className="space-y-4 lg:col-span-5 xl:col-span-4">
          <Card className="p-4">
            <div className="space-y-3">
              <div className="relative">
                <label htmlFor="explore-search" className="sr-only">
                  Search roads
                </label>
                <Search
                  className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#55635d] dark:text-[#9eb3a5]"
                  aria-hidden="true"
                />
                <TextInput
                  id="explore-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search road name or sample ID…"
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

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <label
                    htmlFor="explore-vehicle"
                    className="mb-1 block text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]"
                  >
                    Vehicle Type
                  </label>
                  <SelectInput
                    id="explore-vehicle"
                    value={vehicleFilter}
                    onChange={(e) =>
                      setVehicleFilter(e.target.value as VehicleFilterValue)
                    }
                    options={VEHICLE_OPTIONS}
                  />
                </div>

                <div>
                  <label
                    htmlFor="explore-district"
                    className="mb-1 block text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]"
                  >
                    Sample Area / Zone
                  </label>
                  <SelectInput
                    id="explore-district"
                    value={districtFilter}
                    onChange={(e) => setDistrictFilter(e.target.value)}
                    options={districtOptions}
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="explore-status"
                    className="mb-1 block text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]"
                  >
                    Condition Status
                  </label>
                  <SelectInput
                    id="explore-status"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as PassabilityStatus | 'all')
                    }
                    options={STATUS_OPTIONS}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Road List */}
          <Card>
            <div className="flex items-center justify-between border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
              <h2 className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                Road Sections ({filteredSegments.length})
              </h2>
              {(activeSegment ||
                searchQuery ||
                districtFilter !== 'all' ||
                statusFilter !== 'all' ||
                vehicleFilter !== 'all') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#245b50] hover:underline dark:text-[#66c4af]"
                >
                  Reset
                </button>
              )}
            </div>

            {filteredSegments.length === 0 ? (
              <div className="p-4">
                <EmptyState
                  title="No matching road sections"
                  description="Change your search or filters to see the sample roads."
                />
              </div>
            ) : (
              <ul className="max-h-[480px] divide-y divide-[#e2e6e0] overflow-y-auto dark:divide-[#2a3933]">
                {filteredSegments.map((segment) => {
                  const status = getEffectiveStatus(segment);
                  const isSelected = segment.id === activeSegment?.id;
                  const verification =
                    VERIFICATION_STATE_LABELS[segment.verificationState];

                  return (
                    <li key={segment.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedIncidentId(null);
                          setSelectedSegmentId(segment.id);
                        }}
                        className={cn(
                          'w-full space-y-2 border-l-4 px-4 py-3.5 text-left transition-colors',
                          isSelected
                            ? 'border-l-[#245b50] bg-[#edf4f2] dark:border-l-[#66c4af] dark:bg-[#1a3730]'
                            : 'border-l-transparent bg-white hover:bg-[#faf8f3] dark:bg-[#18221e] dark:hover:bg-[#1f2b26]'
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                              {segment.name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#55635d] dark:text-[#9eb3a5]">
                              <MapPin
                                className="h-3 w-3 shrink-0 text-[#245b50] dark:text-[#66c4af]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{segment.sampleDistrict}</span>
                            </p>
                          </div>
                          <PassabilityBadge status={status} compact />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <ShieldCheck
                              className="h-3 w-3 text-[#245b50] dark:text-[#66c4af]"
                              aria-hidden="true"
                            />
                            {verification.label}
                          </span>
                          <span>{segment.lastUpdatedDisplay}</span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>

        {/* Right: map and details */}
        <div className="space-y-4 lg:col-span-7 xl:col-span-8">
          <RoadNetworkMap
            segments={filteredSegments}
            incidents={filteredIncidents}
            selectedSegmentId={activeSegment?.id ?? null}
            selectedIncidentId={activeIncident?.id ?? null}
            selectedVehicle={vehicleFilter}
            onSelectSegment={(id) => {
              setSelectedIncidentId(null);
              setSelectedSegmentId(id);
            }}
            onSelectIncident={setSelectedIncidentId}
            className="h-[380px] sm:h-[440px] lg:h-[500px]"
          />

          <MapLegend />

          {activeIncident ? (
            <IncidentDetailPanel
              incident={activeIncident}
              onClose={() => setSelectedIncidentId(null)}
            />
          ) : activeSegment ? (
            <RoadDetailPanel
              segment={activeSegment}
              selectedVehicle={vehicleFilter}
              onClose={() => setSelectedSegmentId(null)}
            />
          ) : (
            <NoticeBanner tone="info" title="Select a Road or Incident Marker">
              Choose a road from the list, or click a road or incident on the map, to see
              which vehicles can pass and whether the report has been verified.
            </NoticeBanner>
          )}
        </div>
      </div>
    </div>
  );
}
