import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Sparkles, Terminal, Ticket, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

const QUICK_CARDS = [
  {
    icon: Users,
    label: 'Eligibility',
    value: '1st Year (2026 Batch)',
    sub: '26-prefix AKGEC student number',
  },
  {
    icon: Sparkles,
    label: 'Team Format',
    value: 'Solo or Team (2)',
    sub: 'Leader + optional teammate',
  },
  {
    icon: Calendar,
    label: 'Date & Venue',
    value: 'To Be Announced',
    sub: 'AKGEC Campus · Schedule TBA',
  },
  {
    icon: Ticket,
    label: 'Entry Fee',
    value: 'Free (₹0)',
    sub: 'Instant pass on verification',
  },
];

const BRIEF_ROWS = [
  { key: 'Organizer', value: `${EVENT_CONFIG.societyName} (${EVENT_CONFIG.societyShort})` },
  { key: 'Institution', value: `${EVENT_CONFIG.collegeShort}, Ghaziabad` },
  { key: 'Event Title', value: EVENT_CONFIG.eventName, accent: true },
  { key: 'Eligibility', value: '1st Year · 2026 Batch' },
  { key: 'Verification', value: '@akgec.ac.in OTP + Turnstile', mono: true },
];

export default function HeroSection({ onOpenRegister, onOpenHighlights }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Top Society Pill */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5 rounded-md border border-[#27272E] bg-[#141418]/90 px-3 py-1.5 font-mono text-xs text-[#F4F3EE]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E2C07D] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E2C07D]" />
          </span>
          <span>
            {EVENT_CONFIG.societyName.toUpperCase()} PRESENTS
          </span>
        </div>

        <span className="rounded-md border border-[#E2C07D]/35 bg-[#E2C07D]/10 px-3 py-1 font-mono text-xs font-medium text-[#E2C07D]">
          {EVENT_CONFIG.eventStatusBadge}
        </span>
      </div>

      {/* Main Framed Cover Container */}
      <motion.div
        whileHover={{ borderColor: 'rgba(226, 192, 125, 0.42)' }}
        transition={{ duration: 0.25 }}
        className="rounded-xl border border-[#27272E] bg-[#141418]/82 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10"
      >
        {/* Container Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272E] pb-5">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#27272E] bg-[#0B0B0D] p-1.5"
            >
              <CccLogo className="h-7 w-7" />
            </motion.div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E2C07D]">
                {EVENT_CONFIG.societyShort} · {EVENT_CONFIG.collegeShort}
              </p>
              <p className="text-sm font-medium text-[#D4D3CE]">
                {EVENT_CONFIG.eventName}
              </p>
            </div>
          </div>

          <span className="rounded-md border border-[#27272E] bg-[#1A1A20] px-3 py-1.5 font-mono text-xs text-[#D4D3CE]">
            100% Free Entry · Batch 2026
          </span>
        </div>

        {/* Main Split inside Cover Container */}
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-5xl lg:leading-[1.08]"
            >
              {EVENT_CONFIG.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#9A9AA2] sm:text-base"
            >
              {EVENT_CONFIG.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 rounded-md border border-[#E2C07D] bg-[#E2C07D] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#EDD29C]"
              >
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenHighlights}
                className="inline-flex items-center rounded-md border border-[#27272E] bg-[#1A1A20] px-5 py-3 text-sm font-medium text-[#F4F3EE] transition-colors hover:border-[#E2C07D]/55 hover:text-[#EDD29C]"
              >
                Event Highlights
              </motion.button>
            </motion.div>
          </div>

          {/* Right Animated Event Brief / Live Status Container */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              whileHover={{ y: -2 }}
              className="rounded-lg border border-[#27272E] bg-[#0B0B0D] p-5"
            >
              <div className="flex items-center justify-between border-b border-[#27272E] pb-3.5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9A9AA2]">
                  <Terminal className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
                  <span>Registration Brief</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E2C07D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E2C07D]" aria-hidden="true" />
                  READY
                </span>
              </div>

              <dl className="mt-3 divide-y divide-[#27272E] text-xs sm:text-sm">
                {BRIEF_ROWS.map((row, idx) => (
                  <motion.div
                    key={row.key}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: 0.2 + idx * 0.05 }}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E77]">
                      {row.key}
                    </dt>
                    <dd
                      className={`text-right ${
                        row.accent
                          ? 'font-mono text-xs font-medium text-[#E2C07D]'
                          : row.mono
                          ? 'font-mono text-xs text-[#D4D3CE]'
                          : 'font-medium text-[#F4F3EE]'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>

              <div className="mt-3 rounded border border-[#27272E] bg-[#141418] px-3 py-2 font-mono text-[11px] text-[#9A9AA2]">
                <span className="text-[#E2C07D]">&gt;</span> Click{' '}
                <span className="text-[#F4F3EE]">Register Now</span> to open the form
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* 4 Compact Quick-Fact Summary Tiles */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.22 + idx * 0.06 }}
              whileHover={{ y: -3, borderColor: 'rgba(226, 192, 125, 0.45)' }}
              className="rounded-lg border border-[#27272E] bg-[#1A1A20]/92 p-4 backdrop-blur-sm transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA2]">
                  {card.label}
                </span>
                <Icon className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F3EE]">{card.value}</p>
              <p className="mt-1 text-xs text-[#9A9AA2]">{card.sub}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
