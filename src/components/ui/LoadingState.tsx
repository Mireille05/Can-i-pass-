import { Loader2 } from 'lucide-react';
import { cn } from '@/utils';

export interface LoadingStateProps {
  label?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Loading indicator. Currently used while map tiles load.
 */
export function LoadingState({
  label = 'Loading map and road condition data…',
  compact = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center justify-center gap-2.5 rounded-[6px] border border-[#c7d2ca] bg-[#faf8f3] text-[#303a36] dark:border-[#374a42] dark:bg-[#18221e] dark:text-[#f2efe7]',
        compact ? 'px-3 py-2 text-xs' : 'px-5 py-8 text-sm',
        className
      )}
    >
      <Loader2
        className="h-4 w-4 animate-spin text-[#245b50] dark:text-[#66c4af]"
        aria-hidden="true"
      />
      <span className="font-medium">{label}</span>
    </div>
  );
}
