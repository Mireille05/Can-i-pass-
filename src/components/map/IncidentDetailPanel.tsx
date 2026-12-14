import type { ReactNode } from 'react';
import { Clock, MapPin, ShieldCheck, User, X } from 'lucide-react';
import type { RoadIncidentReport } from '@/types';
import {
  HAZARD_CATEGORY_LABELS,
  PASSABILITY_META,
  VEHICLE_CLASS_LABELS,
  VERIFICATION_STATE_LABELS,
  cn,
  getIncidentCondition,
} from '@/utils';
import { Badge } from '../ui/Badge';
import { PassabilityBadge } from '../ui/PassabilityBadge';

export interface IncidentDetailPanelProps {
  incident: RoadIncidentReport;
  onClose?: () => void;
  actions?: ReactNode;
  className?: string;
}

/**
 * Details of the selected incident. Used in both portals.
 */
export function IncidentDetailPanel({
  incident,
  onClose,
  actions,
  className,
}: IncidentDetailPanelProps) {
  const verificationMeta = VERIFICATION_STATE_LABELS[incident.verificationState];
  const condition = getIncidentCondition(incident);

  return (
    <aside
      aria-label={`Incident details for ${incident.id}`}
      className={cn(
        'flex flex-col rounded-[6px] border border-[#a9bdae] bg-white shadow-[var(--shadow-sm)] dark:border-[#374a42] dark:bg-[#18221e]',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-3.5 dark:border-[#2a3933] dark:bg-[#1f2b26]">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {incident.isSampleData && <Badge tone="amber">Sample Incident</Badge>}
            <span className="font-mono text-xs font-semibold text-[#55635d] dark:text-[#9eb3a5]">
              {incident.id}
            </span>
          </div>
          <h3 className="text-base font-bold leading-snug text-[#1f2623] dark:text-[#f2efe7]">
            {HAZARD_CATEGORY_LABELS[incident.hazardCategory]}
          </h3>
          <p className="flex items-center gap-1.5 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            <MapPin className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
            <span>
              {incident.roadName} &bull; {incident.sampleDistrict}
            </span>
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#c7d2ca] bg-white text-[#303a36] hover:bg-[#f5f1e8] dark:border-[#374a42] dark:bg-[#18221e] dark:text-[#d5dfd8] dark:hover:bg-[#26342e]"
            aria-label="Close incident details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PassabilityBadge status={condition} />
          <Badge tone={verificationMeta.tone} icon={<ShieldCheck className="h-3.5 w-3.5" />}>
            {verificationMeta.label}
          </Badge>
        </div>

        <p className="rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] px-3 py-2.5 text-xs leading-relaxed text-[#303a36] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
          {incident.summary}
        </p>

        {condition !== incident.reportedStatus && (
          <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
            <span className="font-semibold">Originally reported as:</span>{' '}
            {PASSABILITY_META[incident.reportedStatus].label}
          </p>
        )}

        {incident.photoPreviewUrl && (
          <div className="overflow-hidden rounded-[4px] border border-[#c7d2ca] dark:border-[#374a42]">
            <img
              src={incident.photoPreviewUrl}
              alt={incident.photoFileName || 'Submitted road condition evidence'}
              className="h-36 w-full object-cover"
            />
            {incident.photoFileName && (
              <p className="border-t border-[#e2e6e0] bg-[#faf8f3] px-2.5 py-1 text-[11px] text-[#55635d] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#9eb3a5]">
                Attached: {incident.photoFileName}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] p-3 text-xs sm:grid-cols-2 dark:border-[#2a3933] dark:bg-[#1f2b26]">
          <div className="space-y-0.5">
            <span className="inline-flex items-center gap-1 font-medium text-[#55635d] dark:text-[#9eb3a5]">
              <Clock
                className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
                aria-hidden="true"
              />
              Reported Time
            </span>
            <p className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {incident.reportedAtDisplay}
            </p>
          </div>
          <div className="space-y-0.5">
            <span className="inline-flex items-center gap-1 font-medium text-[#55635d] dark:text-[#9eb3a5]">
              <User
                className="h-3.5 w-3.5 text-[#303a36] dark:text-[#d5dfd8]"
                aria-hidden="true"
              />
              Source
            </span>
            <p className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {incident.reporterType}
            </p>
          </div>
          <div className="space-y-0.5 sm:col-span-2">
            <span className="font-medium text-[#55635d] dark:text-[#9eb3a5]">
              Coordinates (Sample)
            </span>
            <p className="font-mono text-[11px] font-semibold text-[#1f2623] dark:text-[#f2efe7]">
              {incident.coordinates[0].toFixed(4)}, {incident.coordinates[1].toFixed(4)}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
            Affected Vehicles
          </p>
          <div className="flex flex-wrap gap-1.5">
            {incident.affectedVehicles.map((v) => (
              <Badge key={v} tone="neutral">
                {VEHICLE_CLASS_LABELS[v]}
              </Badge>
            ))}
          </div>
        </div>

        {incident.verificationNote && (
          <div className="rounded-[4px] border border-[#a9bdae] bg-[#edf4f2] px-3 py-2 text-xs text-[#1b473e] dark:border-[#2e5d51] dark:bg-[#172e28] dark:text-[#b6eadc]">
            <span className="font-semibold">Review note:</span> {incident.verificationNote}
          </div>
        )}

        {actions && (
          <div className="border-t border-[#e2e6e0] pt-3 dark:border-[#2a3933]">
            {actions}
          </div>
        )}
      </div>
    </aside>
  );
}
