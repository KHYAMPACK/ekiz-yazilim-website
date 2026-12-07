import type { Metadata } from "next";
import SistemAnalizi from "@/components/sistem/SistemAnalizi";

export const metadata: Metadata = {
  title: "Ücretsiz Sistem Analizi | İşiniz Siz Olmadan da Yürüsün",
  description:
    "Siparişler, müşteriler, randevular, hesaplar… Hepsini yapay zekâ destekli, işinize özel tek bir sistemde topluyoruz. Birkaç soruda ücretsiz sistem analizinizi görün.",
  alternates: { canonical: "/sistem-analizi" },
};

export default function SistemAnaliziPage() {
  return <SistemAnalizi />;
}
