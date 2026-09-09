import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://grinbid.com"),
  title: "Grinbid — Buy for Less, Sell for Free",
  description:
    "Your social marketplace for buying and selling. Shop electronics, fashion, and more with secure payments and buyer protection.",
  keywords: ["marketplace", "buy", "sell", "Grinbid", "Nigeria", "social commerce"],
  icons: {
    icon: "/app-icon.png",
    apple: "/app-icon.png",
  },
  openGraph: {
    title: "Grinbid — Buy for Less, Sell for Free",
    description:
      "Your social marketplace for buying and selling with secure payments and buyer protection.",
    siteName: "Grinbid",
    type: "website",
    images: [
      {
        url: "/app-icon.png",
        width: 512,
        height: 512,
        alt: "Grinbid",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Grinbid — Buy for Less, Sell for Free",
    description:
      "Your social marketplace for buying and selling with secure payments and buyer protection.",
    images: ["/app-icon.png"],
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
