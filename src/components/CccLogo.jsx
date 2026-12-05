import React from 'react';

export default function CccLogo({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
      >
        <path d="M 46 21 A 15 15 0 1 0 47 44" />
        <path d="M 79 34 A 15 15 0 1 0 79 58" />
        <path d="M 52 55 A 16 16 0 1 0 54 80" />
      </g>
    </svg>
  );
}
