import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import CartLink from "@/components/CartLink";
import Footer from "@/components/Footer";
import "./globals.css";
import SiteMenu from "@/components/SiteMenu";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "AliciaChr · Illustrations et cartes",
  description: "Illustrations en séries limitées, cartes et livre de coloriage.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={cormorant.variable}>
      <body className="flex min-h-screen flex-col bg-paper font-serif text-ink antialiased">
        <SiteMenu />
        <CartLink />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}