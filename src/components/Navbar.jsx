import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Register', href: '#register' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A2E37] bg-[#101113]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6E36A]/60"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-[#2A2E37] bg-[#181A1E] text-[#F5F5F5] transition-colors group-hover:border-[#B6E36A]/50 group-hover:text-[#B6E36A]">
            <CccLogo className="h-6 w-6" />
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold tracking-tight text-[#F5F5F5]">
              {EVENT_CONFIG.societyShort}
            </span>
            <span className="text-xs text-[#6B7280]">|</span>
            <span className="font-mono text-xs uppercase tracking-widest text-[#9CA3AF]">
              {EVENT_CONFIG.collegeShort}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.slice(0, 2).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#F5F5F5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            className="rounded-md border border-[#B6E36A] bg-[#B6E36A] px-4 py-1.5 text-sm font-semibold text-[#101113] transition-colors hover:bg-[#C5EC82]"
          >
            Register Now
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#2A2E37] bg-[#181A1E] p-2 text-[#D1D5DB] transition-colors hover:border-[#373C47] hover:text-[#F5F5F5] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#2A2E37] bg-[#101113] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  link.href === '#register'
                    ? 'bg-[#B6E36A] text-center font-semibold text-[#101113] hover:bg-[#C5EC82]'
                    : 'text-[#D1D5DB] hover:bg-[#181A1E] hover:text-[#F5F5F5]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
