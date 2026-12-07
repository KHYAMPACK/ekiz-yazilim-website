"use client";

import { motion, useReducedMotion } from "motion/react";
import { LOGO_PATHS } from "@/components/logoPaths";

export type Piece = { label: string; kind: "tool" | "paper" };

const MAX = 7;
const W = 380;
const ROW = 40;
const CHIP_H = 30;
const TILE = 72;
const TILE_X = W - TILE - 14;

/** Rough chip width for the label (Space Grotesk at 13px). */
const chipWidth = (label: string) =>
  Math.min(170, Math.round(label.length * 8.2 + 28));

/**
 * Before → after: their current programs and paper work on the left, each
 * drawing a hand-drawn line into one system tile on the right. Stays on screen.
 */
export default function Merge({ pieces }: { pieces: Piece[] }) {
  const reduce = useReducedMotion();
  const shown = pieces.slice(0, MAX);
  const extra = pieces.length - shown.length;
  const rows: Piece[] =
    extra > 0 ? [...shown, { label: `+${extra} daha`, kind: "tool" }] : shown;

  const H = Math.max(160, rows.length * ROW + 16);
  const cy = H / 2;
  const top = (H - rows.length * ROW) / 2 + (ROW - CHIP_H) / 2;
  const inX = TILE_X - 6; // where every line lands

  const chipDelay = (i: number) => (reduce ? 0 : 0.15 + i * 0.08);
  const lineDelay = (i: number) =>
    reduce ? 0 : 0.5 + rows.length * 0.08 + i * 0.07;
  const tileDelay = reduce ? 0 : 0.9 + rows.length * 0.15;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mx-auto block w-full max-w-[460px]"
      role="img"
      aria-label={`${pieces.map((p) => p.label).join(", ")} tek sistemde birleşiyor`}
    >
      {rows.map((p, i) => {
        const y = top + i * ROW;
        const w = chipWidth(p.label);
        const sx = 8 + w;
        const sy = y + CHIP_H / 2;
        // Soft S-curve into the tile, with a little hand-drawn wobble.
        const ty = cy + (sy - cy) * 0.18;
        const mx = sx + (inX - sx) * 0.55;
        const wob = (i % 2 === 0 ? 1 : -1) * 4;
        const d = `M${sx + 4} ${sy} C${mx} ${sy + wob} ${mx - 10} ${ty - wob} ${inX} ${ty}`;
        return (
          <g key={p.label}>
            <motion.path
              d={d}
              fill="none"
              stroke="#141413"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeDasharray={p.kind === "paper" ? "1 6" : undefined}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                delay: lineDelay(i),
                duration: 0.7,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
            <motion.g
              initial={reduce ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: chipDelay(i), duration: 0.35 }}
            >
              <rect
                x={8}
                y={y}
                width={w}
                height={CHIP_H}
                rx={CHIP_H / 2}
                fill="#fff"
                stroke="#141413"
                strokeWidth={p.kind === "paper" ? 1.6 : 2}
                strokeDasharray={p.kind === "paper" ? "5 4" : undefined}
              />
              <text
                x={8 + w / 2}
                y={y + CHIP_H / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={14.5}
                fill="#141413"
              >
                {p.label}
              </text>
            </motion.g>
          </g>
        );
      })}

      <motion.g
        initial={reduce ? false : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: tileDelay,
          type: "spring",
          stiffness: 260,
          damping: 16,
        }}
        style={{ transformOrigin: `${TILE_X + TILE / 2}px ${cy}px` }}
      >
        <rect
          x={TILE_X}
          y={cy - TILE / 2}
          width={TILE}
          height={TILE}
          rx={19}
          fill="#e58a5c"
        />
        <g
          transform={`translate(${TILE_X + TILE / 2} ${cy}) scale(${(0.58 * TILE) / 100}) translate(-51.8 -50)`}
          fill="#141413"
        >
          <path d={LOGO_PATHS.core} />
        </g>
        <rect
          x={TILE_X - 6}
          y={cy + TILE / 2 + 8}
          width={TILE + 12}
          height={24}
          rx={12}
          fill="#141413"
        />
        <text
          x={TILE_X + TILE / 2}
          y={cy + TILE / 2 + 20}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fill="#fff"
        >
          Tek sistem
        </text>
      </motion.g>
    </svg>
  );
}
