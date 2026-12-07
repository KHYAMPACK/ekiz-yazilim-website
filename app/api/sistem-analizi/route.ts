import { NextResponse } from "next/server";
import {
  type Answers,
  QUESTIONS,
  type QuestionId,
  findingsFor,
  labelOf,
  modulesFor,
  numbersFor,
  tl,
} from "@/components/sistem/flow";
import { getDb } from "@/lib/db";
import { normalizePhone } from "@/lib/intake";
import { site } from "@/lib/site";

type Body = {
  name?: string;
  phone?: string;
  company?: string;
  channel?: string;
  answers?: Answers;
  website?: string;
};

const clip = (v: unknown, n: number) =>
  typeof v === "string" ? v.trim().slice(0, n) : "";

/** Keep only known questions and option ids; free text is clipped. */
function cleanAnswers(raw: unknown): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== "object") return out;
  const r = raw as Record<string, unknown>;
  for (const id of Object.keys(QUESTIONS) as QuestionId[]) {
    const q = QUESTIONS[id];
    const v = r[id];
    if (q.text) {
      const t = clip(v, 1500);
      if (t) out[id] = t;
    } else if (q.multi && Array.isArray(v)) {
      const ok = v.filter(
        (x): x is string =>
          typeof x === "string" && q.options.some((o) => o.id === x),
      );
      if (ok.length) out[id] = ok;
    } else if (typeof v === "string" && q.options.some((o) => o.id === v)) {
      out[id] = v;
    }
  }
  if (r.notes && typeof r.notes === "object") {
    const notes: Answers["notes"] = {};
    for (const [k, v] of Object.entries(r.notes as Record<string, unknown>)) {
      if (k in QUESTIONS && clip(v, 500)) notes[k as QuestionId] = clip(v, 500);
    }
    out.notes = notes;
  }
  return out;
}

function answerText(a: Answers) {
  return (Object.keys(QUESTIONS) as QuestionId[])
    .filter((id) => a[id] !== undefined)
    .map((id) => {
      const q = QUESTIONS[id];
      const v = a[id]!;
      const shown = q.text
        ? String(v)
        : (Array.isArray(v) ? v : [v]).map((x) => labelOf(id, x)).join(", ");
      const note = a.notes?.[id] ? `\n   Not: ${a.notes[id]}` : "";
      return `- ${q.title}\n   ${shown}${note}`;
    })
    .join("\n");
}

async function saveLead(row: {
  name: string;
  phone: string;
  company: string;
  channel: string;
  answers: Answers;
}) {
  const db = await getDb();
  if (!db) return { ok: false as const, reason: "no-db" };
  const n = numbersFor(row.answers);
  await db(`create table if not exists sistem_analizi_leads (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    ad text not null,
    telefon text not null,
    firma text,
    kanal text,
    sektor text,
    ekip text,
    duzen text,
    araclar text[],
    aylik_harcama int,
    haftalik_saat numeric,
    elle text[],
    kagit text[],
    yogun text,
    dert text,
    oneriler text[],
    cevaplar jsonb not null,
    durum text not null default 'yeni'
  )`);
  await db(
    `insert into sistem_analizi_leads
      (ad, telefon, firma, kanal, sektor, ekip, duzen, araclar, aylik_harcama, haftalik_saat, elle, kagit, yogun, dert, oneriler, cevaplar)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
    [
      row.name,
      row.phone,
      row.company || null,
      row.channel,
      (row.answers.sektor as string) ?? null,
      (row.answers.ekip as string) ?? null,
      (row.answers.duzen as string) ?? null,
      n.tools,
      n.monthlySpend,
      n.weeklyHours,
      n.manual,
      n.paper,
      (row.answers.yogun as string) ?? null,
      (row.answers.dert as string) ?? null,
      modulesFor(row.answers).map((m) => m.title),
      JSON.stringify(row.answers),
    ],
  );
  return { ok: true as const };
}

async function sendMail(subject: string, text: string) {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Ekiz Yazılım <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        subject,
        text,
      }),
    });
    if (!res.ok)
      console.error(
        "sistem-analizi: resend",
        res.status,
        await res.text().catch(() => ""),
      );
    return res.ok;
  }
  const formspreeId =
    process.env.FORMSPREE_ID ?? process.env.NEXT_PUBLIC_FORMSPREE_ID;
  if (formspreeId) {
    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text, _subject: subject }),
    });
    return res.ok;
  }
  return false;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Geçersiz istek." },
      { status: 400 },
    );
  }

  // Honeypot: pretend success for bots.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(body.name, 120);
  if (name.length < 2)
    return NextResponse.json(
      { ok: false, error: "Adınızı yazın." },
      { status: 400 },
    );
  const phone = normalizePhone(clip(body.phone, 40));
  if (!phone.ok) {
    return NextResponse.json(
      { ok: false, error: "Geçerli bir cep telefonu yazın (05xx…)." },
      { status: 400 },
    );
  }
  const company = clip(body.company, 160);
  const channel = body.channel === "arama" ? "arama" : "whatsapp";
  const answers = cleanAnswers(body.answers);

  const n = numbersFor(answers);
  const text = [
    `Ad: ${name}`,
    `Telefon: ${phone.display}`,
    company ? `İşletme: ${company}` : null,
    `Dönüş: ${channel === "arama" ? "Telefonla arama" : "WhatsApp"}`,
    "",
    `Şu an programlara ödediği (ay): ${n.monthlySpend ? `~${tl(n.monthlySpend)}` : "—"}`,
    `Haftalık elle iş: ${n.weeklyHours ? `~${n.weeklyHours} saat` : "—"}`,
    "",
    "Bulgular:",
    ...findingsFor(answers).map((f) => `- ${f.text}`),
    "",
    "Önerilen sistem:",
    ...modulesFor(answers).map(
      (m, i) =>
        `${i + 1}. ${m.title}${m.replaces ? ` (yerine: ${m.replaces})` : ""}`,
    ),
    "",
    "Cevaplar:",
    answerText(answers),
  ]
    .filter((l) => l !== null)
    .join("\n");

  const [saved, mailed] = await Promise.all([
    saveLead({ name, phone: phone.display, company, channel, answers }).catch(
      (e) => {
        console.error("sistem-analizi: save failed", e);
        return { ok: false as const, reason: "error" };
      },
    ),
    sendMail(`Sistem analizi: ${company || name}`, text).catch((e) => {
      console.error("sistem-analizi: mail failed", e);
      return false;
    }),
  ]);

  if (!saved.ok && !mailed) {
    return NextResponse.json(
      { ok: false, error: "Gönderilemedi. Lütfen WhatsApp'tan yazın." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
