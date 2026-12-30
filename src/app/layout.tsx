import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#101B35",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://skilqu.id"),
  title: "Template CV ATS Gratis: Lolos Screening 15 Menit | Skilqu",
  description:
    "CV sering ditolak sistem ATS? Download template CV ATS gratis (Word) + video 15 menit bedah CV tanpa pengalaman. Ambil Free Starter Kit Skilqu!",
  keywords: [
    "template cv ats gratis",
    "template cv ats word",
    "cv tanpa pengalaman kerja dan organisasi",
    "template cv ats",
    "contoh cv tanpa pengalaman kerja",
    "skilqu",
    "cv mahasiswa",
  ],
  authors: [{ name: "Skilqu Growth Team" }],
  creator: "Skilqu",
  publisher: "Skilqu",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Template CV ATS Gratis: Lolos Screening 15 Menit | Skilqu",
    description:
      "Dapatkan template CV ATS gratis dalam format Word, video bedah CV 15 menit, dan Action Verbs List untuk mahasiswa tanpa pengalaman kerja.",
    url: "https://skilqu.id/template-cv-ats-gratis",
    siteName: "Skilqu",
    images: [
      {
        url: "/images/preview-template-cv-ats-gratis-word.png",
        width: 1200,
        height: 900,
        alt: "Preview template CV ATS gratis format Word untuk mahasiswa tanpa pengalaman di Skilqu",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Template CV ATS Gratis: Lolos Screening 15 Menit | Skilqu",
    description:
      "Download template CV ATS gratis (Word) + video 15 menit bedah CV tanpa pengalaman di Skilqu.",
    images: ["/images/preview-template-cv-ats-gratis-word.png"],
  },
  alternates: {
    canonical: "https://skilqu.id/template-cv-ats-gratis",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-warm-white text-charcoal font-sans antialiased overflow-x-hidden selection:bg-emerald/20 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
