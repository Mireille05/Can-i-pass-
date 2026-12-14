import type { PassabilityStatus } from '@/types';
import { PASSABILITY_META } from '@/utils';
import { PassabilityBadge } from '../ui/PassabilityBadge';

const ORDERED_STATUSES: PassabilityStatus[] = [
  'passable',
  'caution',
  'impassable',
  'unknown',
];

/**
 * Explains each passability status with its badge and a short description.
 */
export function StatusLegend() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {ORDERED_STATUSES.map((statusKey) => {
        const meta = PASSABILITY_META[statusKey];
        return (
          <div
            key={statusKey}
            className="flex flex-col justify-between rounded-[6px] border border-[#c7d2ca] bg-white p-4 dark:border-[#374a42] dark:bg-[#18221e]"
          >
            <div className="space-y-2.5">
              <PassabilityBadge status={statusKey} />
              <p className="text-xs leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                {meta.guidance}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
