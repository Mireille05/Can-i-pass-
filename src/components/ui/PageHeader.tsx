import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-4 border-b border-[#c7d2ca] pb-5 md:flex-row md:items-end md:justify-between dark:border-[#374a42]',
        className
      )}
    >
      <div className="min-w-0 space-y-1.5">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
            {eyebrow}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-display text-2xl font-bold leading-tight text-[#1f2623] sm:text-3xl dark:text-[#f2efe7]">
            {title}
          </h1>
          {meta}
        </div>
        {description && (
          <p className="max-w-3xl text-sm leading-relaxed text-[#303a36] sm:text-base dark:text-[#d5dfd8]">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </header>
  );
}
