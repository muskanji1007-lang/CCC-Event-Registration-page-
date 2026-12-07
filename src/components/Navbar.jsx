import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Menu, Receipt, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

const NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'highlights', label: 'Highlights' },
];

export default function Navbar({ activeView, onNavigate, onOpenReceipt }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectView = (view) => {
    setMobileOpen(false);
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272E] bg-[#111115]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelectView('home')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]/60"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#27272E] bg-[#1A1A20] p-1 transition-all duration-200 group-hover:rotate-12 group-hover:border-[#E2C07D]/60">
            <CccLogo className="h-6 w-6" />
          </span>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#F4F3EE]">
                {EVENT_CONFIG.societyShort}
              </span>
              <span className="text-xs text-[#6E6E77]">|</span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#E2C07D]">
                {EVENT_CONFIG.collegeShort}
              </span>
            </div>
            <p className="hidden text-[11px] text-[#9A9AA2] sm:block">
              {EVENT_CONFIG.societyName}
            </p>
          </div>
        </button>

        {/* Center View Switcher (Desktop) */}
        <nav
          className="hidden items-center gap-1 rounded-lg border border-[#27272E] bg-[#0B0B0D] p-1 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectView(tab.id)}
                className={`relative rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-[#0B0B0D]' : 'text-[#9A9AA2] hover:text-[#F4F3EE]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#E2C07D]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenReceipt}
            className="hidden items-center gap-1.5 rounded-md border border-[#27272E] bg-[#1A1A20] px-3 py-1.5 font-mono text-xs text-[#D4D3CE] transition-colors hover:border-[#E2C07D]/55 hover:text-[#F4F3EE] sm:inline-flex"
          >
            <Receipt className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
            <span>Receipt</span>
          </button>

          {activeView === 'register' ? (
            <button
              type="button"
              onClick={() => handleSelectView('home')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#27272E] bg-[#1A1A20] px-3.5 py-1.5 text-xs font-semibold text-[#F4F3EE] transition-colors hover:border-[#E2C07D]/55"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
              <span>Home</span>
            </button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectView('register')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E2C07D] bg-[#E2C07D] px-3.5 py-1.5 text-xs font-semibold text-[#0B0B0D] transition-colors hover:bg-[#EDD29C] sm:px-4 sm:text-sm"
            >
              <span>Register Now</span>
            </motion.button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#27272E] bg-[#1A1A20] p-2 text-[#D4D3CE] transition-colors hover:border-[#E2C07D]/55 hover:text-[#F4F3EE] md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#27272E] bg-[#111115] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectView(tab.id)}
                className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                  activeView === tab.id
                    ? 'border border-[#E2C07D]/40 bg-[#E2C07D]/10 text-[#E2C07D]'
                    : 'text-[#D4D3CE] hover:bg-[#1A1A20] hover:text-[#F4F3EE]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReceipt();
              }}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-[#D4D3CE] hover:bg-[#1A1A20] hover:text-[#F4F3EE]"
            >
              <Receipt className="h-4 w-4 text-[#E2C07D]" aria-hidden="true" />
              <span>Check Existing Receipt</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('register')}
              className="mt-1 rounded-md bg-[#E2C07D] px-3 py-2.5 text-center text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#EDD29C]"
            >
              Register Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
