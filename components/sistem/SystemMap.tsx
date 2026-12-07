"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  type Answers,
  labelOf,
  numbersFor,
  shortPaper,
  shortTool,
  tl,
} from "./flow";

/** Counts up to the target whenever it changes. */
function Count({
  value,
  format,
}: {
  value: number;
  format: (n: number) => string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const duration = reduce ? 0 : 700;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = duration ? Math.min(1, (t - start) / duration) : 1;
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(a + (value - a) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce]);

  return <>{format(shown)}</>;
}

type Chip = { key: string; label: string; kind: "tool" | "paper" | "pain" };

/**
 * The "work in the background" panel: a map of the business that fills in as
 * they answer, with running totals.
 */
export default function SystemMap({
  answers,
  compact = false,
}: {
  answers: Answers;
  compact?: boolean;
}) {
  const n = numbersFor(answers);
  const chips: Chip[] = [
    ...n.tools.map((t) => ({
      key: `t-${t}`,
      label: shortTool(t),
      kind: "tool" as const,
    })),
    ...n.paper.map((p) => ({
      key: `p-${p}`,
      label: shortPaper(p),
      kind: "paper" as const,
    })),
  ];
  if (answers.yogun && answers.yogun !== "yok") {
    chips.push({
      key: "pain",
      label: labelOf("yogun", answers.yogun as string),
      kind: "pain",
    });
  }
  const sector = answers.sektor
    ? labelOf("sektor", answers.sektor as string)
    : null;

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-sc-border bg-sc-surface px-4 py-3 text-sm">
        <span className="shrink-0 text-sc-muted">Haritanız</span>
        <span className="shrink-0 font-medium">{chips.length} parça</span>
        {n.monthlySpend !== null && (
          <span className="shrink-0">
            <span className="text-sc-muted">Şu an ödediğiniz </span>
            <span className="font-medium">
              <Count value={n.monthlySpend} format={tl} />
            </span>
            <span className="text-sc-muted">/ay</span>
          </span>
        )}
        {n.weeklyHours !== null && (
          <span className="shrink-0">
            <span className="text-sc-muted">Elle iş </span>
            <span className="font-medium">~{n.weeklyHours} saat</span>
            <span className="text-sc-muted">/hafta</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-sc-border bg-sc-surface p-6">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-medium">İşletmenizin haritası</p>
        {sector && <p className="truncate text-sm text-sc-muted">{sector}</p>}
      </div>

      <div className="relative mt-5 min-h-[180px] rounded-2xl bg-sc-surface-2 p-4">
        {chips.length === 0 ? (
          <p className="pt-14 text-center text-sm text-sc-muted">
            Cevapladıkça burada oluşacak.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            <AnimatePresence initial={false}>
              {chips.map((c) => (
                <motion.li
                  key={c.key}
                  layout
                  initial={{ opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className={
                    c.kind === "tool"
                      ? "rounded-full border-2 border-[#141413] bg-white px-3 py-1 text-sm"
                      : c.kind === "paper"
                        ? "rounded-full border-2 border-dashed border-[#141413]/60 px-3 py-1 text-sm"
                        : "rounded-full bg-[#d97757] px-3 py-1 text-sm text-white"
                  }
                >
                  {c.label}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {n.manual.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 flex items-center gap-2 text-sm text-sc-muted"
          >
            <svg width="38" height="12" viewBox="0 0 38 12" aria-hidden="true">
              <path
                d="M2 6 C8 1 12 11 19 6 C26 1 30 11 36 6"
                stroke="#d97757"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            {n.manual.length} yerde veri elle taşınıyor
          </motion.p>
        )}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-sc-surface-2 p-4">
          <dt className="text-xs text-sc-muted">
            Şu an programlara ödediğiniz (ay)
          </dt>
          <dd className="mt-1 text-xl font-medium">
            {n.monthlySpend !== null ? (
              <Count value={n.monthlySpend} format={(v) => `~${tl(v)}`} />
            ) : (
              "—"
            )}
          </dd>
        </div>
        <div className="rounded-2xl bg-sc-surface-2 p-4">
          <dt className="text-xs text-sc-muted">Haftalık elle iş</dt>
          <dd className="mt-1 text-xl font-medium">
            {n.weeklyHours !== null ? (
              <Count value={n.weeklyHours} format={(v) => `~${v} saat`} />
            ) : (
              "—"
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
