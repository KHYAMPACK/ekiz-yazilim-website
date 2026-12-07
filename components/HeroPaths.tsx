import Link from "next/link";
import { works } from "@/lib/works";

const services = [
  {
    title: "Web sitesi",
    body: "Okul, kurum, dükkân ya da kişisel site. Tasarımdan yayına kadar.",
    example: "Örnek: Anaşehir Koleji, Atlas Eğitim",
    href: "/web-sitesi",
  },
  {
    title: "Online mağaza",
    body: "Ürün, ödeme, kargo ve sipariş takibi.",
    example: "Örnek: Lila Boutique, Tohumluktan",
    href: "/e-ticaret",
  },
  {
    title: "Uygulama ve panel",
    body: "Öğrenci takibi, randevu, stok, müşteri kaydı gibi işe özel sistemler.",
    example: "Örnek: Scholares, Cortisstyle",
    href: "/egitim",
  },
  {
    title: "Başka bir şey",
    body: "QR menü, form, eski sitenin düzeltilmesi ya da aklınızdaki herhangi bir iş.",
    example: "Ne gerektiğini birlikte bulalım",
    href: "/#iletisim",
  },
];

const cardClass =
  "group sc-card relative flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6";
const stretched =
  "after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none";

export default function HeroPaths() {
  return (
    <section id="ust" className="relative overflow-hidden">
      <div className="sc-glow pointer-events-none absolute inset-0 z-0" />
      <div className="sc-grid pointer-events-none absolute inset-0 z-0" />

      <div className="sc-container relative z-10 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="sc-h1">
            Web sitesi, online mağaza ve{" "}
            <span className="sc-em">işinize özel yazılım</span> yapıyoruz.
          </h1>
          <p className="sc-lead mx-auto mt-5 max-w-2xl">
            QR menüden okul yönetim sistemine kadar. Listede olmayan bir şeyse
            önce konuşalım; sorunu birlikte netleştirip neye ihtiyacınız
            olduğuna karar verelim.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className={cardClass}>
              <h2 className="sc-h3">
                <Link href={s.href} className={stretched}>
                  {s.title}
                </Link>
              </h2>
              <p className="sc-body mt-2 flex-1 !text-sm">{s.body}</p>
              <p className="mt-5 text-[0.8125rem] text-sc-muted">{s.example}</p>
              <span
                aria-hidden
                className="mt-3 text-sc-accent-text transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </article>
          ))}
          <article
            className={`${cardClass} sm:col-span-2 lg:col-span-4 sm:flex-row sm:items-center sm:gap-6`}
          >
            <div className="flex-1">
              <h2 className="sc-h3">
                <Link href="/sistem-analizi" className={stretched}>
                  İşinizin en çok çalışan elemanı siz misiniz?
                </Link>
              </h2>
              <p className="sc-body mt-2 !text-sm">
                Siparişten hesaba her şeyi yapay zekâ destekli, işinize özel tek
                bir sistemde toplayalım. Ücretsiz sistem analizi, 3 dakika.
              </p>
            </div>
            <span
              aria-hidden
              className="mt-4 inline-flex shrink-0 items-center gap-2 font-medium text-sc-accent-text transition-transform duration-300 group-hover:translate-x-1 sm:mt-0"
            >
              Analize başla →
            </span>
          </article>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-[0.9375rem] sm:flex-row sm:gap-8">
          <Link
            href="/isler"
            className="group inline-flex items-center gap-3 font-medium text-sc-text hover:text-sc-accent-text"
          >
            Yaptığım işleri gör
            <span className="text-sc-muted">{works.length} proje</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <Link
            href="/#iletisim"
            className="text-sc-muted underline-offset-4 hover:text-sc-text hover:underline"
          >
            Başka bir işiniz mi var? Yazın, konuşalım.
          </Link>
        </div>
      </div>
    </section>
  );
}
