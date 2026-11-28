/**
 * One-page A4 introduction (tanıtım kataloğu) for sharing over WhatsApp or email.
 * Usage: node scripts/export-katalog.mjs
 * Writes brand/katalog/ekiz-yazilim-tanitim.pdf and .png
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch } from "puppeteer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "brand/katalog");
const fontUrl = `data:font/ttf;base64,${(
  await readFile(path.join(root, "brand/exports/fonts/SpaceGrotesk.ttf"))
).toString("base64")}`;
const CORE =
  "M29.9 12H73.7L84.6 30.8H40.8L51.7 50L40.8 69.1H84.6L73.7 87.9H29.9L19 69.1L29.9 50L19 30.8L29.9 12Z";

const services = [
  ["Web sitesi", "Okul, kurum, dükkân ya da kişisel site. Tasarımdan yayına kadar."],
  ["Online mağaza", "Ürün, ödeme, kargo ve sipariş takibi."],
  ["Uygulama ve panel", "Öğrenci takibi, randevu, stok, müşteri kaydı gibi işe özel sistemler."],
  ["Başka bir şey", "QR menü, form, eski sitenin düzeltilmesi ya da aklınızdaki herhangi bir iş."],
];

const works = [
  ["Anaşehir Koleji", "Ankara'da özel okul için kurumsal site ve kayıt formları"],
  ["Scholares", "Okullar için yoklama, deneme analizi ve veli bildirimleri uygulaması"],
  ["Cortisstyle", "Butiklerin kendi online mağazasını açtığı e&#8209;ticaret altyapısı"],
  ["Atlas Eğitim Kurumu", "LGS hazırlık kurumu için site ve ön kayıt"],
  ["Lila Boutique", "Denizli'de giyim mağazası için online mağaza"],
  ["Agile Auto Parts", "ABD'de oto yedek parça mağazası için geliştirme ve SEO"],
];

const html = `<!doctype html><html lang="tr"><meta charset="utf-8"><style>
@font-face{font-family:SG;src:url("${fontUrl}");font-weight:300 700}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:210mm;height:297mm}
body{font-family:SG,sans-serif;color:#141413;background:#f6f3ec;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;display:flex;flex-direction:column;overflow:hidden}
header{background:#121211;color:#f3f0e8;padding:10mm 16mm 9mm;display:flex;align-items:center;gap:7mm;position:relative}
header::after{content:"";position:absolute;inset:0;background:radial-gradient(60% 140% at 85% 0%,rgba(229,138,92,.22),transparent 70%);pointer-events:none}
.tile{width:20mm;height:20mm;flex:none}
.brand{font-size:13pt;color:#a9a69c;letter-spacing:.01em}
h1{font-size:30pt;font-weight:600;letter-spacing:-.03em;line-height:1.05}
.intro{font-size:12pt;line-height:1.55;color:#d9d5ca;margin-top:3mm;max-width:130mm}
main{flex:1;padding:7mm 16mm 4mm;display:flex;flex-direction:column;gap:5.5mm}
h2{font-size:14pt;font-weight:600;letter-spacing:-.01em;margin-bottom:3mm;display:flex;align-items:center;gap:3mm}
h2::before{content:"";width:3mm;height:3mm;border-radius:1mm;background:#e58a5c}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.card{background:#fff;border:1px solid #e6e1d6;border-radius:3mm;padding:3.5mm 5mm}
.card b{display:block;font-size:11.5pt;font-weight:600;margin-bottom:1.2mm}
.card span{font-size:10pt;line-height:1.45;color:#55534d}
.talk{background:#121211;color:#f3f0e8;border-radius:3mm;padding:5mm 7mm;font-size:11pt;line-height:1.55}
.talk b{color:#e58a5c;font-weight:600}
ul.works{list-style:none;display:grid;grid-template-columns:1fr 1fr;column-gap:8mm;row-gap:2.5mm}
ul.works li{font-size:10pt;line-height:1.4;color:#55534d;border-left:2px solid #e58a5c;padding-left:3mm}
ul.works li b{display:block;color:#141413;font-size:11pt;font-weight:600}
.open{font-size:11.5pt;line-height:1.55}
footer{flex:none;background:#e58a5c;color:#141413;padding:6mm 16mm;display:flex;justify-content:space-between;align-items:center}
footer .name{font-size:13pt;font-weight:600}
footer .lines{display:grid;grid-template-columns:auto auto auto;column-gap:8mm;row-gap:3mm;font-size:10.5pt;font-weight:500}
footer .lines .wide{grid-column:span 2}
footer a{color:inherit;text-decoration:none}
footer .lines div span{display:block;font-size:8.5pt;font-weight:400;opacity:.75}
</style><div class="page">
<header>
<svg class="tile" viewBox="0 0 100 100"><rect width="100" height="100" rx="26" fill="#e58a5c"/><path transform="translate(50 50) scale(.58) translate(-51.8 -50)" fill="#141413" d="${CORE}"/></svg>
<div>
<div class="brand">Ekiz Yazılım</div>
<h1>Merhaba, ben Mert.</h1>
<p class="intro">İşletmeler için web sitesi, uygulama ve dijital sistemler yapıyorum. Tasarımı, yazılımı ve yayına almayı kendim yapıyorum; işiniz bitince de yanınızdayım.</p>
</div>
</header>
<main>
<section>
<h2>Neler yapıyorum</h2>
<div class="grid">${services.map(([t, d]) => `<div class="card"><b>${t}</b><span>${d}</span></div>`).join("")}</div>
</section>
<div class="talk">Listede olmayan bir şey de olabilir. İşinizde bir sorun varsa önce <b>konuşalım</b>. Sorunu birlikte netleştirelim, sonra neye ihtiyacınız olduğuna karar verelim. Bazen bir site, bazen küçük bir araç, bazen hiçbiri.</div>
<section>
<h2>Yaptığım işlerden</h2>
<ul class="works">${works.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join("")}</ul>
</section>
<section>
<h2>Tanışmaya da açığım</h2>
<p class="open">Yazılım ya da teknoloji alanında çalışan biri varsa staj, ortak bir iş ya da sadece sohbet için tanışmak isterim. Öğrenmeye ve yeni şeyler denemeye her zaman açığım.</p>
</section>
</main>
<footer>
<div class="name">Mert Ekiz</div>
<div class="lines">
<div><span>Telefon / WhatsApp</span>+90 551 599 81 56</div>
<div><span>E-posta</span><a href="mailto:ekizmert3@gmail.com">ekizmert3@gmail.com</a></div>
<div><span>Web</span><a href="https://ekizyazilim.com">ekizyazilim.com</a></div>
<div class="wide"><span>LinkedIn</span><a href="https://www.linkedin.com/in/mert-ekiz-4136b2254/">linkedin.com/in/mert-ekiz-4136b2254</a></div>
<div><span>GitHub</span><a href="https://github.com/KHYAMPACK">github.com/KHYAMPACK</a></div>
</div>
</footer>
</div></html>`;

await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, "katalog.html"), html);

const browser = await launch({
  executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.evaluateHandle("document.fonts.ready");
await page.pdf({ path: path.join(outDir, "ekiz-yazilim-tanitim.pdf"), format: "A4", printBackground: true });
// 794x1123 is A4 at 96dpi; scale 2 gives a sharp image for WhatsApp.
await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
await page.screenshot({ path: path.join(outDir, "ekiz-yazilim-tanitim.png"), fullPage: false });
const overflow = await page.evaluate(() => document.querySelector(".page").scrollHeight > document.querySelector(".page").clientHeight);
console.log("done; overflow:", overflow);
await browser.close();
