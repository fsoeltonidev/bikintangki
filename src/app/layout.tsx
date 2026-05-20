import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Bikin Tangki - Spesialis Karoseri Mobil Tangki",
    template: "%s | Bikin Tangki",
  },
  description: "Karoseri Tangki Terpercaya untuk Kualitas Terbaik. Dipercaya oleh perusahaan dan instansi pemerintah di seluruh Indonesia.",
  openGraph: {
    title: "Bikin Tangki - Spesialis Karoseri Mobil Tangki",
    description: "Karoseri Tangki Terpercaya untuk Kualitas Terbaik.",
    url: "https://bikintangki.com",
    siteName: "Bikin Tangki",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bikin Tangki",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
