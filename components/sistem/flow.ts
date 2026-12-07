import type { IllustrationName } from "./Illustration";

/** Questions, branching and the code-built summary for /sistem-analizi. No AI. */

export type Option = { id: string; label: string };

export type Question = {
  id: QuestionId;
  title: string;
  multi?: boolean;
  options: Option[];
  /** Option id that clears the others in a multi-select ("none of these"). */
  exclusive?: string;
  trust?: string;
  art: IllustrationName;
  /** Free text instead of taps. */
  text?: { placeholder: string; optional?: boolean };
};

export type QuestionId =
  | "sektor"
  | "ekip"
  | "yokluk"
  | "duzen"
  | "araclar"
  | "harcama"
  | "elle"
  | "kagit"
  | "eksik"
  | "saat"
  | "yogun"
  | "dert";

export type Answers = Partial<Record<QuestionId, string | string[]>> & {
  notes?: Partial<Record<QuestionId, string>>;
};

export const QUESTIONS: Record<QuestionId, Question> = {
  sektor: {
    id: "sektor",
    title: "İşletmeniz hangi alanda?",
    art: "sektor",
    trust: "Ücretsiz. Yaklaşık 3 dakika. Kayıt gerekmez.",
    options: [
      { id: "perakende", label: "Mağaza / perakende" },
      { id: "eticaret", label: "E-ticaret" },
      { id: "uretim", label: "Üretim / toptan" },
      { id: "hizmet", label: "Hizmet / ajans / ofis" },
      { id: "egitim", label: "Eğitim / kurs" },
      { id: "saglik", label: "Sağlık / klinik / güzellik" },
      { id: "restoran", label: "Restoran / kafe" },
      { id: "diger", label: "Başka bir alan" },
    ],
  },
  ekip: {
    id: "ekip",
    title: "Kaç kişi çalışıyorsunuz?",
    art: "ekip",
    options: [
      { id: "1-5", label: "1–5" },
      { id: "6-20", label: "6–20" },
      { id: "21-50", label: "21–50" },
      { id: "50+", label: "50'den fazla" },
    ],
  },
  yokluk: {
    id: "yokluk",
    title: "Bir hafta işin başında olmasanız ne olur?",
    art: "yokluk",
    trust:
      "Dürüst cevap en iyi analizi getirir; bu bilgi yalnızca bizde kalır.",
    options: [
      { id: "durur", label: "Her şey durur" },
      { id: "cogu", label: "Çoğu iş aksar" },
      { id: "biraz", label: "Bazı şeyler aksar" },
      { id: "sorunsuz", label: "Sorunsuz yürür" },
    ],
  },
  duzen: {
    id: "duzen",
    title: "İşinizi bugün nasıl yürütüyorsunuz?",
    art: "duzen",
    options: [
      { id: "kagit", label: "Çoğu kağıtta, Excel'de ya da WhatsApp'ta" },
      { id: "birkac", label: "Birkaç hazır programla" },
      { id: "cok", label: "Bir sürü programla, hiçbiri birbiriyle konuşmuyor" },
      { id: "kendi", label: "Kendi yazılımımız var ama yetmiyor" },
    ],
  },
  araclar: {
    id: "araclar",
    title: "Hangi programlara para ödüyorsunuz?",
    art: "araclar",
    multi: true,
    trust: "Programlarınıza erişmiyoruz, yalnızca adlarını soruyoruz.",
    options: [
      { id: "muhasebe", label: "Muhasebe (Logo, Mikro, Paraşüt…)" },
      { id: "excel", label: "Excel / Google Sheets" },
      { id: "crm", label: "Müşteri takibi (CRM)" },
      { id: "eticaret", label: "E-ticaret paneli" },
      { id: "stok", label: "Stok / depo" },
      { id: "randevu", label: "Randevu / rezervasyon" },
      { id: "gorev", label: "Görev / proje takibi" },
      { id: "ik", label: "Personel / bordro" },
      { id: "pos", label: "Kasa / POS" },
      { id: "diger", label: "Başka bir program" },
    ],
  },
  harcama: {
    id: "harcama",
    title: "Bu programlara ayda toplam ne kadar ödüyorsunuz?",
    art: "harcama",
    trust: "Kesin rakam gerekmez, aralık yeter.",
    options: [
      { id: "0-1000", label: "1.000 TL'den az" },
      { id: "1000-3000", label: "1.000 – 3.000 TL" },
      { id: "3000-7500", label: "3.000 – 7.500 TL" },
      { id: "7500-15000", label: "7.500 – 15.000 TL" },
      { id: "15000+", label: "15.000 TL'den fazla" },
      { id: "bilmiyorum", label: "Bilmiyorum" },
    ],
  },
  elle: {
    id: "elle",
    title: "Verileri nerede elle taşıyorsunuz?",
    art: "elle",
    multi: true,
    exclusive: "yok",
    options: [
      { id: "kopyala", label: "Bir programdan diğerine kopyalıyoruz" },
      { id: "excel", label: "Excel'e aktarıp orada birleştiriyoruz" },
      { id: "fatura", label: "Faturaları / siparişleri elle giriyoruz" },
      { id: "rapor", label: "Raporları elle hazırlıyoruz" },
      { id: "yok", label: "Elle taşıma yok" },
    ],
  },
  kagit: {
    id: "kagit",
    title: "Hangi işler hâlâ kağıtta ya da WhatsApp'ta yürüyor?",
    art: "kagit",
    multi: true,
    exclusive: "hicbiri",
    options: [
      { id: "siparis", label: "Siparişler" },
      { id: "randevu", label: "Randevular" },
      { id: "musteri", label: "Müşteri takibi" },
      { id: "stok", label: "Stok sayımı" },
      { id: "tahsilat", label: "Ödeme / tahsilat takibi" },
      { id: "gorev", label: "Kimin ne yapacağı" },
      { id: "hicbiri", label: "Hiçbiri" },
    ],
  },
  eksik: {
    id: "eksik",
    title: "Mevcut yazılımınızda en çok ne eksik?",
    art: "eksik",
    multi: true,
    options: [
      { id: "entegrasyon", label: "Diğer programlarla bağlantı" },
      { id: "mobil", label: "Telefondan kullanım" },
      { id: "rapor", label: "Doğru ve hızlı raporlar" },
      { id: "yavas", label: "Hız, sık hata" },
      { id: "gelistirme", label: "Yeni bir şey eklenemiyor" },
    ],
  },
  saat: {
    id: "saat",
    title: "Ekip olarak haftada kaç saat bu elle işlere gidiyor?",
    art: "saat",
    trust: "Tahmin yeter. Herkesin harcadığı süreyi toplayın.",
    options: [
      { id: "0-2", label: "2 saatten az" },
      { id: "3-5", label: "3 – 5 saat" },
      { id: "6-10", label: "6 – 10 saat" },
      { id: "11-20", label: "11 – 20 saat" },
      { id: "20+", label: "20 saatten fazla" },
    ],
  },
  yogun: {
    id: "yogun",
    title: "En yoğun gününüzde ilk ne aksıyor?",
    art: "yogun",
    options: [
      { id: "siparis", label: "Siparişler karışıyor" },
      { id: "stok", label: "Stok yanlış çıkıyor" },
      { id: "musteri", label: "Müşteriye geç dönüyoruz" },
      { id: "gorev", label: "Kimin ne yaptığı belli olmuyor" },
      { id: "rapor", label: "Ne kazandığımızı göremiyoruz" },
      { id: "yok", label: "Bir şey aksamıyor" },
    ],
  },
  dert: {
    id: "dert",
    title: "En büyük derdiniz ne? Kendi cümlenizle yazın.",
    art: "dert",
    options: [],
    trust: "Ne kadar açık yazarsanız analiz o kadar isabetli olur.",
    text: {
      placeholder:
        "Örn. Siparişi WhatsApp'tan alıp Excel'e, oradan muhasebeye giriyoruz…",
      optional: true,
    },
  },
};

