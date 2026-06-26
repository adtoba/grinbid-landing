import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Grinbid — Buy for Less, Sell for Free",
  description:
    "Your social marketplace for buying and selling. Shop electronics, fashion, and more with secure payments and buyer protection.",
  keywords: ["marketplace", "buy", "sell", "Grinbid", "Nigeria", "social commerce"],
  openGraph: {
    title: "Grinbid — Buy for Less, Sell for Free",
    description:
      "Your social marketplace for buying and selling with secure payments and trusted escrow.",
    siteName: "Grinbid",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
