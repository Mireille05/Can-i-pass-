import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface CardProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}

export function Card({ children, className, padded = false }: CardProps) {
  return (
    <section
      className={cn(
        'rounded-[6px] border border-[#c7d2ca] bg-white shadow-[var(--shadow-xs)] dark:border-[#374a42] dark:bg-[#18221e]',
        padded && 'p-5',
        className
      )}
    >
      {children}
    </section>
  );
}

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 border-b border-[#e2e6e0] bg-[#faf8f3] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#2a3933] dark:bg-[#1f2b26]',
        className
      )}
    >
      <div>
        <h2 className="text-base font-semibold text-[#1f2623] dark:text-[#f2efe7]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-sm text-[#55635d] dark:text-[#9eb3a5]">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className }: CardBodyProps) {
  return <div className={cn('p-5', className)}>{children}</div>;
}