/** The ordered path for the current answers. Branches on "duzen". */
export function pathFor(a: Answers): QuestionId[] {
  const duzen = a.duzen as string | undefined;
  const path: QuestionId[] = ["sektor", "ekip", "yokluk", "duzen"];
  if (duzen !== "kagit") path.push("araclar", "harcama", "elle");
  if (duzen === "kendi") path.push("eksik");
  path.push("kagit", "saat", "yogun", "dert");
  return path;
}

/** Analysis interlude shown after a question, before the next one. */
export function interludeAfter(
  id: QuestionId,
  a: Answers,
): "araclar" | "is" | null {
  // Tool-check interlude after the last tool question on this path.
  if (a.duzen !== "kagit") {
    const lastTool: QuestionId = a.duzen === "kendi" ? "eksik" : "elle";
    if (id === lastTool) return "araclar";
  } else if (id === "kagit") {
    return "araclar";
  }
  if (id === "yogun") return "is";
  return null;
}

/* ---------- Numbers ---------- */

const SPEND_MID: Record<string, number> = {
  "0-1000": 600,
  "1000-3000": 2000,
  "3000-7500": 5000,
  "7500-15000": 11000,
  "15000+": 18000,
};

const HOURS_MID: Record<string, number> = {
  "0-2": 1.5,
  "3-5": 4,
  "6-10": 8,
  "11-20": 15,
  "20+": 24,
};

const arr = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v : v ? [v] : [];

