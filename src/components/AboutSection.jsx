import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function AboutSection({ onBackHome, onOpenRegister }) {
  const { about } = EVENT_CONFIG;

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
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E2C07D]">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F4F3EE] sm:text-3xl">
              {about.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D4D3CE] sm:text-base">
              {about.lead}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#9A9AA2] sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 grid gap-4 pt-2 sm:grid-cols-3">
              {about.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.08 + idx * 0.06 }}
                  whileHover={{ y: -3, borderColor: 'rgba(226, 192, 125, 0.45)' }}
                  className="rounded-lg border border-[#27272E] bg-[#1A1A20] p-5 transition-colors"
                >
                  <span className="font-mono text-xs font-medium text-[#E2C07D]">
                    {pillar.code}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold text-[#F4F3EE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9A9AA2]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272E] pt-6">
          <p className="text-xs text-[#9A9AA2]">
            Open to 1st-year (2026 batch) AKGEC students.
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
