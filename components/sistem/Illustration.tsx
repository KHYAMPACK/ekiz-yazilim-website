"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Spot illustrations for /sistem-analizi: a soft light tile, an organic orange
 * blob and one hand-drawn black line on top. The line draws itself in.
 */

export type IllustrationName =
  | "start"
  | "sektor"
  | "ekip"
  | "yokluk"
  | "duzen"
  | "araclar"
  | "harcama"
  | "elle"
  | "kagit"
  | "saat"
  | "yogun"
  | "eksik"
  | "dert"
  | "analiz"
  | "ozet"
  | "iletisim"
  | "tamam";

/** Deterministic organic blob: wobbly radii joined with a closed Catmull-Rom curve. */
function blobPath(seed: number, r = 58, cx = 100, cy = 100, points = 7) {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const pts: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 + rand() * 0.3;
    const rr = r * (0.84 + rand() * 0.28);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  const n = pts.length;
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

type Art = {
  seed: number;
  lines: string[];
  blob?: { r?: number; cx?: number; cy?: number };
};

const ART: Record<IllustrationName, Art> = {
  // Three scattered lines merging into one, ending in a single circle.
  start: {
    seed: 3,
    lines: [
      "M34 58 C64 62 90 84 108 100",
      "M28 100 C56 96 84 104 108 100",
      "M34 144 C66 140 90 116 108 100",
      "M108 100 L140 100",
      "M156 84 C166 84 172 92 172 100 C172 110 164 116 156 116 C146 116 140 108 140 100 C140 92 148 84 158 84",
    ],
  },
  sektor: {
    seed: 11,
    lines: [
      "M52 84 L62 62 L140 62 L150 84",
      "M52 84 C60 96 70 96 76 84 C82 96 94 96 100 84 C106 96 118 96 124 84 C130 96 142 96 150 84",
      "M62 96 L62 140 L140 140 L140 96",
      "M90 140 L90 114 L112 114 L112 140",
    ],
  },
  ekip: {
    seed: 21,
    lines: [
      "M70 92 C58 92 58 72 70 72 C82 72 82 92 70 92",
      "M130 92 C118 92 118 72 130 72 C142 72 142 92 130 92",
      "M100 82 C86 82 86 58 100 58 C114 58 114 82 100 82",
      "M48 132 C50 108 90 106 94 126 M106 126 C110 106 150 108 152 132 M76 118 C82 92 118 92 124 118",
    ],
  },
  // An empty chair.
  yokluk: {
    seed: 52,
    lines: [
      "M72 50 C70 80 72 120 72 154",
      "M72 112 L136 110 L136 154",
      "M72 112 C70 104 76 100 84 100 L132 98",
      "M124 64 C132 58 142 58 148 64 M132 50 C138 46 146 46 150 50",
    ],
  },
  duzen: {
    seed: 5,
    lines: [
      "M40 110 C60 60 90 150 110 100 C126 60 70 70 86 110 C100 146 150 120 136 92 C124 66 96 100 122 126 C140 144 160 120 164 108",
    ],
  },
  araclar: {
    seed: 33,
    lines: [
      "M50 70 L92 66 L96 108 L54 112 Z",
      "M84 92 L128 90 L130 132 L86 134 Z",
      "M118 58 L154 62 L150 98 L114 94 Z",
    ],
  },
  harcama: {
    seed: 8,
    lines: [
      "M64 136 C64 126 136 126 136 136 C136 146 64 146 64 136",
      "M64 136 L64 120 M136 136 L136 120 M64 120 C64 110 136 110 136 120 C136 130 64 130 64 120",
      "M72 104 L72 88 M128 104 L128 88 M72 88 C72 78 128 78 128 88 C128 98 72 98 72 104",
      "M100 64 L100 40 M90 50 L100 40 L110 50",
    ],
  },
  elle: {
    seed: 17,
    lines: [
      "M44 80 L150 80 M136 66 L150 80 L136 94",
      "M156 124 L50 124 M64 110 L50 124 L64 138",
    ],
  },
  kagit: {
    seed: 26,
    lines: [
      "M66 44 L120 44 L140 64 L140 156 L66 156 Z",
      "M120 44 L120 64 L140 64",
      "M80 88 L126 88 M80 106 L120 106 M80 124 C90 116 98 132 108 124 C116 118 120 128 126 124",
    ],
  },
  saat: {
    seed: 40,
    lines: [
      "M100 46 C134 46 154 72 154 102 C154 134 128 156 100 156 C68 156 46 132 46 102 C46 70 72 48 102 50",
      "M100 70 L100 104 L124 118",
    ],
  },
  yogun: {
    seed: 13,
    lines: ["M114 36 L70 108 L104 108 L86 166 L136 86 L102 86 L118 36"],
  },
  eksik: {
    seed: 29,
    lines: [
      "M56 60 L144 60 L144 104 C132 98 122 108 128 120 C134 132 144 126 144 126 L144 148 L56 148 Z",
      "M150 112 C162 100 176 118 162 128",
    ],
  },
  dert: {
    seed: 47,
    lines: [
      "M48 64 C48 52 56 46 68 46 L134 46 C146 46 154 54 154 66 L154 108 C154 120 146 126 134 126 L88 126 L62 150 L68 126 C56 126 48 118 48 106 Z",
      "M70 86 C80 74 88 98 98 86 C108 74 116 98 126 86 C130 82 134 82 136 86",
    ],
  },
  analiz: {
    seed: 2,
    lines: [
      "M92 46 C118 46 136 64 136 90 C136 116 116 134 92 134 C66 134 48 116 48 90 C48 64 66 48 94 48",
      "M124 124 L160 160",
      "M70 92 L84 92 L90 78 L100 106 L108 88 L116 88",
    ],
  },
  ozet: {
    seed: 19,
    lines: [
      "M100 74 C116 74 126 86 126 100 C126 116 114 126 100 126 C84 126 74 114 74 100 C74 86 86 76 102 76",
      "M42 54 C58 66 70 78 80 84 M158 52 C144 66 132 78 122 84 M40 148 C56 136 70 124 80 116 M160 150 C144 136 132 124 122 116",
    ],
  },
  iletisim: {
    seed: 36,
    lines: ["M44 66 L156 66 L156 140 L44 140 Z", "M44 66 L100 110 L156 66"],
  },
  tamam: {
    seed: 7,
    lines: ["M50 104 C62 114 74 126 86 142 C104 106 126 78 156 52"],
  },
};

type Props = {
  name: IllustrationName;
  size?: number;
  className?: string;
  /** Paint the tile behind the blob (default true). */
  tile?: boolean;
};

export default function Illustration({
  name,
  size = 160,
  className = "",
  tile = true,
}: Props) {
  const reduce = useReducedMotion();
  const art = ART[name];
  const blob = blobPath(art.seed, art.blob?.r, art.blob?.cx, art.blob?.cy);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
    >
      {tile && <rect width="200" height="200" rx="40" fill="#eeece5" />}
      <motion.path
        d={blob}
        fill="#d97757"
        initial={reduce ? false : { scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "100px 100px" }}
      />
      {art.lines.map((d, i) => (
        <motion.path
          key={`${name}-${i}`}
          d={d}
          stroke="#141413"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.15 + i * 0.18,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      ))}
    </svg>
  );
}
