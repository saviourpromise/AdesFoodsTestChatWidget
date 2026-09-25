import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ades Foods",
  description: "Premium African & Caribbean Foods",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        {children}
        <Script
          src="https://widgets.easyappz.com/widget.js?client=adesfoods"
          strategy="afterInteractive"
        />
        <Script
          src="https://widgets.easyappz.com/voice-widget.js?client=ades"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
