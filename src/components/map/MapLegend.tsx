import type { PassabilityStatus } from '@/types';
import { PASSABILITY_META, cn } from '@/utils';

const LEGEND_ORDER: PassabilityStatus[] = [
  'passable',
  'caution',
  'impassable',
  'unknown',
];

export interface MapLegendProps {
  showIncidentKey?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Map legend: the line style, colour, icon and label of each road status.
 */
export function MapLegend({
  showIncidentKey = true,
  compact = false,
  className,
}: MapLegendProps) {
  return (
    <div
      aria-label="Road condition map legend"
      className={cn(
        'rounded-[6px] border border-[#c7d2ca] bg-[#faf8f3] px-3.5 py-2.5 dark:border-[#374a42] dark:bg-[#18221e]',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
          Map Legend
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {LEGEND_ORDER.map((status) => {
            const meta = PASSABILITY_META[status];
            const Icon = meta.icon;
            return (
              <div
                key={status}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#1f2623] dark:text-[#f2efe7]"
                title={compact ? meta.guidance : undefined}
              >
                <svg
                  width="22"
                  height="8"
                  viewBox="0 0 22 8"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <line
                    x1="1"
                    y1="4"
                    x2="21"
                    y2="4"
                    stroke={meta.strokeColor}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={meta.dashArray}
                  />
                </svg>
                <Icon
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: meta.strokeColor }}
                  aria-hidden="true"
                />
                <span>{meta.label}</span>
              </div>
            );
          })}

          {showIncidentKey && (
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2623] dark:text-[#f2efe7]">
              <span
                className="inline-block h-3 w-3 rounded-full border-2 border-[#1f2623] bg-[#c76d50] dark:border-[#f2efe7]"
                aria-hidden="true"
              />
              <span>Incident Marker</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
