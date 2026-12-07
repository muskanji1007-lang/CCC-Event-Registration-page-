import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function EventHighlights({ onBackHome, onOpenRegister }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9A9AA2] transition-colors hover:text-[#E2C07D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="rounded-xl border border-[#27272E] bg-[#141418]/92 p-6 shadow-xl backdrop-blur-sm sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#27272E] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#E2C07D]">
              Event Highlights &amp; Information
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F3EE] sm:text-3xl">
              Key Details at a Glance
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9A9AA2] sm:text-sm">
            Final schedule and venue slots marked TBA will be updated once announced by{' '}
            {EVENT_CONFIG.societyShort}, {EVENT_CONFIG.collegeShort}.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_CONFIG.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 + idx * 0.05 }}
              whileHover={{ y: -3, borderColor: 'rgba(226, 192, 125, 0.45)' }}
              className="flex flex-col justify-between rounded-lg border border-[#27272E] bg-[#1A1A20] p-6 transition-colors"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#E2C07D]">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-[#F4F3EE]">
                  {item.value}
                </p>
              </div>
              <p className="mt-4 border-t border-[#27272E] pt-3 text-xs text-[#9A9AA2]">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272E] pt-6">
          <p className="text-xs text-[#9A9AA2]">
            Ready to participate Solo or as a 2-member Team?
          </p>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenRegister}
            className="inline-flex items-center gap-2 rounded-md border border-[#E2C07D] bg-[#E2C07D] px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#EDD29C]"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
