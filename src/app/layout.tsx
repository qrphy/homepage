import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.furkantitiz.dev"),
  alternates: {
    canonical: "https://www.furkantitiz.dev",
  },
  title: {
    default: "Furkan Titiz",
    template: "%s | Furkan Titiz",
  },
  description:
    "Software engineer building web and native iOS applications and designing multi-agent development workflows with project memory and verification.",
  keywords: [
    "Furkan Titiz",
    "Software Engineer",
    "Applied AI",
    "Agentic Systems",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Tailwind CSS",
    "Web Developer",
    "Co-Founder",
    "Stylefinden",
    "Portfolio",
    "Multi-Agent Development Workflows",
  ],
  openGraph: {
    title: "Furkan Titiz",
    description:
      "Software engineer building web and native iOS applications and designing multi-agent development workflows with project memory and verification.",
    url: "https://www.furkantitiz.dev",
    siteName: "Furkan Titiz",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Furkan Titiz — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Furkan Titiz",
    description:
      "Software engineer building web and native iOS applications and designing multi-agent development workflows with project memory and verification.",
    images: ["/opengraph-image"],
  },
  manifest: "/site.webmanifest?v=20261003-2",
  icons: {
    icon: [
      { url: "/favicon.ico?v=20261003-2", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-16x16.png?v=20261003-2", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=20261003-2", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png?v=20261003-2", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=20261003-2", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico?v=20261003-2",
  },
  authors: [{ name: "Furkan Titiz", url: "https://www.furkantitiz.dev" }],
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
        <GoogleAnalytics />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
