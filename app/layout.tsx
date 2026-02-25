import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Logo Generator — Create stunning logos instantly",
  description:
    "Generate professional logos with AI in seconds. Describe your brand, pick a style, and download your custom logo.",
  keywords: ["logo generator", "AI logo", "brand identity", "logo design", "artificial intelligence"],
  openGraph: {
    title: "AI Logo Generator",
    description: "Create stunning logos with AI in seconds",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
