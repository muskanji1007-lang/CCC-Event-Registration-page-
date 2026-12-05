import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="editorial-grid-bg relative border-b border-[#2A2E37] bg-[#101113]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded border border-[#2A2E37] bg-[#181A1E] px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#F5F5F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B6E36A]" aria-hidden="true" />
                {EVENT_CONFIG.societyShort} | {EVENT_CONFIG.collegeShort}
              </span>
              <span className="rounded border border-[#B6E36A]/30 bg-[#B6E36A]/10 px-3 py-1 font-mono text-xs text-[#B6E36A]">
                {EVENT_CONFIG.eventName}
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {EVENT_CONFIG.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {EVENT_CONFIG.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#register"
                className="inline-flex items-center gap-2 rounded-md border border-[#B6E36A] bg-[#B6E36A] px-5 py-3 text-sm font-semibold text-[#101113] transition-colors hover:bg-[#C5EC82]"
              >
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#highlights"
                className="inline-flex items-center rounded-md border border-[#2A2E37] bg-[#181A1E] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#373C47] hover:bg-[#202329]"
              >
                View Event Info
              </a>
            </div>
          </div>

          {/* Right technical briefing panel */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#2A2E37] bg-[#181A1E] p-6">
              <div className="flex items-center justify-between border-b border-[#2A2E37] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                  <Terminal className="h-3.5 w-3.5 text-[#B6E36A]" aria-hidden="true" />
                  <span>Event Brief</span>
                </div>
                <span className="font-mono text-[11px] text-[#B6E36A]">
                  {EVENT_CONFIG.eventStatusBadge}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#2A2E37] text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Organizer
                  </dt>
                  <dd className="text-right font-medium text-[#F5F5F5]">
                    {EVENT_CONFIG.societyName} ({EVENT_CONFIG.societyShort})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Institution
                  </dt>
                  <dd className="text-right font-medium text-[#F5F5F5]">
                    {EVENT_CONFIG.collegeShort}, Ghaziabad
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Event Name
                  </dt>
                  <dd className="text-right font-mono text-xs text-[#B6E36A]">
                    {EVENT_CONFIG.eventName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Participation
                  </dt>
                  <dd className="text-right font-medium text-[#F5F5F5]">
                    Solo or Team (2 Members)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Verification
                  </dt>
                  <dd className="text-right font-mono text-xs text-[#9CA3AF]">
                    @akgec.ac.in OTP
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    Entry Fee
                  </dt>
                  <dd className="text-right font-semibold text-[#B6E36A]">
                    Free
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
