export const inputBaseClass = (hasError = false) =>
  `w-full rounded-md border bg-[#0B1220] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:outline-none ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-[#263449] hover:border-[#334766] focus:border-[#38BDF8]'
  }`;
