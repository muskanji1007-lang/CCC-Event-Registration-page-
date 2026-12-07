import React from 'react';
import { motion } from 'framer-motion';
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
      ? 'bg-[#38BDF8] text-[#0B1220] hover:bg-[#7DD3FC] border border-[#38BDF8]'
      : variant === 'secondary'
      ? 'bg-[#151F30] text-[#F1F5F9] hover:bg-[#1B273B] border border-[#263449] hover:border-[#38BDF8]/50'
      : 'bg-transparent text-[#CBD5E1] hover:text-[#F1F5F9] border border-[#263449] hover:border-[#334766]';

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { y: -1 }}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.15 }}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/60 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{loading ? loadingText : children}</span>
    </motion.button>
  );
}
