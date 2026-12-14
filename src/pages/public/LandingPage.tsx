import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  Map as MapIcon,
  Search,
  X,
} from 'lucide-react';
import { ROUTES } from '@/app/routes';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  IncidentDetailPanel,
  MapLegend,
  NoticeBanner,
  PassabilityBadge,
  RoadDetailPanel,
  SelectInput,
  StatusLegend,
  TextInput,
} from '@/components';
import { useOperationsData } from '@/features/operations';
import { RoadNetworkMap } from '@/features/passability';
import { useDocumentTitle } from '@/hooks';
import type { PassabilityStatus, VehicleFilterValue } from '@/types';
import { PASSABILITY_META, VEHICLE_CLASS_LABELS } from '@/utils';

const VEHICLE_FILTER_OPTIONS = [
  { value: 'all', label: 'All Vehicles (Overall Condition)' },
  { value: 'pedestrian', label: VEHICLE_CLASS_LABELS.pedestrian },
  { value: 'motorcycle', label: VEHICLE_CLASS_LABELS.motorcycle },
  { value: 'passenger_car', label: VEHICLE_CLASS_LABELS.passenger_car },
  { value: 'four_by_four', label: VEHICLE_CLASS_LABELS.four_by_four },
  { value: 'light_truck', label: VEHICLE_CLASS_LABELS.light_truck },
  { value: 'heavy_truck', label: VEHICLE_CLASS_LABELS.heavy_truck },
];

