import type { PassabilityStatus } from '@/types';
import { PASSABILITY_META, cn } from '@/utils';

export interface PassabilityBadgeProps {
  status: PassabilityStatus;
  compact?: boolean;
  className?: string;
}

/**
 * Passability status shown as an icon, a label and a colour, so it never relies
 * on colour alone.
 */
export function PassabilityBadge({
  status,
  compact = false,
  className,
}: PassabilityBadgeProps) {
  const meta = PASSABILITY_META[status];
  const Icon = meta.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-xs font-semibold',
        meta.badgeClasses,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}
