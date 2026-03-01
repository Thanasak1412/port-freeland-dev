import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/json-ld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.dev'),
  title: {
    default: "Developer Portfolio",
    template: "%s | Developer Portfolio",
  },
  description: "Senior Full-Stack Engineer Portfolio built with Next.js and Tailwind CSS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.dev",
    siteName: "Developer Portfolio",
    title: "Developer Portfolio",
    description: "Senior Full-Stack Engineer Portfolio built with Next.js and Tailwind CSS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Developer Portfolio",
    description: "Senior Full-Stack Engineer Portfolio built with Next.js and Tailwind CSS",
    creator: "@developer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Analytics />
          <JsonLd />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
