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
            className={`relative flex flex-col items-start overflow-hidden rounded-lg border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C07D]/60 disabled:cursor-not-allowed disabled:opacity-60 ${
              selected
                ? 'border-[#E2C07D] bg-[#E2C07D]/[0.08]'
                : 'border-[#27272E] bg-[#111115] hover:border-[#363640]'
            }`}
          >
            {selected && (
              <motion.span
                layoutId="reg-type-top-bar"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-x-0 top-0 h-0.5 bg-[#E2C07D]"
              />
            )}

            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 ${selected ? 'text-[#E2C07D]' : 'text-[#9A9AA2]'}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#F4F3EE]">{option.title}</span>
              </div>
              <span
                className={`h-3.5 w-3.5 rounded-full border ${
                  selected
                    ? 'border-[#E2C07D] bg-[#E2C07D]'
                    : 'border-[#363640] bg-transparent'
                }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 font-mono text-xs text-[#E2C07D]">{option.subtitle}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9A9AA2]">{option.detail}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
