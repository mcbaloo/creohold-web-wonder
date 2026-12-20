import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/QueryProvider";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: { default: "CreoHold", template: "%s - CreoHold" },
  description: "A digital wallet for local currency and crypto. Hold, convert and move money across borders, all in one place.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: { url: "/icon.svg", type: "image/svg+xml" },
  },
  openGraph: {
    title: "CreoHold - Hold value, move freely.",
    description: "A digital wallet for local currency and crypto. Hold, convert and move money across borders, all in one place.",
    url: "https://creohold.com",
    siteName: "CreoHold",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CreoHold - Hold value, move freely.",
    description: "A digital wallet for local currency and crypto. Hold, convert and move money across borders, all in one place.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="skip-link">Skip to main content</a>
        <SmoothScroll>
          <QueryProvider>
            <NavBar />
            <main id="main">{children}</main>
            <Footer />
          </QueryProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
