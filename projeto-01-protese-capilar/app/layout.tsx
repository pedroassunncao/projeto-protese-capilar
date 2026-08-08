import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pamela Dantas | Prótese Capilar",
  description: "Landing page demonstrativa para serviço premium de prótese capilar."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
