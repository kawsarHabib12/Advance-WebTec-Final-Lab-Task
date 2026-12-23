import React from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
}

export function getInputBorderClass(
  touched?: boolean,
  error?: string
): string {
  if (touched && error) {
    return "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/15";
  }
  if (touched && !error) {
    return "border-emerald-400 bg-emerald-50/20 focus:border-emerald-500 focus:ring-emerald-500/15";
  }
  return "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/15";
}

export const baseInputClass =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 outline-none transition-all duration-150 focus:ring-4";

export default function FormField({
  id,
  label,
  error,
  touched,
  children,
}: FormFieldProps) {
  const showError = Boolean(touched && error);

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-slate-600"
      >
        {label}
      </label>
      {children}
      {showError && (
        <p className="text-xs font-medium text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
