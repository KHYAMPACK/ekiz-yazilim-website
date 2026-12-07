"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { whatsappHref } from "@/lib/site";
import {
  type Answers,
  QUESTIONS,
  type QuestionId,
  findingsFor,
  interludeAfter,
  interludeLines,
  modulesFor,
  numbersFor,
  pathFor,
  shortPaper,
  shortTool,
  tl,
} from "./flow";
import Illustration from "./Illustration";
import Interlude from "./Interlude";
import Merge, { type Piece } from "./Merge";
import SystemMap from "./SystemMap";

type Phase =
  | { kind: "start" }
  | { kind: "q"; id: QuestionId }
  | { kind: "interlude"; which: "araclar" | "is"; next: Phase }
  | { kind: "summary" }
  | { kind: "contact" }
  | { kind: "done"; name: string; channel: string };

const STORE = "ekiz-sistem-analizi";

export default function SistemAnalizi() {
  const [phase, setPhase] = useState<Phase>({ kind: "start" });
  const [answers, setAnswers] = useState<Answers>({});
  const [restored, setRestored] = useState(false);

  // Keep progress across a reload.
  useEffect(() => {
    // Deferred so the first render matches the server.
    const t = window.setTimeout(() => {
      try {
        const raw = sessionStorage.getItem(STORE);
        if (raw) {
          const saved = JSON.parse(raw) as { answers: Answers; phase: Phase };
          if (saved.phase.kind !== "done" && saved.phase.kind !== "interlude") {
            setAnswers(saved.answers);
            setPhase(saved.phase);
          }
        }
      } catch {
        /* ignore */
      }
      setRestored(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      if (phase.kind === "done") sessionStorage.removeItem(STORE);
      else if (phase.kind !== "interlude")
        sessionStorage.setItem(STORE, JSON.stringify({ answers, phase }));
    } catch {
      /* ignore */
    }
  }, [answers, phase, restored]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [phase]);

  const path = useMemo(() => pathFor(answers), [answers]);

  const goNext = useCallback((from: QuestionId, a: Answers) => {
    const p = pathFor(a);
    const i = p.indexOf(from);
    const next: Phase =
      i + 1 < p.length ? { kind: "q", id: p[i + 1] } : { kind: "summary" };
    const which = interludeAfter(from, a);
    setPhase(which ? { kind: "interlude", which, next } : next);
  }, []);

  const goBack = useCallback(() => {
    if (phase.kind === "q") {
      const i = path.indexOf(phase.id);
      setPhase(i > 0 ? { kind: "q", id: path[i - 1] } : { kind: "start" });
    } else if (phase.kind === "summary") {
      setPhase({ kind: "q", id: path[path.length - 1] });
    } else if (phase.kind === "contact") {
      setPhase({ kind: "summary" });
    }
  }, [phase, path]);

  const progress =
    phase.kind === "q"
      ? (path.indexOf(phase.id) + 1) / (path.length + 2)
      : phase.kind === "interlude"
        ? phase.next.kind === "q"
          ? path.indexOf(phase.next.id) / (path.length + 2)
          : path.length / (path.length + 2)
        : phase.kind === "summary"
          ? (path.length + 1) / (path.length + 2)
          : 1;

  const showMap = phase.kind === "q" || phase.kind === "interlude";

  return (
    <div className="sa-root sc-root sc-paper min-h-dvh">
      {phase.kind === "start" ? (
        <Start onStart={() => setPhase({ kind: "q", id: "sektor" })} />
      ) : (
        <>
          <div className="sticky top-0 z-20 bg-sc-bg/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:px-6">
              {phase.kind === "q" ||
              phase.kind === "summary" ||
              phase.kind === "contact" ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sc-border hover:border-[#141413]"
                  aria-label="Geri"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 3 L5 9 L11 15"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              ) : (
                <span className="h-10 w-10 shrink-0" />
              )}
              <div
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-sc-surface-2"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
              >
                <motion.div
                  className="h-full rounded-full bg-[#d97757]"
                  animate={{ width: `${Math.max(4, progress * 100)}%` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <Logo variant="mark" size={32} />
            </div>
          </div>

          <main className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
            <div
              className={
                showMap
                  ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12"
                  : ""
              }
            >
              <div className="min-w-0">
                {showMap && (
                  <div className="mb-6 lg:hidden">
                    <SystemMap answers={answers} compact />
                  </div>
                )}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={phase.kind === "q" ? phase.id : phase.kind}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {phase.kind === "q" && (
                      <QuestionView
                        id={phase.id}
                        answers={answers}
                        onAnswer={(a, advance) => {
                          setAnswers(a);
                          if (advance) goNext(phase.id, a);
                        }}
                      />
                    )}
                    {phase.kind === "interlude" && (
                      <Interlude
                        lines={interludeLines(phase.which, answers)}
                        onDone={() => setPhase(phase.next)}
                      />
                    )}
                    {phase.kind === "summary" && (
                      <Summary
                        answers={answers}
                        onContinue={() => setPhase({ kind: "contact" })}
                      />
                    )}
                    {phase.kind === "contact" && (
                      <Contact
                        answers={answers}
                        onDone={(name, channel) =>
                          setPhase({ kind: "done", name, channel })
                        }
                      />
                    )}
                    {phase.kind === "done" && (
                      <Done name={phase.name} channel={phase.channel} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {showMap && (
                <aside className="hidden lg:block">
                  <div className="sticky top-24">
                    <SystemMap answers={answers} />
                  </div>
                </aside>
              )}
            </div>
          </main>
        </>
      )}
    </div>
  );
}

/* ---------- Start ---------- */

function Start({ onStart }: { onStart: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <Logo variant="full" layout="inline" size={36} />
      <div className="mt-12">
        <Illustration name="start" size={200} />
      </div>
      <h1 className="sc-h1 mt-10 max-w-2xl !text-[clamp(2.2rem,5.4vw,3.8rem)]">
        Kendi kurduğunuz işin{" "}
        <span className="sc-em">en çok çalışan elemanı</span> sizsiniz.
      </h1>
      <p className="sc-lead mt-5 max-w-xl">
        Siparişler, müşteriler, randevular, hesaplar… Hepsini yapay zekâ
        destekli, işinize özel tek bir sistemde topluyoruz.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="sc-btn sc-btn--primary mt-10 min-w-[12rem] text-base"
      >
        Başla
      </button>
      <p className="mt-5 text-sm text-sc-muted">
        Ücretsiz sistem analizi · Yaklaşık 3 dakika · Kayıt gerekmez
      </p>
    </main>
  );
}

/* ---------- Question ---------- */

function QuestionView({
  id,
  answers,
  onAnswer,
}: {
  id: QuestionId;
  answers: Answers;
  onAnswer: (a: Answers, advance: boolean) => void;
}) {
  const q = QUESTIONS[id];
  const current = answers[id];
  const selected = Array.isArray(current) ? current : current ? [current] : [];
  const [noteOpen, setNoteOpen] = useState(Boolean(answers.notes?.[id]));
  const advancing = useRef(false);
  const note = answers.notes?.[id] ?? "";
  const text = typeof current === "string" ? current : "";

  const setNote = (v: string) =>
    onAnswer({ ...answers, notes: { ...answers.notes, [id]: v } }, false);

  const pick = (optId: string) => {
    if (q.multi) {
      let next: string[];
      if (selected.includes(optId)) next = selected.filter((x) => x !== optId);
      else if (q.exclusive && optId === q.exclusive) next = [optId];
      else next = [...selected.filter((x) => x !== q.exclusive), optId];
      onAnswer({ ...answers, [id]: next }, false);
    } else {
      const a = { ...answers, [id]: optId };
      onAnswer(a, false);
      // Auto-advance unless they are writing a note. One advance per question.
      if (!noteOpen && !advancing.current) {
        advancing.current = true;
        window.setTimeout(() => onAnswer(a, true), 260);
      }
    }
  };

  const canContinue = q.text
    ? q.text.optional || text.trim().length > 0
    : selected.length > 0;

  return (
    <div>
      <Illustration name={q.art} size={120} />
      <h1 className="sc-h2 mt-8 !text-[clamp(1.7rem,3.6vw,2.6rem)]">
        {q.title}
      </h1>
      {q.multi && (
        <p className="mt-3 text-sc-muted">Birden fazla seçebilirsiniz.</p>
      )}

      {q.text ? (
        <textarea
          value={text}
          onChange={(e) =>
            onAnswer({ ...answers, [id]: e.target.value }, false)
          }
          placeholder={q.text.placeholder}
          rows={5}
          maxLength={1500}
          autoFocus
          className="mt-8 w-full rounded-2xl border border-sc-border bg-sc-surface p-4 text-base outline-none focus:border-[#141413]"
        />
      ) : (
        <ul
          className={`mt-8 grid gap-3 ${q.options.length > 5 ? "sm:grid-cols-2" : ""}`}
        >
          {q.options.map((o) => {
            const on = selected.includes(o.id);
            return (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => pick(o.id)}
                  aria-pressed={on}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left text-base transition-colors ${
                    on
                      ? "border-[#141413] bg-sc-surface"
                      : "border-sc-border bg-sc-surface hover:border-[#141413]/50"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
                      q.multi ? "rounded-md" : "rounded-full"
                    } ${on ? "border-[#d97757] bg-[#d97757]" : "border-sc-border"}`}
                    aria-hidden="true"
                  >
                    {on && (
                      <svg width="12" height="12" viewBox="0 0 12 12">
                        <path
                          d="M2.5 6.5 L5 9 L9.5 3.5"
                          stroke="#fff"
                          strokeWidth="2"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                  {o.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {!q.text && (
        <div className="mt-5">
          {noteOpen ? (
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Eklemek istediğiniz bir şey varsa yazın"
              rows={2}
              maxLength={500}
              autoFocus
              className="w-full rounded-2xl border border-sc-border bg-sc-surface p-3 text-[0.95rem] outline-none focus:border-[#141413]"
            />
          ) : (
            <button
              type="button"
              onClick={() => setNoteOpen(true)}
              className="text-sm text-sc-muted underline decoration-sc-border underline-offset-4 hover:text-sc-text"
            >
              + Not ekle
            </button>
          )}
        </div>
      )}

      {(q.multi || q.text || noteOpen) && (
        <button
          type="button"
          disabled={!canContinue}
          onClick={() => onAnswer(answers, true)}
          className="sc-btn sc-btn--primary mt-8 min-w-[10rem] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {q.text && !text.trim() ? "Geç" : "Devam"}
        </button>
      )}

      {q.trust && <p className="mt-8 text-sm text-sc-muted">{q.trust}</p>}
    </div>
  );
}

/* ---------- Summary ---------- */

function Summary({
  answers,
  onContinue,
}: {
  answers: Answers;
  onContinue: () => void;
}) {
  const n = numbersFor(answers);
  const findings = findingsFor(answers);
  const modules = modulesFor(answers);
  const pieces: Piece[] = [
    ...n.tools.map((t) => ({ label: shortTool(t), kind: "tool" as const })),
    ...n.paper.map((p) => ({ label: shortPaper(p), kind: "paper" as const })),
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="sc-h2 !text-[clamp(1.8rem,3.8vw,2.8rem)]">
        İşletmenizin özeti
      </h1>

      <Offer onContinue={onContinue} className="mt-8" />

      {pieces.length > 0 && (
        <div className="mt-8 rounded-3xl bg-sc-surface-2 px-2 py-6 sm:px-4">
          <Merge pieces={pieces} />
          <p className="mt-2 text-center text-sm text-sc-muted">
            Bugün: her şey sizde → İşinize göre kurulan sistem
          </p>
        </div>
      )}

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {n.monthlySpend ? (
          <Stat
            label="Şu an programlara ödediğiniz"
            value={`~${tl(n.monthlySpend)}/ay`}
            sub={n.yearlySpend ? `yılda ~${tl(n.yearlySpend)}` : undefined}
          />
        ) : (
          <Stat
            label="Kağıtta / WhatsApp'ta"
            value={n.paper.length ? `${n.paper.length} iş` : "—"}
            sub={n.paper.length ? "tek ekranda görünmüyor" : undefined}
          />
        )}
        <Stat
          label="Elle iş"
          value={n.weeklyHours ? `~${n.weeklyHours} saat/hafta` : "—"}
          sub={
            n.yearlyHours
              ? `yılda ~${n.yearlyHours.toLocaleString("tr-TR")} saat`
              : undefined
          }
        />
        <Stat
          label="Dağınık parça"
          value={`${pieces.length || "—"}`}
          sub={
            n.manual.length
              ? `${n.manual.length} elle taşıma noktası`
              : undefined
          }
        />
      </dl>

      <section className="mt-12">
        <h2 className="sc-h3">Ne bulduk</h2>
        <ul className="mt-5 space-y-3">
          {findings.map((f) => (
            <li
              key={f.text}
              className="flex gap-3 text-[1.02rem] leading-relaxed"
            >
              <span
                className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#d97757]"
                aria-hidden="true"
              />
              {f.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="sc-h3">İşinize göre kurulan sistem</h2>
        <ol className="mt-5 grid gap-3">
          {modules.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-start gap-4 rounded-2xl border border-sc-border bg-sc-surface p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#141413] text-sm text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-medium">{m.title}</span>
                {m.replaces && (
                  <span className="mt-1 block text-sm text-sc-muted">
                    Yerine geçer: {m.replaces}
                  </span>
                )}
              </span>
            </motion.li>
          ))}
        </ol>
      </section>

      <p className="mt-10 text-sm text-sc-muted">
        Bu özet sizin cevaplarınızdan hesaplandı; rakamlar yaklaşıktır. Kesin
        tabloyu ücretsiz analiz görüşmesinde birlikte çıkarırız.
      </p>

      <Offer onContinue={onContinue} className="mt-8" />
    </div>
  );
}

const PROMISES = [
  "Tamamen ücretsiz",
  "Biz sizi arayalım ya da WhatsApp'tan yazalım",
  "Hiçbir taahhüt yok, devam etmek zorunda değilsiniz",
  "Kart ya da ödeme bilgisi istemiyoruz",
  "Bir iş günü içinde dönüş",
];

/** The one call to action on the summary, shown at the top and again at the end. */
function Offer({
  onContinue,
  className = "",
}: {
  onContinue: () => void;
  className?: string;
}) {
  return (
    <section
      className={`rounded-3xl bg-[#141413] p-6 text-[#f3f0e8] sm:p-8 ${className}`}
    >
      <h2 className="sc-h3 !text-[#e58a5c]">Ücretsiz sistem analizi</h2>
      <p className="mt-2 text-[#c9c5ba]">
        Bu özeti birlikte netleştirelim; size uygun sistemi kaba bir maliyet
        tahminiyle yazılı olarak çıkaralım.
      </p>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {PROMISES.map((t) => (
          <li key={t} className="flex items-start gap-2.5 text-[0.95rem]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            >
              <circle cx="10" cy="10" r="10" fill="#e58a5c" />
              <path
                d="M5.5 10.5 L8.5 13.5 L14.5 7"
                stroke="#141413"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onContinue}
        className="sc-btn sc-btn--primary mt-7 w-full text-base sm:w-auto sm:min-w-[16rem]"
      >
        Ücretsiz analizi isteyin
      </button>
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-sc-border bg-sc-surface p-5">
      <dt className="text-sm text-sc-muted">{label}</dt>
      <dd className="mt-2 text-2xl font-medium">{value}</dd>
      {sub && <dd className="mt-1 text-sm text-sc-muted">{sub}</dd>}
    </div>
  );
}

/* ---------- Contact ---------- */

function Contact({
  answers,
  onDone,
}: {
  answers: Answers;
  onDone: (name: string, channel: string) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [channel, setChannel] = useState<"whatsapp" | "arama">("whatsapp");
  const [hp, setHp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Adınızı yazın.");
    if (phone.replace(/\D/g, "").length < 10)
      return setError("Telefon numaranızı kontrol edin.");
    setBusy(true);
    try {
      const res = await fetch("/api/sistem-analizi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          company,
          channel,
          answers,
          website: hp,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(
          data.error ??
            "Gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp'tan yazın.",
        );
        setBusy(false);
        return;
      }
      onDone(name.trim().split(" ")[0], channel);
    } catch {
      setError("Bağlantı sorunu. Lütfen tekrar deneyin.");
      setBusy(false);
    }
  };

  const field =
    "mt-2 w-full rounded-2xl border border-sc-border bg-sc-surface px-4 py-3 text-base outline-none focus:border-[#141413]";

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl" noValidate>
      <Illustration name="iletisim" size={120} />
      <h1 className="sc-h2 mt-8 !text-[clamp(1.7rem,3.6vw,2.6rem)]">
        Size nereden ulaşalım?
      </h1>
      <p className="mt-3 text-sc-muted">
        Özetinizi inceleyip ücretsiz analiz için size dönelim.
      </p>

      <label className="mt-8 block">
        <span className="text-sm font-medium">Adınız</span>
        <input
          className={field}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-medium">Telefon</span>
        <input
          className={field}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="tel"
          placeholder="05xx xxx xx xx"
          required
        />
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-medium">
          İşletmenizin adı{" "}
          <span className="font-normal text-sc-muted">(isteğe bağlı)</span>
        </span>
        <input
          className={field}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          autoComplete="organization"
        />
      </label>
      {/* Honeypot: real visitors never see or fill this. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={hp}
        onChange={(e) => setHp(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Nasıl dönelim?</legend>
        <div className="mt-2 flex gap-3">
          {(
            [
              ["whatsapp", "WhatsApp"],
              ["arama", "Telefonla arayın"],
            ] as const
          ).map(([v, l]) => (
            <button
              key={v}
              type="button"
              onClick={() => setChannel(v)}
              aria-pressed={channel === v}
              className={`flex-1 rounded-2xl border-2 px-4 py-3 ${
                channel === v
                  ? "border-[#141413] bg-sc-surface"
                  : "border-sc-border bg-sc-surface"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </fieldset>

      {error && (
        <p className="mt-5 text-sm text-[#b6512a]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="sc-btn sc-btn--primary mt-8 w-full text-base disabled:opacity-60"
      >
        {busy ? "Gönderiliyor…" : "Gönder"}
      </button>

      <ul className="mt-6 space-y-2 text-sm text-sc-muted">
        <li>
          Numaranızı yalnızca bu analiz için kullanırız, bir listeye eklemeyiz.
        </li>
        <li>Analiz ücretsiz; devam edip etmemek tamamen size kalır.</li>
        <li>
          Göndererek{" "}
          <a
            href="/kvkk"
            target="_blank"
            className="underline underline-offset-4"
          >
            KVKK metnini
          </a>{" "}
          okuduğunuzu kabul edersiniz.
        </li>
      </ul>
    </form>
  );
}

/* ---------- Done ---------- */

function Done({ name, channel }: { name: string; channel: string }) {
  const wa = whatsappHref("Merhaba, sistem analizi formunu doldurdum.");
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center text-center">
      <Illustration name="tamam" size={160} />
      <h1 className="sc-h2 mt-8 !text-[clamp(1.8rem,3.8vw,2.8rem)]">
        Teşekkürler, {name}.
      </h1>
      <p className="sc-lead mt-4">
        Cevaplarınız bize ulaştı. Bir iş günü içinde{" "}
        {channel === "arama" ? "sizi arayacağız" : "WhatsApp'tan yazacağız"}.
      </p>
      <p className="mt-4 text-sm text-sc-muted">
        Görüşmeye kadar hiçbir şey hazırlamanız gerekmiyor.
      </p>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="sc-btn sc-btn--ghost mt-10"
        >
          Beklemek istemiyorsanız WhatsApp&apos;tan yazın
        </a>
      )}
    </div>
  );
}
