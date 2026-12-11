import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

export const metadata: Metadata = {
  title: "NOOLAM · Kanchipuram Silk Sarees",
  description:
    "Kanjivaram silk in heritage colours, bordered in real zari and finished by hand. Browse styled looks, the rack and the bridal collection.",
};

export const viewport: Viewport = { themeColor: "#2c0b16" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