export function labelOf(q: QuestionId, id: string) {
  return QUESTIONS[q].options.find((o) => o.id === id)?.label ?? id;
}

export function shortTool(id: string) {
  const map: Record<string, string> = {
    muhasebe: "Muhasebe",
    excel: "Excel",
    crm: "CRM",
    eticaret: "E-ticaret",
    stok: "Stok",
    randevu: "Randevu",
    gorev: "Görev takibi",
    ik: "Bordro",
    pos: "Kasa / POS",
    diger: "Diğer program",
  };
  return map[id] ?? id;
}

export function shortPaper(id: string) {
  const map: Record<string, string> = {
    siparis: "Siparişler",
    randevu: "Randevular",
    musteri: "Müşteriler",
    stok: "Stok sayımı",
    tahsilat: "Tahsilat",
    gorev: "Görevler",
  };
  return map[id] ?? id;
}

export type Numbers = {
  tools: string[];
  paper: string[];
  manual: string[];
  monthlySpend: number | null;
  weeklyHours: number | null;
  yearlyHours: number | null;
  yearlySpend: number | null;
};

export function numbersFor(a: Answers): Numbers {
  const tools = a.duzen === "kagit" ? [] : arr(a.araclar);
  const paper = arr(a.kagit).filter((x) => x !== "hicbiri");
  const manual =
    a.duzen === "kagit" ? [] : arr(a.elle).filter((x) => x !== "yok");
  const spendKey =
    a.duzen === "kagit" ? undefined : (a.harcama as string | undefined);
  const monthlySpend =
    spendKey && SPEND_MID[spendKey] ? SPEND_MID[spendKey] : null;
  const hoursKey = a.saat as string | undefined;
  const weeklyHours = hoursKey ? (HOURS_MID[hoursKey] ?? null) : null;
  return {
    tools,
    paper,
    manual,
    monthlySpend,
    yearlySpend: monthlySpend ? monthlySpend * 12 : null,
    weeklyHours,
    yearlyHours: weeklyHours ? Math.round(weeklyHours * 48) : null,
  };
}

export const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

/* ---------- Findings and the system we'd build ---------- */

export type Finding = { text: string };
export type Module = { title: string; replaces?: string };

export function findingsFor(a: Answers): Finding[] {
  const n = numbersFor(a);
  const f: Finding[] = [];
  if (a.yokluk === "durur" || a.yokluk === "cogu") {
    f.push({
      text: "İş büyük ölçüde size bağlı: siz olmadığınızda siparişler, müşteriler ve hesaplar aksıyor.",
    });
  } else if (a.yokluk === "biraz") {
    f.push({
      text: "Siz olmadığınızda bazı işler aksıyor; bunlar tek sistemde kendi kendine yürüyebilir.",
    });
  }
  if (n.tools.length >= 2) {
    f.push({
      text: `${n.tools.length} ayrı programa ödeme yapıyorsunuz ve bunlar birbirine bağlı değil.`,
    });
  } else if (n.tools.length === 1) {
    f.push({ text: `İşin büyük kısmı tek bir programın dışında yürüyor.` });
  }
  if (n.manual.length > 0) {
    f.push({
      text: `Veriler ${n.manual.length} noktada elle taşınıyor; hata ve zaman kaybı burada.`,
    });
  }
  if (n.paper.length > 0) {
    f.push({
      text: `${n.paper.map(shortPaper).join(", ")} kağıtta ya da WhatsApp'ta; kimse tek ekrandan göremiyor.`,
    });
  }
  if (a.yogun && a.yogun !== "yok") {
    f.push({
      text: `Yoğun günlerde ilk aksayan: ${labelOf("yogun", a.yogun as string).toLowerCase()}.`,
    });
  }
  if (a.duzen === "kendi") {
    const eksik = arr(a.eksik);
    if (eksik.length)
      f.push({
        text: `Mevcut yazılımda eksik: ${eksik.map((e) => labelOf("eksik", e).toLowerCase()).join(", ")}.`,
      });
  }
  if (f.length === 0) {
    f.push({
      text: "Düzeniniz oturmuş görünüyor; analizde küçük ama kârlı iyileştirmelere bakarız.",
    });
  }
  return f;
}

