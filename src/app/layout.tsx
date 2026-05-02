import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Porsche 911 | The Cinematic Experience",
  description: "A hyper-premium, Apple-level scrollytelling experience for the Porsche 911.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-porsche-black text-white selection:bg-porsche-red/30">
        {children}
      </body>
    </html>
  );
}