export function LandingPage() {
  useDocumentTitle('Home — Feeder Road Passability');
  const { segments, publicIncidents: incidents } = useOperationsData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleFilterValue>('all');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(
    segments[1]?.id ?? null
  );
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);

  const getSegmentStatus = (
    segment: (typeof segments)[number],
    vehicle: VehicleFilterValue
  ): PassabilityStatus =>
    vehicle === 'all' ? segment.status : segment.vehiclePassability[vehicle];

  const filteredSegments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return segments.filter((seg) => {
      if (!q) return true;
      return (
        seg.id.toLowerCase().includes(q) ||
        seg.name.toLowerCase().includes(q) ||
        seg.sampleDistrict.toLowerCase().includes(q)
      );
    });
  }, [segments, searchQuery]);

  const overviewStats = useMemo(() => {
    const counts: Record<PassabilityStatus, number> = {
      passable: 0,
      caution: 0,
      impassable: 0,
      unknown: 0,
    };
    for (const seg of segments) {
      counts[getSegmentStatus(seg, selectedVehicle)] += 1;
    }
    return counts;
  }, [segments, selectedVehicle]);

  const activeSegment =
    filteredSegments.find((s) => s.id === selectedSegmentId) ?? null;
  const activeIncident =
    incidents.find((i) => i.id === selectedIncidentId) ?? null;

  const handleSelectSegment = (id: string) => {
    setSelectedIncidentId(null);
    setSelectedSegmentId(id);
  };

  const handleSelectIncident = (id: string) => {
    setSelectedSegmentId(null);
    setSelectedIncidentId(id);
  };

  return (
    <div className="space-y-8">
      {/* Introduction and road status counts */}
      <section className="rounded-[6px] border border-[#a9bdae] bg-white p-6 shadow-[var(--shadow-xs)] sm:p-8 dark:border-[#374a42] dark:bg-[#18221e]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand" icon={<Compass className="h-3.5 w-3.5" />}>
                Rwanda Feeder Road Passability
              </Badge>
              <Badge tone="amber">Illustrative Sample Data</Badge>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-[#1f2623] sm:text-4xl lg:text-[2.65rem] dark:text-[#f2efe7]">
              Know If the Road Ahead Is Passable Before You Travel
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#303a36] sm:text-base dark:text-[#d5dfd8]">
              See which feeder roads are open, which vehicles can use them, and what other
              travellers have reported. This prototype uses sample data.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink
                to={ROUTES.public.report}
                variant="accent"
                size="lg"
                leftIcon={<AlertTriangle className="h-4 w-4" />}
              >
                Report a Road Issue
              </ButtonLink>
              <ButtonLink
                to={ROUTES.public.map}
                variant="primary"
                size="lg"
                leftIcon={<MapIcon className="h-4 w-4" />}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Roads
              </ButtonLink>
            </div>
          </div>

          {/* Road status counts (sample) */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            {(
              [
                {
                  key: 'passable',
                  label: 'Passable Roads',
                  value: overviewStats.passable,
                },
                {
                  key: 'caution',
                  label: 'Passable with Caution',
                  value: overviewStats.caution,
                },
                {
                  key: 'impassable',
                  label: 'Impassable Roads',
                  value: overviewStats.impassable,
                },
                {
                  key: 'unknown',
                  label: 'Not Recently Assessed',
                  value: overviewStats.unknown,
                },
              ] as const
            ).map((stat) => {
              const meta = PASSABILITY_META[stat.key];
              const Icon = meta.icon;
              return (
                <div
                  key={stat.key}
                  className="rounded-[6px] border border-[#c7d2ca] bg-[#faf8f3] p-3.5 dark:border-[#2a3933] dark:bg-[#1f2b26]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: meta.strokeColor }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                      Sample
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#303a36] dark:text-[#d5dfd8]">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Road map */}
      <section aria-labelledby="map-explorer-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="map-explorer-heading"
              className="font-display text-2xl font-bold text-[#1f2623] dark:text-[#f2efe7]"
            >
              Feeder Road Map
            </h2>
            <p className="text-sm text-[#55635d] dark:text-[#9eb3a5]">
              Select a road or incident on the map to see which vehicles can pass.
            </p>
          </div>
          <ButtonLink
            to={ROUTES.public.map}
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Open Explore Roads
          </ButtonLink>
        </div>

        {/* Search and vehicle filter */}
        <div className="grid gap-3 rounded-[6px] border border-[#c7d2ca] bg-white p-3.5 sm:grid-cols-12 dark:border-[#374a42] dark:bg-[#18221e]">
          <div className="relative sm:col-span-7">
            <label htmlFor="home-road-search" className="sr-only">
              Search sample roads
            </label>
            <Search
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#55635d] dark:text-[#9eb3a5]"
              aria-hidden="true"
            />
            <TextInput
              id="home-road-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sample road name, ID, or zone…"
              className="pl-9 pr-9"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-2.5 right-2.5 inline-flex h-5 w-5 items-center justify-center rounded text-[#55635d] hover:text-[#1f2623] dark:text-[#9eb3a5] dark:hover:text-[#f2efe7]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="home-vehicle-select" className="sr-only">
              Filter by vehicle type
            </label>
            <SelectInput
              id="home-vehicle-select"
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value as VehicleFilterValue)}
              options={VEHICLE_FILTER_OPTIONS}
            />
          </div>
        </div>

        {/* Map and details panel */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <RoadNetworkMap
              segments={filteredSegments}
              incidents={incidents}
              selectedSegmentId={activeSegment?.id ?? null}
              selectedIncidentId={activeIncident?.id ?? null}
              selectedVehicle={selectedVehicle}
              onSelectSegment={handleSelectSegment}
              onSelectIncident={handleSelectIncident}
              className="h-[400px] sm:h-[480px] lg:h-[540px]"
            />
            <MapLegend />
          </div>

          <div className="space-y-4 lg:col-span-4">
            {filteredSegments.length === 0 ? (
              <EmptyState
                title="No matching sample roads"
                description="Clear your search to see all sample roads."
                action={
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="rounded-[4px] bg-[#245b50] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1b473e] dark:bg-[#2e7667] dark:hover:bg-[#388b7a]"
                  >
                    Reset Search
                  </button>
                }
              />
            ) : activeIncident ? (
              <IncidentDetailPanel
                incident={activeIncident}
                onClose={() => setSelectedIncidentId(null)}
              />
            ) : activeSegment ? (
              <RoadDetailPanel
                segment={activeSegment}
                selectedVehicle={selectedVehicle}
                onClose={() => setSelectedSegmentId(null)}
              />
            ) : (
              <Card>
                <div className="border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
                  <h3 className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                    Sample Roads ({filteredSegments.length})
                  </h3>
                  <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
                    Click a road or incident on the map, or choose a road below.
                  </p>
                </div>
                <ul className="divide-y divide-[#e2e6e0] dark:divide-[#2a3933]">
                  {filteredSegments.map((seg) => (
                    <li key={seg.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectSegment(seg.id)}
                        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left hover:bg-[#faf8f3] dark:hover:bg-[#1f2b26]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                            {seg.name}
                          </p>
                          <p className="text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                            {seg.sampleDistrict}
                          </p>
                        </div>
                        <PassabilityBadge
                          status={getSegmentStatus(seg, selectedVehicle)}
                          compact
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Status legend */}
      <section aria-labelledby="road-legend-heading" className="space-y-3">
        <div>
          <h2
            id="road-legend-heading"
            className="font-display text-2xl font-bold text-[#1f2623] dark:text-[#f2efe7]"
          >
            What the Road Statuses Mean
          </h2>
          <p className="text-sm text-[#55635d] dark:text-[#9eb3a5]">
            Each status has its own colour, icon, line style and label, so you do not have to rely on colour alone.
          </p>
        </div>
        <StatusLegend />
      </section>

      <NoticeBanner tone="neutral" title="Sample Data Only">
        The roads, incidents and counts on this page are sample data. The system is not
        connected to RTDA data, official road closures or a backend yet.
      </NoticeBanner>
    </div>
  );
}
