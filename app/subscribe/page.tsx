import type { Metadata } from "next";
import localFont from "next/font/local";
import { SubscribeClient } from "./SubscribeClient";

// Inter, the Grinbid app's font, self-hosted (latin subset) so the page
// looks like the app and doesn't depend on Google Fonts.
const inter = localFont({
  variable: "--font-gb",
  display: "swap",
  src: [
    { path: "./fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Inter-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Inter-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Seller plans - Grinbid",
  description:
    "Sell more on Grinbid. Seller plans give you more active listings, ID verification and a Verified badge, priority payouts and seller tools.",
  robots: { index: true, follow: true },
};

export default function SubscribePage() {
  return (
    <div className={`${inter.variable} gb flex min-h-[100dvh] flex-1 flex-col antialiased`}>
      <SubscribeClient />
    </div>
  );
}
