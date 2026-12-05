export const inputBaseClass = (hasError = false) =>
  `w-full rounded-md border bg-[#101113] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] transition-colors focus:outline-none ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-[#2A2E37] hover:border-[#373C47] focus:border-[#B6E36A]'
  }`;
