import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function CccBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = null;
    let width = 0;
    let height = 0;

    // Angle matching the top-left -> bottom-right diagonal streaks (~24 deg)
    const ANGLE = (24 * Math.PI) / 180;
    const VX = Math.cos(ANGLE);
    const VY = Math.sin(ANGLE);

    const createMeteor = (randomStart = false) => {
      const length = 75 + Math.random() * 115;
      const speed = 2.4 + Math.random() * 3.0;
      const isWarm = Math.random() < 0.25;
      const alpha = 0.28 + Math.random() * 0.45;

      // Spawn along top edge or left edge so trails cover full viewport diagonally
      let x;
      let y;
      if (randomStart) {
        x = Math.random() * (width + 200) - 150;
        y = Math.random() * (height + 150) - 100;
      } else if (Math.random() < 0.65) {
        x = Math.random() * width - 120;
        y = -40 - Math.random() * 140;
      } else {
        x = -40 - Math.random() * 140;
        y = Math.random() * (height * 0.7);
      }

      return {
        x,
        y,
        length,
        speed,
        alpha,
        isWarm,
        thickness: 0.9 + Math.random() * 0.8,
      };
    };

    const createStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.1,
      baseAlpha: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.012 + Math.random() * 0.02,
      isWarm: Math.random() < 0.2,
    });

    let meteors = [];
    let stars = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const meteorCount = width < 640 ? 12 : 22;
      const starCount = width < 640 ? 28 : 48;

      meteors = Array.from({ length: meteorCount }, () => createMeteor(true));
      stars = Array.from({ length: starCount }, () => createStar());
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle twinkling background stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.phase += s.twinkleSpeed;
        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.15;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isWarm
          ? `rgba(226, 192, 125, ${Math.max(0.05, alpha)})`
          : `rgba(244, 243, 238, ${Math.max(0.05, alpha)})`;
        ctx.fill();
      }

      // 2. Diagonal shooting-star streaks (top-left -> bottom-right)
      for (let i = 0; i < meteors.length; i += 1) {
        const m = meteors[i];

        if (!prefersReducedMotion) {
          m.x += VX * m.speed;
          m.y += VY * m.speed;
        }

        const tailX = m.x - VX * m.length;
        const tailY = m.y - VY * m.length;

        const gradient = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        if (m.isWarm) {
          gradient.addColorStop(0, 'rgba(226, 192, 125, 0)');
          gradient.addColorStop(0.7, `rgba(226, 192, 125, ${m.alpha * 0.45})`);
          gradient.addColorStop(1, `rgba(244, 243, 238, ${m.alpha})`);
        } else {
          gradient.addColorStop(0, 'rgba(244, 243, 238, 0)');
          gradient.addColorStop(0.65, `rgba(244, 243, 238, ${m.alpha * 0.4})`);
          gradient.addColorStop(1, `rgba(255, 255, 255, ${m.alpha})`);
        }

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = m.thickness;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Bright pinpoint meteor head
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.thickness * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, m.alpha + 0.25)})`;
        ctx.fill();

        if (m.x - m.length > width + 80 || m.y - m.length > height + 80) {
          meteors[i] = createMeteor(false);
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Falling shooting stars & ambient starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Concentric rotating orbits + centered CCC emblem */}
      <div className="relative flex h-[380px] w-[380px] items-center justify-center sm:h-[560px] sm:w-[560px] lg:h-[680px] lg:w-[680px]">
        {/* Outer Orbit Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#F4F3EE]/[0.11]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#F4F3EE]/70 shadow-[0_0_10px_rgba(244,243,238,0.55)]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E2C07D]/65" />
        </motion.div>

        {/* Middle Orbit Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-12 rounded-full border border-[#F4F3EE]/[0.13] sm:inset-16 lg:inset-20"
        >
          <span className="absolute left-1/2 -top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#E2C07D]/85 shadow-[0_0_10px_rgba(226,192,125,0.65)]" />
        </motion.div>

        {/* Inner Orbit Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-24 rounded-full border border-dashed border-[#E2C07D]/[0.20] sm:inset-32 lg:inset-40"
        >
          <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#F4F3EE]/80" />
        </motion.div>

        {/* Breathing Official CCC Logo Watermark */}
        <motion.img
          src="/ccc-logo.png"
          alt=""
          width="400"
          height="400"
          decoding="async"
          draggable="false"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.12, 0.19, 0.12],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-36 w-36 select-none object-contain sm:h-48 sm:w-48 lg:h-56 lg:w-56"
        />
      </div>
    </div>
  );
}
