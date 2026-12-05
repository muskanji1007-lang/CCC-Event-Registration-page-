import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingButton({
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  loadingText = 'Processing...',
  children,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#B6E36A] text-[#101113] hover:bg-[#C5EC82] border border-[#B6E36A]'
      : variant === 'secondary'
      ? 'bg-[#202329] text-[#F5F5F5] hover:bg-[#2A2E37] border border-[#2A2E37] hover:border-[#373C47]'
      : 'bg-transparent text-[#D1D5DB] hover:text-[#F5F5F5] border border-[#2A2E37] hover:border-[#373C47]';

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6E36A]/60 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
}
