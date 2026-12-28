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
  "Syaifullah Asshadiq — Digital CV, Content Media & Web/IoT Developer";
const siteDescription =
  "Curriculum Vitae Digital interaktif milik Syaifullah Asshadiq (Shadiqzx / Bang Ipul) — Content Media Specialist, Desainer Grafis, Kreator YouTube, dan Mahasiswa S1 Teknik Informatika STMIK Pranata Indonesia Bekasi.";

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
    "Digital CV",
    "Content Media Specialist",
    "Desainer Grafis Bekasi",
    "STMIK Pranata Indonesia",
    "E-KASRT",
  ],
  authors: [{ name: "Syaifullah Asshadiq", url: siteUrl }],
  creator: "Syaifullah Asshadiq",
  alternates: {
    canonical: `${siteUrl}/`,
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
      <body className="min-h-full bg-[#0b1620] text-[#faf6ee] selection:bg-[#f2b705] selection:text-[#0b1620]">
        {children}
      </body>
    </html>
  );
}
