import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function EventHighlights() {
  return (
    <section id="highlights" className="border-b border-[#2A2E37] bg-[#101113]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2A2E37] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#B6E36A]">
              02 // EVENT HIGHLIGHTS &amp; INFORMATION
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Key Details at a Glance
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
            Final schedule and venue slots marked TBA will be updated once announced by{' '}
            {EVENT_CONFIG.societyShort}, {EVENT_CONFIG.collegeShort}.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_CONFIG.highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-lg border border-[#2A2E37] bg-[#1C1F24] p-6 transition-colors hover:border-[#373C47]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  {item.value}
                </p>
              </div>
              <p className="mt-4 border-t border-[#2A2E37] pt-3 text-xs text-[#9CA3AF]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
