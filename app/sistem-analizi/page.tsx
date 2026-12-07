import type { Metadata } from "next";
import SistemAnalizi from "@/components/sistem/SistemAnalizi";

export const metadata: Metadata = {
  title: "Ücretsiz Sistem Analizi | Daha Az Program, Tek Sistem",
  description:
    "Birkaç soruda işinizin nasıl yürüdüğünü çıkaralım: hangi programlara ne ödüyorsunuz, nerede elle iş yapıyorsunuz. Sonunda size uygun sistemin özetini görün.",
  alternates: { canonical: "/sistem-analizi" },
};

export default function SistemAnaliziPage() {
  return <SistemAnalizi />;
}
