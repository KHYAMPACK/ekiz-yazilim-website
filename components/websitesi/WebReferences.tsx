import Image from "next/image";
import Link from "next/link";
import WebReveal from "./WebReveal";

/** Live reference sites with a screenshot in /public/works (Anaşehir has its own case study). */
const OTHERS = [
  {
    name: "Lider Çocuklar Anaokulu",
    meta: "Anaokulu · Denizli",
    href: "https://www.denizlilidercocuklaranaokulu.com",
    img: "/works/lider-desktop.png",
  },
  {
    name: "Özel Başak Akademi",
    meta: "Eğitim kurumu",
    href: "https://basakakademi20.com",
    img: "/works/basak-desktop.png",
  },
  {
    name: "Lila Boutique",
    meta: "E-ticaret · giyim",
    href: "https://www.lilaboutiquedenizli.com",
    img: "/works/lila-desktop.png",
  },
] as const;

export default function WebReferences() {
  return (
    <section
      id="isler"
      className="border-t border-sc-border bg-sc-bg"
      aria-labelledby="web-isler-title"
    >
      <div className="sc-container py-16 sm:py-24">
        <WebReveal>
          <p className="sc-eyebrow mb-4">Yayındaki işler</p>
          <h2 id="web-isler-title" className="sc-h2 max-w-3xl">
            Yayındaki işlerden <span className="sc-em">birkaçı.</span>
          </h2>
        </WebReveal>

        <WebReveal delay={0.06}>
          <article className="sc-card sc-card--lg mt-10 grid gap-8 overflow-hidden p-5 sm:p-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12">
            <Link
              href="/isler/anasehir-koleji"
              className="group block overflow-hidden rounded-2xl border border-sc-border bg-sc-surface"
              aria-label="Anaşehir Koleji vaka çalışmasını oku"
            >
              <Image
                src="/works/anasehir-home.jpg"
                alt="Anaşehir Koleji’nin yayındaki web sitesi"
                width={1440}
                height={900}
                className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </Link>
            <div>
              <p className="sc-eyebrow">Vaka çalışması · Özel okul, Ankara</p>
              <h3 className="sc-h3 mt-3">Anaşehir Koleji</h3>
              <p className="sc-body mt-3 !text-sm">
                Anaokulundan ortaokula uzanan özel okul için 17 sayfalık kurumsal site, bursluluk ve
                iş başvuru formları ve bunların düştüğü bir yönetim paneli. Yayında, aylık bakımla
                devam ediyor.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-sc-text/85">
                {[
                  "Sınava kalan süreyi gösteren bursluluk başvurusu",
                  "İş başvurusu: özgeçmişler özel depoda",
                  "Okulun adına kayıtlı alan adı ve hesaplar",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sc-accent" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/isler/anasehir-koleji" className="sc-btn sc-btn--primary">
                  Vaka çalışmasını oku
                </Link>
                <a
                  href="https://anasehirkoleji.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sc-btn sc-btn--ghost"
                >
                  Siteyi gör
                </a>
              </div>
            </div>
          </article>
        </WebReveal>

        <WebReveal delay={0.1}>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {OTHERS.map((o) => (
              <li key={o.href}>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sc-card block overflow-hidden"
                >
                  <Image
                    src={o.img}
                    alt={`${o.name} web sitesi`}
                    width={1280}
                    height={720}
                    className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 340px"
                  />
                  <div className="px-5 py-4">
                    <p className="sc-h3 !text-lg">{o.name}</p>
                    <p className="mt-1 text-sm text-sc-muted">{o.meta} · Yayında</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-sc-muted">
            Tüm işler ve kullanılan teknolojiler{" "}
            <Link href="/isler" className="text-sc-accent-text underline underline-offset-4">
              İşler
            </Link>{" "}
            sayfasında.
          </p>
        </WebReveal>
      </div>
    </section>
  );
}
