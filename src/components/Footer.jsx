import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#27272E] bg-[#111115]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-[#27272E] bg-[#1A1A20] p-1">
                <CccLogo className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-[#F4F3EE]">
                {EVENT_CONFIG.societyName} ({EVENT_CONFIG.societyShort})
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9A9AA2]">
              {EVENT_CONFIG.collegeFull}
            </p>
          </div>

          {/* Coordinators */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#D4D3CE]">
              Coordinators
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#9A9AA2]">
              {EVENT_CONFIG.coordinators.map((coord) => (
                <li
                  key={coord.label}
                  className="flex items-center justify-between gap-4 border-b border-[#27272E]/70 pb-1.5 sm:justify-start"
                >
                  <span className="font-medium text-[#F4F3EE]">{coord.label}:</span>
                  <span className="font-mono text-[#9A9AA2]">{coord.contact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#D4D3CE]">
              Connect
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {EVENT_CONFIG.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded border border-[#27272E] bg-[#1A1A20] px-3 py-1.5 text-xs text-[#D4D3CE] transition-colors hover:border-[#E2C07D]/55 hover:text-[#F4F3EE]"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#27272E] pt-5 text-xs text-[#9A9AA2] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {EVENT_CONFIG.societyShort} — {EVENT_CONFIG.collegeShort}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#E2C07D]">
            Think · Develop · Deploy
          </p>
        </div>
      </div>
    </footer>
  );
}
