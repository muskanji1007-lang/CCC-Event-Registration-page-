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
    <header className="sticky top-0 z-40 border-b border-[#263449] bg-[#101827]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelectView('home')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/60"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#263449] bg-[#151F30] p-1 transition-all duration-200 group-hover:rotate-12 group-hover:border-[#38BDF8]/60">
            <CccLogo className="h-6 w-6" />
          </span>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#F1F5F9]">
                {EVENT_CONFIG.societyShort}
              </span>
              <span className="text-xs text-[#64748B]">|</span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#A5F3FC]">
                {EVENT_CONFIG.collegeShort}
              </span>
            </div>
            <p className="hidden text-[11px] text-[#94A3B8] sm:block">
              {EVENT_CONFIG.societyName}
            </p>
          </div>
        </button>

        {/* Center View Switcher (Desktop) */}
        <nav
          className="hidden items-center gap-1 rounded-lg border border-[#263449] bg-[#0B1220] p-1 md:flex"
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
                  isActive ? 'text-[#0B1220]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#38BDF8]"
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
            className="hidden items-center gap-1.5 rounded-md border border-[#263449] bg-[#151F30] px-3 py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-[#A5F3FC] sm:inline-flex"
          >
            <Receipt className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Receipt</span>
          </button>

          {activeView === 'register' ? (
            <button
              type="button"
              onClick={() => handleSelectView('home')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#263449] bg-[#151F30] px-3.5 py-1.5 text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#38BDF8]/60"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Home</span>
            </button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectView('register')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#38BDF8] bg-[#38BDF8] px-3.5 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC] sm:px-4 sm:text-sm"
            >
              <span>Register Now</span>
            </motion.button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#263449] bg-[#151F30] p-2 text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F1F5F9] md:hidden"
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
          className="border-t border-[#263449] bg-[#101827] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectView(tab.id)}
                className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                  activeView === tab.id
                    ? 'border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]'
                    : 'text-[#CBD5E1] hover:bg-[#151F30] hover:text-[#F1F5F9]'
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
              className="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-[#CBD5E1] hover:bg-[#151F30] hover:text-[#F1F5F9]"
            >
              <Receipt className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>Check Existing Receipt</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('register')}
              className="mt-1 rounded-md bg-[#38BDF8] px-3 py-2.5 text-center text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#7DD3FC]"
            >
              Register Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
