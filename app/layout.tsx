import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "Osonsoft | Idea Today. App in 2 Weeks.",
  description:
    "Transform your concept into a launch-ready mobile app in just 14 days — fast, polished, and built to scale. US-based development agency focused on rapid, high-quality app development.",
  keywords:
    "mobile app development, rapid app development, MVP development, startup app development, iOS app, Android app, US-based development agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body
        className={`${figtree.variable} font-figtree antialiased bg-[#FBFBFD] text-[#1D1D1F] min-h-screen flex flex-col`}
      >
        <Nav />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
