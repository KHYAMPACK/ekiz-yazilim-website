"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import Illustration from "./Illustration";

const STEP_MS = 650;

/**
 * A short "we're working on it" screen. Ticks through lines computed from the
 * visitor's answers, then moves on by itself.
 */
export default function Interlude({
  lines,
  onDone,
}: {
  lines: string[];
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done >= lines.length) {
      const t = window.setTimeout(onDone, reduce ? 300 : 700);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => setDone((d) => d + 1),
      reduce ? 120 : STEP_MS,
    );
    return () => window.clearTimeout(t);
  }, [done, lines.length, onDone, reduce]);

  return (
    <div
      className="flex flex-col items-center text-center"
      role="status"
      aria-live="polite"
    >
      <Illustration name="analiz" size={140} />
      <h2 className="sc-h3 mt-8">Cevaplarınızı inceliyoruz</h2>
      <ul className="mt-6 w-full max-w-sm space-y-3 text-left">
        {lines.map((line, i) => {
          const state = i < done ? "done" : i === done ? "active" : "waiting";
          return (
            <motion.li
              key={line}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: state === "waiting" ? 0.35 : 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 text-[0.95rem]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                {state === "done" ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="10" fill="#d97757" />
                    <path
                      d="M5.5 10.5 L8.5 13.5 L14.5 7"
                      stroke="#fff"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : state === "active" ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#d97757] border-t-transparent" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-sc-border" />
                )}
              </span>
              <span>{line}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
