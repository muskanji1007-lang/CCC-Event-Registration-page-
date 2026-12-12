import React from 'react';

export default function CccLogo({ className = 'h-7 w-7' }) {
  return (
    <img
      src="/ccc-logo.png"
      alt="Cloud Computing Cell (CCC) logo"
      width="400"
      height="400"
      decoding="async"
      className={`object-contain select-none ${className}`}
      draggable="false"
    />
  );
}
