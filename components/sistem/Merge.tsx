"use client";

import { motion, useReducedMotion } from "motion/react";
import { LogoTile } from "@/components/Logo";

/**
 * Before → after: their scattered pieces drift into one system tile.
 */
export default function Merge({ pieces }: { pieces: string[] }) {
  const reduce = useReducedMotion();
  const items = pieces.slice(0, 8);
  const W = 520;
  const H = 240;
  const cx = W / 2;
  const cy = H / 2;

  return (
    <div
      className="relative mx-auto w-full max-w-[520px]"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      {items.map((label, i) => {
        const a = (i / Math.max(items.length, 1)) * Math.PI * 2 - Math.PI / 2;
        const x = ((cx + Math.cos(a) * 205) / W) * 100;
        const y = ((cy + Math.sin(a) * 95) / H) * 100;
        return (
          <motion.span
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 border-[#141413] bg-white px-3 py-1 text-xs sm:text-sm"
            initial={{ left: `${x}%`, top: `${y}%`, opacity: 1, scale: 1 }}
            animate={
              reduce
                ? { left: `${x}%`, top: `${y}%`, opacity: 0.5 }
                : { left: "50%", top: "50%", opacity: 0, scale: 0.5 }
            }
            transition={{
              delay: 0.9 + i * 0.12,
              duration: 0.9,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            {label}
          </motion.span>
        );
      })}
      <motion.div
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
        initial={reduce ? false : { scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: reduce ? 0 : 1.2 + items.length * 0.12,
          type: "spring",
          stiffness: 260,
          damping: 18,
        }}
      >
        <LogoTile size={64} />
        <span className="rounded-full bg-[#141413] px-3 py-1 text-sm text-white">
          Tek sistem
        </span>
      </motion.div>
    </div>
  );
}
