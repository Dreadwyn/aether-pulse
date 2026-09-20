"use client";

import { motion } from "framer-motion";

/**
 * Фирменная визуализация: орбитальный пульс вместо стокового дашборда.
 * Чисто CSS/SVG — покупателю не нужны картинки.
 */
export function PulseOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <div className="absolute inset-8 rounded-full bg-aurora/25 blur-3xl" />
      <div className="absolute inset-16 rounded-full bg-pulse/20 blur-3xl" />

      <div className="absolute inset-0 animate-float">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute inset-[12%] rounded-full border border-aurora/25"
            style={{
              animation: "pulse-ring 3.4s ease-out infinite",
              animationDelay: `${i * 1.1}s`,
            }}
          />
        ))}

        <svg viewBox="0 0 400 400" className="relative h-full w-full">
          <defs>
            <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B6CFF" />
              <stop offset="50%" stopColor="#3EE0C8" />
              <stop offset="100%" stopColor="#FF8A5B" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="118"
            fill="none"
            stroke="url(#orbit)"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <circle
            cx="200"
            cy="200"
            r="78"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.15"
          />
          <motion.circle
            cx="200"
            cy="82"
            r="7"
            fill="#3EE0C8"
            animate={{ rotate: 360 }}
            style={{ originX: "200px", originY: "200px" }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <motion.g
            animate={{ rotate: -360 }}
            style={{ originX: "200px", originY: "200px" }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="318" cy="200" r="5" fill="#8B6CFF" />
            <circle cx="82" cy="200" r="4" fill="#FF8A5B" />
          </motion.g>
          <circle cx="200" cy="200" r="36" fill="#0E0E16" />
          <circle cx="200" cy="200" r="18" fill="#3EE0C8" className="opacity-90" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute left-0 top-[18%] max-w-[150px] rounded-2xl glass px-3 py-2 text-xs shadow-glass"
      >
        <p className="text-[var(--muted)]">Удар · активация</p>
        <p className="font-medium">−11% D1 · гипотеза готова</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-[16%] right-0 max-w-[160px] rounded-2xl glass px-3 py-2 text-xs shadow-glass"
      >
        <p className="text-[var(--muted)]">Орбита · биллинг</p>
        <p className="font-medium">Задача → Linear · Maya K.</p>
      </motion.div>
    </div>
  );
}
