import { cn } from '@/utils';

export interface BrandMarkProps {
  compact?: boolean;
  tone?: 'light' | 'dark' | 'auto';
  className?: string;
}

/**
 * Can I Pass? logo and name.
 */
export function BrandMark({
  compact = false,
  tone = 'auto',
  className,
}: BrandMarkProps) {
  const titleColor =
    tone === 'light'
      ? 'text-white'
      : tone === 'dark'
        ? 'text-[#1f2623]'
        : 'text-[#1f2623] dark:text-[#f2efe7]';
  const subtitleColor =
    tone === 'light'
      ? 'text-[#d5dfd8]'
      : tone === 'dark'
        ? 'text-[#55635d]'
        : 'text-[#55635d] dark:text-[#9eb3a5]';

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[#1b473e] bg-[#245b50] text-white dark:border-[#388b7a] dark:bg-[#2e7667]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 19L9.5 5" />
          <path d="M19 19L14.5 5" />
          <path d="M12 7v2" stroke="#e7a35b" />
          <path d="M12 12v2" stroke="#e7a35b" />
          <path d="M12 17v2" stroke="#e7a35b" />
        </svg>
      </span>
      <div className="min-w-0 leading-tight">
        <span className={cn('block text-base font-bold tracking-tight', titleColor)}>
          Can I Pass?
        </span>
        {!compact && (
          <span className={cn('block text-[11px] font-medium tracking-wide', subtitleColor)}>
            Rwanda Feeder Road Passability
          </span>
        )}
      </div>
    </div>
  );
}
