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
      ? 'bg-[#E2C07D] text-[#0B0B0D] hover:bg-[#EDD29C] border border-[#E2C07D]'
      : variant === 'secondary'
      ? 'bg-[#1A1A20] text-[#F4F3EE] hover:bg-[#222229] border border-[#27272E] hover:border-[#E2C07D]/55'
      : 'bg-transparent text-[#D4D3CE] hover:text-[#F4F3EE] border border-[#27272E] hover:border-[#363640]';

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { y: -1 }}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.15 }}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]/60 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{loading ? loadingText : children}</span>
    </motion.button>
  );
}
