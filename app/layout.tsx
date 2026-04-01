import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZAWIMA — Zimbabwe Association of Women in Mining Associations",
  description:
    "ZAWIMA is a national membership-based organization empowering women and girls in Zimbabwe's mining sector through advocacy, capacity building, and sustainable development.",
  keywords: [
    "ZAWIMA",
    "Zimbabwe women mining",
    "women in mining",
    "mining association Zimbabwe",
    "female miners Zimbabwe",
    "artisanal mining",
  ],
  authors: [{ name: "ZAWIMA" }],
  openGraph: {
    title: "ZAWIMA — Empowering Women in Zimbabwe's Mining Sector",
    description:
      "A national membership-based organization championing equity, empowerment and sustainability in Zimbabwe's mining industry.",
    type: "website",
    locale: "en_ZW",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAWIMA — Zimbabwe Association of Women in Mining",
    description:
      "Empowering Women & Girls in Zimbabwe's Mining Sector through 35+ member associations.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0d0d0d] text-[#f5f0e8] antialiased overflow-x-hidden">
        <Navbar />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
