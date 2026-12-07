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
          className="flex items-center justify-between text-xs font-medium tracking-wide text-[#CBD5E1]"
        >
          <span>
            {label}
            {required && <span className="ml-1 text-[#38BDF8]">*</span>}
          </span>
        </label>
      )}

      {children}

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-rose-400 break-words">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[#94A3B8]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
