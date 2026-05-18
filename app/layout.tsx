import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StreamBox - Premium Movies & TV Shows",
  description: "Watch your favorite movies and TV shows securely on StreamBox.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#0B0B0F]">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,800,700,500,400&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased selection:bg-primary/30 selection:text-white bg-[#0B0B0F] text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
