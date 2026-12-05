import React from 'react';
import { User, Users } from 'lucide-react';

const OPTIONS = [
  {
    id: 'solo',
    title: 'Solo Registration',
    subtitle: 'Compete individually (1 participant)',
    detail: 'You act as your own Team Leader and verify your official AKGEC email.',
    icon: User,
  },
  {
    id: 'team',
    title: 'Team Registration',
    subtitle: 'Compete as a duo (2 participants)',
    detail: 'Requires 1 Team Leader and 1 Teammate. Both members verify their college email.',
    icon: Users,
  },
];

export default function RegistrationTypeSelector({ value, onChange, disabled = false }) {
  return (
    <div role="radiogroup" aria-label="Registration type" className="grid gap-3 sm:grid-cols-2">
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        const selected = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(option.id)}
            className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6E36A]/60 disabled:cursor-not-allowed disabled:opacity-60 ${
              selected
                ? 'border-[#B6E36A] bg-[#B6E36A]/[0.07]'
                : 'border-[#2A2E37] bg-[#181A1E] hover:border-[#373C47]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 ${selected ? 'text-[#B6E36A]' : 'text-[#9CA3AF]'}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#F5F5F5]">{option.title}</span>
              </div>
              <span
                className={`h-3.5 w-3.5 rounded-full border ${
                  selected
                    ? 'border-[#B6E36A] bg-[#B6E36A]'
                    : 'border-[#373C47] bg-transparent'
                }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 font-mono text-xs text-[#B6E36A]">{option.subtitle}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">{option.detail}</p>
          </button>
        );
      })}
    </div>
  );
}
