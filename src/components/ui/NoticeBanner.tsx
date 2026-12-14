import type { ReactNode } from 'react';
import { AlertTriangle, Info, OctagonAlert, ShieldAlert } from 'lucide-react';
import { cn } from '@/utils';

export type NoticeTone = 'info' | 'caution' | 'critical' | 'neutral';

export interface NoticeBannerProps {
  tone?: NoticeTone;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

const TONE_STYLES: Record<
  NoticeTone,
  { container: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    container:
      'bg-[#edf4f2] border-[#a9bdae] text-[#1b473e] dark:bg-[#172e28] dark:border-[#2e5d51] dark:text-[#b6eadc]',
    iconColor: 'text-[#245b50] dark:text-[#66c4af]',
    Icon: Info,
  },
  caution: {
    container:
      'bg-[#fdf4ea] border-[#e7a35b] text-[#7a4812] dark:bg-[#31220d] dark:border-[#7d531b] dark:text-[#f7c779]',
    iconColor: 'text-[#c2781a] dark:text-[#e7a35b]',
    Icon: AlertTriangle,
  },
  critical: {
    container:
      'bg-[#fef2f2] border-[#fca5a5] text-[#7f1d1d] dark:bg-[#341616] dark:border-[#822b2b] dark:text-[#fca5a5]',
    iconColor: 'text-[#b91c1c] dark:text-[#f87171]',
    Icon: OctagonAlert,
  },
  neutral: {
    container:
      'bg-[#faf8f3] border-[#c7d2ca] text-[#303a36] dark:bg-[#18221e] dark:border-[#374a42] dark:text-[#d5dfd8]',
    iconColor: 'text-[#55635d] dark:text-[#9eb3a5]',
    Icon: ShieldAlert,
  },
};

export function NoticeBanner({
  tone = 'info',
  title,
  children,
  action,
  className,
}: NoticeBannerProps) {
  const { container, iconColor, Icon } = TONE_STYLES[tone];

  return (
    <div
      role="status"
      className={cn(
        'flex flex-col gap-3 rounded-[6px] border px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between',
        container,
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', iconColor)} aria-hidden="true" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold leading-snug">{title}</p>
          <div className="leading-relaxed opacity-95">{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0 sm:ml-4">{action}</div>}
    </div>
  );
}
