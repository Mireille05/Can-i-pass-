import type { ReactNode } from 'react';
import { MapPinOff } from 'lucide-react';
import { cn } from '@/utils';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/**
 * Message shown when a list, table or search has no results.
 */
export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[6px] border border-dashed border-[#a9bdae] bg-[#faf8f3] px-5 py-8 text-center dark:border-[#374a42] dark:bg-[#1f2b26]',
        className
      )}
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#c7d2ca] bg-white text-[#55635d] dark:border-[#374a42] dark:bg-[#18221e] dark:text-[#9eb3a5]">
        {icon ?? <MapPinOff className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h3 className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#55635d] dark:text-[#9eb3a5]">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
