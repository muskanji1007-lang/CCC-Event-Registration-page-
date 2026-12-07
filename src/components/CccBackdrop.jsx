import React from 'react';
import { motion } from 'framer-motion';

export default function CccBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <div className="relative flex h-[480px] w-[480px] items-center justify-center sm:h-[620px] sm:w-[620px]">
        {/* Outer slowly rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#F4F3EE]/[0.08]"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E2C07D]/50" />
        </motion.div>

        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-14 rounded-full border border-dashed border-[#E2C07D]/[0.14] sm:inset-20"
        />

        {/* Breathing official CCC logo watermark */}
        <motion.img
          src="/ccc-logo.png"
          alt=""
          draggable="false"
          animate={{
            scale: [1, 1.045, 1],
            opacity: [0.09, 0.14, 0.09],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-44 w-44 select-none object-contain sm:h-60 sm:w-60"
        />
      </div>
    </div>
  );
}
