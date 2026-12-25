import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://uniquesolutions.dpdns.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Unique Solutions | Reliable IT, Software & Hardware Services",
    template: "%s | Unique Solutions",
  },
  description:
    "Unique Solutions provides end-to-end IT services across India: custom software development, data analysis, network configuration, CCTV installation, laptop & computer sales and repair, IT consultancy, and practical internships.",
  keywords: [
    "Unique Solutions",
    "IT services India",
    "software development",
    "data analysis",
    "network configuration",
    "CCTV installation",
    "laptop repair",
    "computer sales",
    "IT consultancy",
    "IT internships",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Unique Solutions",
    title: "Unique Solutions | Reliable IT, Software & Hardware Services",
    description:
      "End-to-end technology partner for businesses and individuals—software development, data analysis, networking, CCTV security, computer repair, IT consultancy, and internships.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unique Solutions | Reliable IT, Software & Hardware Services",
    description:
      "End-to-end technology partner for businesses and individuals—software, data, networking, CCTV, hardware repair, and IT consultancy.",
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
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
