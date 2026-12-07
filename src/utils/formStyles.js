export const inputBaseClass = (hasError = false) =>
  `w-full rounded-md border bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder-[#6E6E77] transition-colors focus:outline-none ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-[#27272E] hover:border-[#363640] focus:border-[#E2C07D]'
  }`;