export function modulesFor(a: Answers): Module[] {
  const n = numbersFor(a);
  const m: Module[] = [];
  const toolNames = n.tools
    .filter((t) => t !== "muhasebe" && t !== "pos")
    .map(shortTool);

  if (toolNames.length >= 2) {
    m.push({
      title: "Yapay zekâ destekli tek panel: işin tamamı aynı ekranda",
      replaces: toolNames.join(", "),
    });
  }
  const want = new Set<string>([
    ...n.paper,
    ...(a.yogun ? [a.yogun as string] : []),
  ]);
  if (want.has("siparis"))
    m.push({
      title:
        "Siparişler kendiliğinden kaydedilir: alındı → hazırlanıyor → teslim",
    });
  if (want.has("randevu") || n.tools.includes("randevu"))
    m.push({ title: "Online randevu ve otomatik hatırlatma" });
  if (want.has("musteri") || a.duzen === "kagit")
    m.push({
      title:
        "Müşteri mesajlarını yapay zekâ cevaplar, siz yalnızca gerekeni görürsünüz",
    });
  if (n.tools.includes("crm"))
    m.push({ title: "Müşteri kartı: geçmiş, notlar, sıradaki adım" });
  if (want.has("stok") || n.tools.includes("stok"))
    m.push({ title: "Anlık stok: satışla birlikte düşer" });
  if (want.has("tahsilat"))
    m.push({ title: "Tahsilat takibi ve geciken ödeme uyarısı" });
  if (want.has("gorev") || n.tools.includes("gorev"))
    m.push({ title: "Görev dağıtımı: kim, neyi, ne zamana" });
  if (
    n.manual.includes("rapor") ||
    want.has("rapor") ||
    arr(a.eksik).includes("rapor")
  )
    m.push({
      title: "Ay sonu raporu kendiliğinden hazır, yapay zekâ özetiyle",
    });
  if (
    n.manual.length > 0 ||
    n.tools.includes("muhasebe") ||
    arr(a.eksik).includes("entegrasyon")
  )
    m.push({
      title: n.tools.includes("muhasebe")
        ? "Muhasebe programınıza otomatik aktarım"
        : "Elle taşınan verilerin otomatik aktarımı",
    });
  if (arr(a.eksik).includes("mobil"))
    m.push({ title: "Telefondan kullanılan sade ekranlar" });

  if (a.yokluk === "durur" || a.yokluk === "cogu")
    m.push({
      title: "Siz yokken de yürüyen iş akışı: kim neyi yapacak, sistem söyler",
    });
  if (m.length === 0)
    m.push({ title: "İşinize göre kurulan, yapay zekâ destekli tek sistem" });

  // Most relevant first: the merge, what breaks on busy days, then removing manual work.
  const pain = a.yogun as string | undefined;
  const painWord: Record<string, string> = {
    siparis: "Sipariş",
    stok: "stok",
    musteri: "Müşteri mesajlarını",
    gorev: "Görev",
    rapor: "raporu",
  };
  const rank = (x: Module) => {
    if (x.replaces) return 0;
    if (x.title.startsWith("Siz yokken")) return 1;
    if (pain && painWord[pain] && x.title.includes(painWord[pain])) return 1;
    if (x.title.includes("aktarım")) return 2;
    if (x.title.startsWith("Ay sonu raporu")) return 3;
    return 4;
  };
  return m
    .filter((x, i, all) => all.findIndex((y) => y.title === x.title) === i)
    .map((x, i) => ({ x, i }))
    .sort((p, q) => rank(p.x) - rank(q.x) || p.i - q.i)
    .map(({ x }) => x)
    .slice(0, 5);
}

/** Lines the analysis interlude ticks through. Every line comes from their answers. */
export function interludeLines(kind: "araclar" | "is", a: Answers): string[] {
  const n = numbersFor(a);
  if (kind === "araclar") {
    const lines: string[] = [];
    if (n.tools.length)
      lines.push(`${n.tools.length} program haritaya eklendi`);
    if (n.monthlySpend)
      lines.push(
        `Programlara şu an ayda ~${tl(n.monthlySpend)} ödediğiniz hesaplandı`,
      );
    if (n.manual.length)
      lines.push(`${n.manual.length} elle taşıma noktası işaretlendi`);
    if (n.paper.length)
      lines.push(`Kağıtta yürüyen ${n.paper.length} iş not edildi`);
    if (a.duzen === "kendi")
      lines.push("Mevcut yazılımın eksikleri listelendi");
    if (lines.length === 0) lines.push("İşleyiş haritası çıkarıldı");
    lines.push("Birleşebilecek parçalar aranıyor");
    return lines;
  }
  const lines: string[] = [];
  if (n.weeklyHours)
    lines.push(`Haftada ~${n.weeklyHours} saat elle iş hesaplandı`);
  if (n.yearlyHours)
    lines.push(
      `Yılda ~${n.yearlyHours.toLocaleString("tr-TR")} saate denk geliyor`,
    );
  if (a.yogun && a.yogun !== "yok")
    lines.push("Yoğun gün darboğazı belirlendi");
  if (a.yokluk === "durur" || a.yokluk === "cogu")
    lines.push("Size bağlı işler işaretlendi");
  lines.push(`${modulesFor(a).length} parçalık bir sistem taslağı çıkarıldı`);
  return lines;
}
