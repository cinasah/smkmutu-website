"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

/* Sistem navy/gold: radius 10px, teks 15px navy — resep input di
   SPMB.dc.html (`border-radius:10px; padding:13px 14px; font-size:15px`).
   Warna garisnya TIDAK diambil dari desain: #D6DCEC hanya 1,3:1 di atas
   putih dan gagal aturan kontras non-teks 3:1 (WCAG 1.4.11) untuk batas
   kontrol interaktif. `slate-blue/70` = 3,54:1 — bentuk desain dengan
   kontras yang lolos. (Catatan lama di sini mengklaim `primary-200`
   memenuhi 3:1; #CBDAF1 sebenarnya hanya ~1,4:1, jadi klaim itu keliru dan
   tidak dibawa serta.) */
const baseField =
  "w-full rounded-[10px] border border-slate-blue/70 bg-white px-3.5 py-3.5 text-[15px] text-primary-800 placeholder:text-slate-blue/60 transition-colors duration-200 hover:border-primary-900 focus:border-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-800/10 aria-invalid:border-danger aria-invalid:ring-danger/10";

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
      <label
        htmlFor={id}
        className="block text-[13.5px] font-bold text-slate-blue"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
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
