import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks';
import { cn } from '@/utils';

export interface ThemeToggleProps {
  variant?: 'darkbar' | 'lightbar';
  compact?: boolean;
  className?: string;
}

/**
 * Light/dark mode button used in both portals.
 */
export function ThemeToggle({
  variant = 'lightbar',
  compact = false,
  className,
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const isDarkSurface = variant === 'darkbar';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
        isDarkSurface
          ? 'border-white/20 bg-[#252d2a] text-[#f2efe7] hover:bg-[#303a36]'
          : 'border-[#a9bdae] bg-white text-[#303a36] hover:bg-[#faf8f3] dark:border-[#374a42] dark:bg-[#1f2b26] dark:text-[#f2efe7] dark:hover:bg-[#26342e]',
        className
      )}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 shrink-0 text-[#e7a35b]" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 shrink-0 text-[#245b50] dark:text-[#e7a35b]" aria-hidden="true" />
      )}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
