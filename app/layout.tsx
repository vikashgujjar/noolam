import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/BackToTop";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { StoreProvider } from "@/components/Store";
import "./globals.css";

// Latin only: latin-ext was an extra 83 KB on every page just for the ₹ sign, which the fallback fonts draw well.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "NOOLAM · Kanchipuram Silk Sarees", template: "%s · NOOLAM" },
  description:
    "Kanjivaram silk in heritage colours, bordered in real zari and finished by hand. Browse styled looks, the rack and the bridal collection.",
};

export const viewport: Viewport = { themeColor: "#2c0b16" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Before first paint: if the welcome loader already played in this tab, hide it so the page shows at once. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('noolam-seen'))document.documentElement.setAttribute('data-seen','')}catch(e){}",
          }}
        />
      </head>
      <body>
        <StoreProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Navbar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <BagDrawer />
          <BackToTop />
        </StoreProvider>
      </body>
    </html>
  );
}
