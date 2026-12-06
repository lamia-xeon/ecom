import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { Toaster } from "@/components/layout/Toaster";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { site } from "@/lib/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "WONK", "opsz"], display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Skincare Atelier`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.fullName, title: site.fullName, description: site.description, locale: "en_BD" },
  twitter: { card: "summary_large_image", title: site.fullName, description: site.description },
};

export const viewport: Viewport = { themeColor: "#f6f2ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchDialog />
        <Toaster />
        <ScrollToTop />
      </body>
    </html>
  );
}
