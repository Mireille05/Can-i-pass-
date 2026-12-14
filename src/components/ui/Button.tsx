import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/utils';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'outline'
  | 'ghost'
  | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

export type ButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

export type ButtonLinkProps = BaseButtonProps &
  Omit<LinkProps, 'children'>;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#245b50] text-white border border-[#245b50] hover:bg-[#1b473e] hover:border-[#1b473e] active:bg-[#14362f] dark:bg-[#2e7667] dark:border-[#2e7667] dark:hover:bg-[#388b7a] dark:hover:border-[#388b7a]',
  secondary:
    'bg-[#303a36] text-white border border-[#303a36] hover:bg-[#252d2a] hover:border-[#252d2a] dark:bg-[#26342e] dark:border-[#374a42] dark:text-[#f2efe7] dark:hover:bg-[#30423a]',
  accent:
    'bg-[#c76d50] text-white border border-[#c76d50] hover:bg-[#b25c40] hover:border-[#b25c40] dark:bg-[#d67b5e] dark:border-[#d67b5e] dark:text-[#111815] dark:font-semibold dark:hover:bg-[#e08b70]',
  outline:
    'bg-white text-[#1f2623] border border-[#a9bdae] hover:bg-[#faf8f3] hover:border-[#6f8a77] dark:bg-[#18221e] dark:text-[#f2efe7] dark:border-[#374a42] dark:hover:bg-[#1f2b26] dark:hover:border-[#4b6358]',
  ghost:
    'bg-transparent text-[#303a36] border border-transparent hover:bg-[#e6ede8] hover:text-[#1f2623] dark:text-[#d5dfd8] dark:hover:bg-[#24352f] dark:hover:text-white',
  danger:
    'bg-[#b91c1c] text-white border border-[#b91c1c] hover:bg-[#991b1b] hover:border-[#991b1b] dark:bg-[#c83333] dark:border-[#c83333] dark:hover:bg-[#dc4444]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2.5',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center font-medium rounded-[4px] transition-colors duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed';

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </Link>
  );
}
