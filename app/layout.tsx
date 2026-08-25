import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });
const siteUrl = "https://umbra-digital-studio.lucascarvalhoo237485.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Umbra Digital Studio | Criação de Sites Profissionais",
  description: "Sites profissionais, rápidos e personalizados. A Umbra une design, tecnologia e estratégia para criar experiências digitais pensadas para o seu negócio.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: siteUrl, siteName: "Umbra Digital Studio", title: "Umbra Digital Studio — Ideias ganham forma digital.", description: "Design, tecnologia e estratégia para criar sites profissionais e experiências digitais que fortalecem sua presença online.", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Umbra Digital Studio — Ideias ganham forma digital" }] },
  twitter: { card: "summary_large_image", title: "Umbra Digital Studio — Ideias ganham forma digital.", description: "Design, tecnologia e estratégia para criar sites profissionais e experiências digitais que fortalecem sua presença online.", images: ["/og.png"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#030405", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body className={space.variable}>{children}</body></html>;
}
