import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScFooter from "@/components/ScFooter";
import ScHeader from "@/components/ScHeader";
import { seo } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/isler/anasehir-koleji";
const title = "Anaşehir Koleji: Okulun Sitesi ve Başvuru Sistemi | Vaka Çalışması";
const description =
  "Ankara Etimesgut’taki özel okul Anaşehir Koleji için kurumsal web sitesi, bursluluk ve iş başvuru formları, yönetim paneli ve yayın sonrası bakım. Ne yaptık, nasıl çalışıyor.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: `${seo.siteUrl}${path}`,
    siteName: site.name,
    locale: "tr_TR",
    type: "article",
  },
};

const FACTS = [
  { value: "17", label: "sayfa" },
  { value: "3", label: "başvuru formu" },
  { value: "1", label: "yönetim paneli" },
] as const;

const DONE: { title: string; body: string }[] = [
  {
    title: "Okulu anlatan site",
    body: "Okullar, eğitim modeli, akademik başarı, kampüs yaşamı, akademik takvim ve sık sorulan sorular. Animasyonlu bir ana sayfa ve her cihazda düzgün çalışan yapı.",
  },
  {
    title: "Bursluluk sınavı başvurusu",
    body: "Sınava kalan süreyi gösteren sayfa, seanslar, açılır duyuru ve başvuru formu. Başvurular okulun paneline düşüyor.",
  },
  {
    title: "İnsan kaynakları sayfası",
    body: "Okulun çalışan alımı için iş başvuru formu. Özgeçmişler herkese açık olmayan, özel bir depoda tutuluyor.",
  },
  {
    title: "İletişim ve WhatsApp",
    body: "Kayıt ve iletişim formu ile tek dokunuşla WhatsApp. Forma eksik ya da hatalı bilgi girilirse alan alan açık hata mesajı çıkıyor.",
  },
  {
    title: "KVKK ve çerez onayı",
    body: "Aydınlatma metinleri, gizlilik sayfası ve ziyaretçinin seçebildiği çerez onayı.",
  },
  {
    title: "Google ve paylaşım ayarları",
    body: "Site haritası, robots.txt ve bağlantı paylaşılınca görünen kapak görseli. Tek bir adres üzerinden yayın.",
  },
];

const STACK = ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Vercel", "Neon Postgres", "Vercel Blob"];

