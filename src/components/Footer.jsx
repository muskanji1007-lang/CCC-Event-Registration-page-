import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2A2E37] bg-[#101113]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-[#2A2E37] bg-[#181A1E] text-[#F5F5F5]">
                <CccLogo className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-[#F5F5F5]">
                {EVENT_CONFIG.societyName} ({EVENT_CONFIG.societyShort})
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF]">
              {EVENT_CONFIG.collegeFull}
            </p>
          </div>

          {/* Coordinators */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
              Coordinators
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#9CA3AF]">
              {EVENT_CONFIG.coordinators.map((coord) => (
                <li key={coord.label} className="flex items-center justify-between gap-4 border-b border-[#2A2E37]/60 pb-1.5 sm:justify-start">
                  <span className="font-medium text-[#D1D5DB]">{coord.label}:</span>
                  <span className="font-mono text-[#9CA3AF]">{coord.contact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
              Connect
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {EVENT_CONFIG.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded border border-[#2A2E37] bg-[#181A1E] px-3 py-1.5 text-xs text-[#D1D5DB] transition-colors hover:border-[#B6E36A]/50 hover:text-[#F5F5F5]"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#2A2E37] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {EVENT_CONFIG.societyShort} — {EVENT_CONFIG.collegeShort}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#6B7280]">
            Think · Develop · Deploy
          </p>
        </div>
      </div>
    </footer>
  );
}
