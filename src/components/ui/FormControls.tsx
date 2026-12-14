import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/utils';

export interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[#1f2623] dark:text-[#f2efe7]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#b91c1c] dark:text-[#f87171]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-[#b91c1c] dark:text-[#fca5a5]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const CONTROL_BASE_CLASSES =
  'w-full rounded-[4px] border border-[#a9bdae] bg-white px-3 py-2 text-sm text-[#1f2623] placeholder:text-[#6b7871] transition-colors focus:border-[#245b50] focus:outline-none disabled:bg-[#ede7da] disabled:text-[#55635d] disabled:cursor-not-allowed dark:border-[#374a42] dark:bg-[#111815] dark:text-[#f2efe7] dark:placeholder:text-[#7f9486] dark:focus:border-[#66c4af] dark:disabled:bg-[#1f2b26] dark:disabled:text-[#7f9486]';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({ hasError = false, className, ...props }: TextInputProps) {
  return (
    <input
      className={cn(
        CONTROL_BASE_CLASSES,
        'h-10',
        hasError &&
          'border-[#b91c1c] focus:border-[#b91c1c] dark:border-[#e04848] dark:focus:border-[#e04848]',
        className
      )}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
  hasError?: boolean;
}

export function SelectInput({
  options,
  placeholder,
  hasError = false,
  className,
  ...props
}: SelectInputProps) {
  return (
    <select
      className={cn(
        CONTROL_BASE_CLASSES,
        'h-10',
        hasError &&
          'border-[#b91c1c] focus:border-[#b91c1c] dark:border-[#e04848] dark:focus:border-[#e04848]',
        className
      )}
      aria-invalid={hasError || undefined}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextArea({
  hasError = false,
  className,
  rows = 4,
  ...props
}: TextAreaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        CONTROL_BASE_CLASSES,
        'py-2.5',
        hasError &&
          'border-[#b91c1c] focus:border-[#b91c1c] dark:border-[#e04848] dark:focus:border-[#e04848]',
        className
      )}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}
