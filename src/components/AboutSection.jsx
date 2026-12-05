import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function AboutSection() {
  const { about } = EVENT_CONFIG;

  return (
    <section id="about" className="border-b border-[#2A2E37] bg-[#181A1E]/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B6E36A]">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
              {about.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
              {about.lead}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 grid gap-4 pt-4 sm:grid-cols-3">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-lg border border-[#2A2E37] bg-[#1C1F24] p-5 transition-colors hover:border-[#373C47]"
                >
                  <span className="font-mono text-xs font-medium text-[#B6E36A]">
                    {pillar.code}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold text-[#F5F5F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
