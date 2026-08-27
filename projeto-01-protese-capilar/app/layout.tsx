import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pamela Dantas | Prótese Capilar",
  description: "Landing page demonstrativa para apresentação de serviços de prótese capilar, avaliação e manutenção.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Prótese Capilar | Landing page demonstrativa",
    description: "Projeto de frontend com conteúdo de serviço, FAQ acessível e contato configurável.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Prótese Capilar — Landing page demonstrativa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prótese Capilar | Landing page demonstrativa",
    description: "Projeto de frontend com conteúdo de serviço, FAQ acessível e contato configurável.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
