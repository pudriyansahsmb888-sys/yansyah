import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import stageBgImage from '../assets/images/luxury_wedding_stage_1784693950997.jpg';

export const RomanticBackground: React.FC = () => {
  // Generate floating petals
  const petals = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${(i * 4.6 + (i % 4) * 5) % 96 + 2}%`,
      size: 14 + (i % 5) * 5, // 14px to 34px
      duration: 11 + (i % 6) * 2.5, // 11s to 26s
      delay: (i * 0.7) % 8,
      rotateStart: (i * 42) % 360,
      rotateEnd: (i * 42 + 210) % 360,
    }));
  }, []);

  // Floating golden sparkles & romantic heart glimmers
  const sparkles = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      left: `${(i * 6.2 + 2) % 96}%`,
      bottom: `${(i * 10 + 5) % 90}%`,
      size: 10 + (i % 4) * 4,
      duration: 5 + (i % 5) * 2,
      delay: (i * 0.6) % 5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Photorealistic Luxury Wedding Stage Photo with Gentle Ken Burns Zoom Motion */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{
          scale: [1, 1.08, 1],
          x: [0, -15, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src={stageBgImage}
          alt="Luxury Wedding Stage Backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 filter brightness-90 contrast-105 blur-[0.5px]"
        />
      </motion.div>

      {/* 2. Rich Luxury Dark Emerald & Gold Lighting Vignette Overlay for Crisp Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08231c]/85 via-[#0d3b2e]/80 to-[#051a14]/90 backdrop-blur-[0.5px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0d3b2e]/40 to-[#03130e]/85" />

      {/* 3. Sweeping Golden Shimmer Light Ray Animation */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
          opacity: [0, 0.4, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 4,
        }}
        className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#e5c158]/20 to-transparent transform -skew-x-12 blur-2xl"
      />

      {/* 4. Ambient Glowing Bokeh Light Orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-[#f8c8dc]/40 via-[#d4af37]/20 to-transparent rounded-full blur-3xl opacity-70"
      />

      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 -right-20 w-[28rem] h-[28rem] bg-gradient-to-bl from-[#e89cb2]/30 via-[#f4c2c2]/25 to-transparent rounded-full blur-3xl opacity-60"
      />

      {/* 5. Falling Rose Petals with Sway & Gentle Rotation */}
      {petals.map((p) => (
        <motion.div
          key={`petal-${p.id}`}
          initial={{
            y: '-10vh',
            x: '0px',
            opacity: 0,
            rotate: p.rotateStart,
          }}
          animate={{
            y: '110vh',
            x: ['0px', '30px', '-30px', '20px', '0px'],
            opacity: [0, 0.85, 0.9, 0.7, 0],
            rotate: p.rotateEnd,
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
          }}
        >
          <svg
            viewBox="0 0 30 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-md opacity-85"
          >
            <path
              d="M15 0C23.2843 0 30 8.9543 30 20C30 31.0457 20 40 15 40C10 40 0 31.0457 0 20C0 8.9543 6.71573 0 15 0Z"
              fill={`url(#petalGrad-${p.id % 3})`}
            />
            <defs>
              <linearGradient
                id={`petalGrad-${p.id % 3}`}
                x1="0"
                y1="0"
                x2="30"
                y2="40"
                gradientUnits="userSpaceOnUse"
              >
                {p.id % 3 === 0 && (
                  <>
                    <stop stopColor="#f8c8dc" stopOpacity="0.95" />
                    <stop offset="0.6" stopColor="#e89cb2" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#d4af37" stopOpacity="0.75" />
                  </>
                )}
                {p.id % 3 === 1 && (
                  <>
                    <stop stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="0.5" stopColor="#f4c2c2" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#e5c158" stopOpacity="0.7" />
                  </>
                )}
                {p.id % 3 === 2 && (
                  <>
                    <stop stopColor="#fdfbf7" stopOpacity="0.95" />
                    <stop offset="0.7" stopColor="#d4af37" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#0d3b2e" stopOpacity="0.4" />
                  </>
                )}
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}

      {/* 6. Floating Sparkles & Golden Stars */}
      {sparkles.map((s) => (
        <motion.div
          key={`sparkle-${s.id}`}
          style={{
            position: 'absolute',
            left: s.left,
            bottom: s.bottom,
          }}
          animate={{
            y: [-15, -45, -15],
            opacity: [0.2, 0.9, 0.2],
            scale: [0.7, 1.3, 0.7],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: 'easeInOut',
          }}
          className="text-[#d4af37] drop-shadow-md"
        >
          {s.id % 2 === 0 ? (
            <svg
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill="#e89cb2"
              className="opacity-80"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill="#e5c158"
              className="opacity-90"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};

