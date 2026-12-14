import { ROUTES } from '@/app/routes';
import type { PortalId } from '@/types';
import { cn } from '@/utils';
import { Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface PortalSwitcherProps {
  activePortal: PortalId;
  variant?: 'darkbar' | 'lightbar';
  className?: string;
}

/**
 * Switches between the two portals. Anyone can use it because there is no login yet.
 */
export function PortalSwitcher({
  activePortal,
  variant = 'darkbar',
  className,
}: PortalSwitcherProps) {
  const isDark = variant === 'darkbar';

  return (
    <div
      role="group"
      aria-label="Switch portal"
      className={cn(
        'inline-flex items-center rounded-[4px] border p-0.5 text-xs font-medium',
        isDark
          ? 'border-white/15 bg-[#252d2a]'
          : 'border-[#c7d2ca] bg-[#f5f1e8] dark:border-[#374a42] dark:bg-[#111815]',
        className
      )}
    >
      <Link
        to={ROUTES.public.home}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 transition-colors',
          activePortal === 'public'
            ? 'bg-[#245b50] text-white dark:bg-[#2e7667]'
            : isDark
              ? 'text-[#d5dfd8] hover:text-white'
              : 'text-[#303a36] hover:text-[#1f2623] dark:text-[#9eb3a5] dark:hover:text-[#f2efe7]'
        )}
        aria-current={activePortal === 'public' ? 'true' : undefined}
      >
        <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Traveller Portal</span>
      </Link>
      <Link
        to={ROUTES.operations.overview}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 transition-colors',
          activePortal === 'operations'
            ? 'bg-[#303a36] text-white dark:bg-[#26342e] dark:text-[#f2efe7]'
            : isDark
              ? 'text-[#d5dfd8] hover:text-white'
              : 'text-[#303a36] hover:text-[#1f2623] dark:text-[#9eb3a5] dark:hover:text-[#f2efe7]'
        )}
        aria-current={activePortal === 'operations' ? 'true' : undefined}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Operations Portal</span>
      </Link>
    </div>
  );
}
