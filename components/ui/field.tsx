"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

const baseField =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-blue/60 transition-colors duration-200 hover:border-primary-300 focus:border-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-100 aria-invalid:border-red-400 aria-invalid:ring-red-50";

interface WrapperProps {
  label: string;
  error?: string;
  required?: boolean;
}

function FieldWrapper({
  label,
  error,
  required,
  id,
  children,
}: WrapperProps & { id: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {required && (
          <span className="ml-0.5 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = WrapperProps & InputHTMLAttributes<HTMLInputElement>;

export const TextField = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, required, className, ...props }, ref) => {
    const id = useId();
    return (
      <FieldWrapper label={label} error={error} required={required} id={id}>
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          className={cn(baseField, className)}
          {...props}
        />
      </FieldWrapper>
    );
  }
);
TextField.displayName = "TextField";

type TextareaProps = WrapperProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, required, className, rows = 4, ...props }, ref) => {
    const id = useId();
    return (
      <FieldWrapper label={label} error={error} required={required} id={id}>
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          className={cn(baseField, "resize-y", className)}
          {...props}
        />
      </FieldWrapper>
    );
  }
);
TextareaField.displayName = "TextareaField";

type SelectProps = WrapperProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, required, className, options, placeholder, ...props }, ref) => {
    const id = useId();
    return (
      <FieldWrapper label={label} error={error} required={required} id={id}>
        <select
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          defaultValue=""
          className={cn(baseField, "appearance-none bg-white", className)}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </FieldWrapper>
    );
  }
);
SelectField.displayName = "SelectField";
