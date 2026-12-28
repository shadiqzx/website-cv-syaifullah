import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://shadiqzx.github.io";
const siteTitle =
  "Syaifullah Asshadiq — Digital CV, Editor Video/Desain & Jasa Website";
const siteDescription =
  "Curriculum Vitae Digital interaktif milik Syaifullah Asshadiq (Shadiqzx / Bang Ipul) — Jasa Editor Foto & Video (Online/Offline Terjun Langsung), Siap Remote Working Desain Gambar & Video Editing, serta Jasa Pembuatan Website (Nikahan, Acara Formal, Web Ucapan Ultah & Komersial).";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Syaifullah Asshadiq",
    "Shadiqzx",
    "poelnextdoor",
    "Bang Ipul",
    "CV Syaifullah Asshadiq",
    "Jasa Editor Video Online Offline",
    "Remote Desain Gambar",
    "Remote Video Editing",
    "Jasa Pembuatan Website",
    "Website Undangan Pernikahan",
    "Website Acara Formal",
    "Web Ucapan Ultah",
    "Website Komersial",
    "Digital CV",
  ],
  authors: [{ name: "Syaifullah Asshadiq", url: siteUrl }],
  creator: "Syaifullah Asshadiq",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo-sa.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/images/logo-sa.png",
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: `${siteUrl}/`,
    siteName: "Syaifullah Asshadiq — Digital CV",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/social/profile-formal.jpg",
        width: 400,
        height: 400,
        alt: "Syaifullah Asshadiq",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/social/profile-formal.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050914] text-[#f8fafc] selection:bg-cyan-400 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