export default function AnasehirCasePage() {
  return (
    <div className="sc-root">
      <ScHeader />
      <main>
        <section className="sc-glow">
          <div className="sc-container sc-section">
            <p className="sc-eyebrow mb-4">
              <Link href="/isler" className="hover:underline">
                İşler
              </Link>{" "}
              · Vaka çalışması
            </p>
            <h1 className="sc-h1 max-w-4xl">
              Anaşehir Koleji: okulun sitesi ve <span className="sc-em">başvuru sistemi.</span>
            </h1>
            <p className="sc-lead mt-6 max-w-2xl">
              Ankara Etimesgut’ta anaokulundan ortaokula uzanan özel okul için kurumsal site, bursluluk
              ve iş başvuru formları ve bunların düştüğü bir yönetim paneli kurduk. Yayında, aylık
              bakımla devam ediyor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://anasehirkoleji.com"
                target="_blank"
                rel="noopener noreferrer"
                className="sc-btn sc-btn--primary"
              >
                Siteyi gör
              </a>
              <Link href="/web-sitesi#gorusme" className="sc-btn sc-btn--ghost">
                Sizin için de görüşelim
              </Link>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4">
              {FACTS.map((f) => (
                <div key={f.label} className="sc-card px-4 py-5 sm:px-6 sm:py-6">
                  <dd className="font-display text-4xl tracking-tight text-sc-accent-text sm:text-5xl">
                    {f.value}
                  </dd>
                  <dt className="mt-1 text-xs text-sc-muted sm:text-sm">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-sc-border bg-sc-surface">
          <div className="sc-container sc-section grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
            <div className="overflow-hidden rounded-2xl border border-sc-border bg-sc-bg shadow-[0_30px_80px_-30px_rgba(229,138,92,0.3)]">
              <Image
                src="/works/anasehir-home.jpg"
                alt="Anaşehir Koleji sitesinin ana sayfası"
                width={1440}
                height={900}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 640px"
                priority
              />
            </div>
            <div>
              <p className="sc-eyebrow mb-4">İhtiyaç</p>
              <h2 className="sc-h2">Velinin aradığı her şey, tek yerde.</h2>
              <p className="sc-body mt-5">
                Okulun, velilere okulu ve eğitim modelini anlatan; bursluluk sınavı başvurularını ve
                çalışan başvurularını toplayan; ve her şeyin tek bir yerde yönetildiği bir siteye
                ihtiyacı vardı. Hem telefondan hem bilgisayardan kolay kullanılacak, okulun kendi
                alan adında ve hesaplarında çalışacaktı.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-sc-border">
          <div className="sc-container sc-section">
            <p className="sc-eyebrow mb-4">Ne yaptık</p>
            <h2 className="sc-h2 max-w-3xl">
              Site, formlar ve <span className="sc-em">hepsini yöneten panel.</span>
            </h2>
            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DONE.map((d) => (
                <li key={d.title} className="sc-card p-6">
                  <h3 className="sc-h3 !text-xl">{d.title}</h3>
                  <p className="sc-body mt-3 !text-sm">{d.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_200px]">
              <figure>
                <div className="overflow-hidden rounded-2xl border border-sc-border bg-sc-surface">
                  <Image
                    src="/works/anasehir-ik.jpg"
                    alt="Anaşehir Koleji insan kaynakları sayfası"
                    width={1440}
                    height={900}
                    className="h-auto w-full"
                    sizes="(max-width: 640px) 100vw, 760px"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-sc-muted">İnsan kaynakları sayfası</figcaption>
              </figure>
              <figure className="mx-auto w-full max-w-[200px]">
                <div className="overflow-hidden rounded-2xl border border-sc-border bg-sc-surface">
                  <Image
                    src="/works/anasehir-mobile.jpg"
                    alt="Anaşehir Koleji sitesi telefonda"
                    width={780}
                    height={1688}
                    className="h-auto w-full"
                    sizes="200px"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-sc-muted">Telefonda ana sayfa</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="border-t border-sc-border bg-sc-surface">
          <div className="sc-container sc-section grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
            <div>
              <p className="sc-eyebrow mb-4">Başvurular nereye gidiyor?</p>
              <h2 className="sc-h2">Tek bir panelde.</h2>
              <p className="sc-body mt-5">
                Bursluluk başvuruları, iş başvuruları ve iletişim formları okulun yönetim paneline
                düşüyor. Panel, okulun ödeme dönemini ve raporlarını da gösteriyor; telefona
                uygulama gibi kurulabiliyor. Özgeçmişler özel depoda duruyor ve herkese açık bir
                adresten erişilemiyor.
              </p>
            </div>
            <div>
              <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1.15fr]">
                <ul className="grid gap-2" aria-label="Formlar">
                  {["Bursluluk başvurusu", "İş başvurusu", "İletişim formu"].map((f) => (
                    <li
                      key={f}
                      className="rounded-xl border border-sc-border bg-sc-bg px-4 py-3 text-sm font-medium text-sc-text"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <span aria-hidden className="hidden text-2xl text-sc-accent-text sm:block">
                  →
                </span>
                <div className="rounded-2xl border border-sc-border bg-sc-bg p-4">
                  <p className="text-xs font-medium tracking-[0.16em] text-sc-accent-text uppercase">
                    Yönetim paneli
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {[
                      ["Bursluluk başvurusu", "4. sınıf · bugün"],
                      ["İş başvurusu", "özgeçmiş ekli · dün"],
                      ["İletişim formu", "kayıt görüşmesi talebi"],
                    ].map(([a, b]) => (
                      <li
                        key={a}
                        className="flex items-center justify-between gap-3 rounded-lg border border-sc-border px-3 py-2"
                      >
                        <span className="text-sc-text">{a}</span>
                        <span className="text-xs text-sc-muted">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-xs text-sc-muted">
                Örnek gösterim. Gerçek paneldeki başvuru sahiplerinin bilgileri gizlidir ve burada
                gösterilmez.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-sc-border">
          <div className="sc-container sc-section">
            <p className="sc-eyebrow mb-4">Yayından sonra</p>
            <h2 className="sc-h2 max-w-3xl">İş yayınla bitmiyor.</h2>
            <p className="sc-body mt-5 max-w-2xl">
              Site yayına girdikten sonra aylık bakımla devam ediyoruz: barındırma, düzeltmeler,
              içerik güncellemeleri, temel arama motoru ayarları ve aylık rapor. Alan adı ve
              hesaplar okulun adına kayıtlı.
            </p>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Kullanılan teknolojiler">
              {STACK.map((t) => (
                <li key={t} className="rounded-full border border-sc-border px-2.5 py-0.5 text-xs text-sc-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-sc-border bg-sc-surface">
          <div className="sc-container sc-section">
            <h2 className="sc-h2 max-w-3xl">
              Sizin kurumunuz için de <span className="sc-em">aynısını yapalım mı?</span>
            </h2>
            <p className="sc-lead mt-5 max-w-2xl">
              Önce işinizi dinleriz, sonra yazılı kapsam ve teklif veririz. Siz onaylamadan hiçbir iş
              başlamaz.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/web-sitesi#gorusme" className="sc-btn sc-btn--primary">
                Görüşme ayarla
              </Link>
              <Link href="/site-kontrol" className="sc-btn sc-btn--secondary">
                Sitenizi ücretsiz kontrol edin
              </Link>
            </div>
          </div>
        </section>
      </main>
      <ScFooter />
    </div>
  );
}
