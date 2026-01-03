import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ZenMail - Enterprise Business Email Hosting",
  description:
    "Professional business email hosting with advanced security, 99.9% uptime, and 24/7 support. Get started from ₹9/month.",
  keywords: [
    "business email",
    "email hosting",
    "professional email",
    "custom domain email",
    "enterprise email",
    "secure email",
  ],
  authors: [{ name: "ZenMail" }],
  creator: "ZenMail",
  publisher: "ZenMail",
  metadataBase: new URL("https://zenmail.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenmail.com",
    siteName: "ZenMail",
    title: "ZenMail - Enterprise Business Email Hosting",
    description:
      "Professional business email hosting with advanced security, 99.9% uptime, and 24/7 support.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ZenMail",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenMail - Enterprise Business Email Hosting",
    description:
      "Professional business email hosting with advanced security, 99.9% uptime, and 24/7 support.",
    images: ["/og-image.png"],
    creator: "@zenmail",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
