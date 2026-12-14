import type { ReactNode } from 'react';
import { AlertTriangle, Clock, FileText, MapPin, ShieldAlert, X } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import type { RoadSegmentSummary, VehicleClass, VehicleFilterValue } from '@/types';
import {
  VEHICLE_CLASS_LABELS,
  VERIFICATION_STATE_LABELS,
  cn,
} from '@/utils';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { PassabilityBadge } from '../ui/PassabilityBadge';

export interface RoadDetailPanelProps {
  segment: RoadSegmentSummary;
  selectedVehicle: VehicleFilterValue;
  onClose?: () => void;
  showReportAction?: boolean;
  actions?: ReactNode;
  className?: string;
}

const VEHICLE_CLASSES_ORDERED: VehicleClass[] = [
  'pedestrian',
  'motorcycle',
  'passenger_car',
  'four_by_four',
  'light_truck',
  'heavy_truck',
];

/**
 * Details of the selected road. Used in both portals.
 */
export function RoadDetailPanel({
  segment,
  selectedVehicle,
  onClose,
  showReportAction = true,
  actions,
  className,
}: RoadDetailPanelProps) {
  const effectiveStatus =
    selectedVehicle === 'all'
      ? segment.status
      : segment.vehiclePassability[selectedVehicle];

  const verificationMeta = VERIFICATION_STATE_LABELS[segment.verificationState];

  return (
    <aside
      aria-label={`Details for ${segment.name}`}
      className={cn(
        'flex flex-col rounded-[6px] border border-[#a9bdae] bg-white shadow-[var(--shadow-sm)] dark:border-[#374a42] dark:bg-[#18221e]',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-3.5 dark:border-[#2a3933] dark:bg-[#1f2b26]">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {segment.isSampleData && (
              <Badge tone="amber">Sample Data</Badge>
            )}
            <span className="font-mono text-xs font-semibold text-[#55635d] dark:text-[#9eb3a5]">
              {segment.id}
            </span>
          </div>
          <h3 className="text-base font-bold leading-snug text-[#1f2623] dark:text-[#f2efe7]">
            {segment.name}
          </h3>
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            <MapPin
              className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
              aria-hidden="true"
            />
            <span>{segment.sampleDistrict}</span>
            <span>&bull;</span>
            <span>{segment.surfaceType}</span>
            <span>&bull;</span>
            <span>{segment.lengthKm} km (sample)</span>
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#c7d2ca] bg-white text-[#303a36] hover:bg-[#f5f1e8] dark:border-[#374a42] dark:bg-[#18221e] dark:text-[#d5dfd8] dark:hover:bg-[#26342e]"
            aria-label="Clear selected road segment"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="space-y-4 p-4">
        {/* Reported Condition */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              {selectedVehicle === 'all'
                ? 'Overall Reported Condition'
                : `Status for ${VEHICLE_CLASS_LABELS[selectedVehicle]}`}
            </span>
            <PassabilityBadge status={effectiveStatus} />
          </div>
          <p className="rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] px-3 py-2.5 text-xs leading-relaxed text-[#303a36] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
            {segment.reportedConditionSummary}
          </p>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 gap-2.5 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] p-3 text-xs sm:grid-cols-2 dark:border-[#2a3933] dark:bg-[#1f2b26]">
          <div className="space-y-0.5">
            <span className="inline-flex items-center gap-1 font-medium text-[#55635d] dark:text-[#9eb3a5]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
              Verification State
            </span>
            <p className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {verificationMeta.label}
            </p>
          </div>

          <div className="space-y-0.5">
            <span className="inline-flex items-center gap-1 font-medium text-[#55635d] dark:text-[#9eb3a5]">
              <Clock
                className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
                aria-hidden="true"
              />
              Last Updated
            </span>
            <p className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {segment.lastUpdatedDisplay}
            </p>
          </div>

          <div className="space-y-0.5 sm:col-span-2">
            <span className="inline-flex items-center gap-1 font-medium text-[#55635d] dark:text-[#9eb3a5]">
              <FileText
                className="h-3.5 w-3.5 text-[#303a36] dark:text-[#d5dfd8]"
                aria-hidden="true"
              />
              Supporting Reports (Sample)
            </span>
            <p className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {segment.supportingReportCount}{' '}
              {segment.supportingReportCount === 1
                ? 'sample observation'
                : 'sample observations'}
            </p>
          </div>
        </div>

        {/* Passability by Vehicle Type */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
            Passability by Vehicle Type (Sample)
          </h4>
          <div className="divide-y divide-[#e2e6e0] rounded-[4px] border border-[#e2e6e0] dark:divide-[#2a3933] dark:border-[#2a3933]">
            {VEHICLE_CLASSES_ORDERED.map((vehicleClass) => {
              const vStatus = segment.vehiclePassability[vehicleClass];
              const isHighlighted = selectedVehicle === vehicleClass;
              return (
                <div
                  key={vehicleClass}
                  className={cn(
                    'flex items-center justify-between gap-2 px-3 py-2 text-xs',
                    isHighlighted
                      ? 'bg-[#edf4f2] dark:bg-[#1a3730]'
                      : 'bg-white dark:bg-[#18221e]'
                  )}
                >
                  <span
                    className={cn(
                      'font-medium',
                      isHighlighted
                        ? 'font-semibold text-[#1b473e] dark:text-[#7ad3be]'
                        : 'text-[#303a36] dark:text-[#d5dfd8]'
                    )}
                  >
                    {VEHICLE_CLASS_LABELS[vehicleClass]}
                  </span>
                  <PassabilityBadge status={vStatus} compact />
                </div>
              );
            })}
          </div>
        </div>

        {actions && (
          <div className="border-t border-[#e2e6e0] pt-3 dark:border-[#2a3933]">
            {actions}
          </div>
        )}

        {showReportAction && (
          <div className="border-t border-[#e2e6e0] pt-3 dark:border-[#2a3933]">
            <ButtonLink
              to={ROUTES.public.report}
              variant="accent"
              size="sm"
              fullWidth
              leftIcon={<AlertTriangle className="h-3.5 w-3.5" />}
            >
              Report an Update on This Road
            </ButtonLink>
          </div>
        )}
      </div>
    </aside>
  );
}
