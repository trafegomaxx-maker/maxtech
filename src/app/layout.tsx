import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MAXTECH — Chaveiros em MDF 3mm personalizados",
  description:
    "Chaveiros em MDF 3mm (4 cm) personalizados com sua logo. Faça o upload, aprove a arte e receba em todo o Brasil.",
  metadataBase: new URL("http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
