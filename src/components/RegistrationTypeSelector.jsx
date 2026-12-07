import React from 'react';
import { motion } from 'framer-motion';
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
          <motion.button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            whileHover={disabled ? undefined : { y: -2 }}
            whileTap={disabled ? undefined : { scale: 0.99 }}
            onClick={() => onChange(option.id)}
            className={`relative flex flex-col items-start overflow-hidden rounded-lg border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/60 disabled:cursor-not-allowed disabled:opacity-60 ${
              selected
                ? 'border-[#38BDF8] bg-[#38BDF8]/[0.08]'
                : 'border-[#263449] bg-[#101827] hover:border-[#334766]'
            }`}
          >
            {selected && (
              <motion.span
                layoutId="reg-type-top-bar"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-x-0 top-0 h-0.5 bg-[#38BDF8]"
              />
            )}

            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 ${selected ? 'text-[#38BDF8]' : 'text-[#94A3B8]'}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#F1F5F9]">{option.title}</span>
              </div>
              <span
                className={`h-3.5 w-3.5 rounded-full border ${
                  selected
                    ? 'border-[#38BDF8] bg-[#38BDF8]'
                    : 'border-[#334766] bg-transparent'
                }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 font-mono text-xs text-[#A5F3FC]">{option.subtitle}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{option.detail}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
