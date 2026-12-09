import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CookieConsent from "@/components/shared/CookieConsent";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "Empowering Humans — Software de Recursos Humanos y Control Horario",
  description:
    "Centraliza fichajes inmutables, turnos, expedientes digitales y firma electrónica en una sola plataforma SaaS diseñada para el mercado laboral español.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "Empowering Humans — Software de RR.HH. y Control Horario",
    description:
      "Control horario legal, ficha digital, auditoría RGPD y firma de documentos en una sola plataforma para empresas en España.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Empowering Humans — Plataforma SaaS de Recursos Humanos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Empowering Humans — Software de RR.HH. y Control Horario",
    description:
      "Control horario legal, ficha digital, auditoría RGPD y firma de documentos en una sola plataforma.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0c10] text-zinc-50 font-sans selection:bg-[#ff4d6d] selection:text-white relative">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
