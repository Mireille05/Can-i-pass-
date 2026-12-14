import type { ReactNode } from 'react';
import { cn } from '@/utils';

export type BadgeTone =
  | 'neutral'
  | 'brand'
  | 'charcoal'
  | 'amber'
  | 'terracotta'
  | 'passable'
  | 'caution'
  | 'impassable';

export interface BadgeProps {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    'bg-[#f1f5f9] text-[#334155] border-[#cbd5e1] dark:bg-[#1f2b26] dark:text-[#d5dfd8] dark:border-[#374a42]',
  brand:
    'bg-[#e4ecea] text-[#1b473e] border-[#a9bdae] dark:bg-[#17332c] dark:text-[#7ad3be] dark:border-[#2e695b]',
  charcoal:
    'bg-[#303a36] text-white border-[#303a36] dark:bg-[#26342e] dark:text-[#f2efe7] dark:border-[#4b6358]',
  amber:
    'bg-[#fdf4ea] text-[#7a4812] border-[#e7a35b] dark:bg-[#31220d] dark:text-[#f7c779] dark:border-[#7d531b]',
  terracotta:
    'bg-[#faece7] text-[#7c3520] border-[#e4a692] dark:bg-[#361c15] dark:text-[#f5a992] dark:border-[#7f3e2b]',
  passable:
    'bg-[#ecfdf3] text-[#14532d] border-[#86efac] dark:bg-[#122d1e] dark:text-[#8ce0ae] dark:border-[#296b46]',
  caution:
    'bg-[#fff8eb] text-[#78350f] border-[#f5c372] dark:bg-[#31220d] dark:text-[#f7c779] dark:border-[#7d531b]',
  impassable:
    'bg-[#fef2f2] text-[#7f1d1d] border-[#fca5a5] dark:bg-[#341616] dark:text-[#fca5a5] dark:border-[#822b2b]',
};

export function Badge({
  tone = 'neutral',
  icon,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-xs font-semibold tracking-tight',
        TONE_CLASSES[tone],
        className
      )}
    >
      {icon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
