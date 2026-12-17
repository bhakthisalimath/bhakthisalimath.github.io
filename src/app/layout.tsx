import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/site/Footer";
import { SITE_URL } from "@/data/catalog";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Bhakthi Salimath · Software engineer", template: "%s · Bhakthi Salimath" },
  description:
    "Portfolio of Bhakthi Salimath, a Computer Science student at the University of Sydney who builds computer vision, full-stack web and iOS apps, often at hackathons.",
  openGraph: { type: "website", siteName: "Bhakthi Salimath", locale: "en_AU", url: "/", images: [{ url: "/og/site.png", width: 1200, height: 630, alt: "Bhakthi Salimath, software engineer" }] },
  twitter: { card: "summary_large_image", images: ["/og/site.png"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0d0f12", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
