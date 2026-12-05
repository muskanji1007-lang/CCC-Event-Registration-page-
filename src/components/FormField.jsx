import React from 'react';

export default function FormField({
  id,
  label,
  required = false,
  error = '',
  hint = '',
  children,
  className = '',
}) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint && !error ? `${id}-hint` : undefined;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="flex items-center justify-between text-xs font-medium tracking-wide text-[#D1D5DB]"
        >
          <span>
            {label}
            {required && <span className="ml-1 text-[#B6E36A]">*</span>}
          </span>
        </label>
      )}

      {children}

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-rose-400 break-words">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[#6B7280]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const inputBaseClass = (hasError = false) =>
  `w-full rounded-md border bg-[#101113] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] transition-colors focus:outline-none ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-[#2A2E37] hover:border-[#373C47] focus:border-[#B6E36A]'
  }`;
