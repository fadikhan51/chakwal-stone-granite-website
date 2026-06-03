import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { Footer, Navbar } from "@/components/layout";
import { getCommonContent, getNavigationContent } from "@/lib/content";
import "@/styles/globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chakwal Stone & Granite Co.",
  description:
    "Premium Chakwal Stone, Marble & Granite for timeless architectural spaces.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [common, navigation] = await Promise.all([
    getCommonContent(),
    getNavigationContent(),
  ]);

  return (
    <html lang="en" className={`light ${manrope.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=block"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar common={common} navigation={navigation} />
        <main>{children}</main>
        <Footer common={common} navigation={navigation} />
      </body>
    </html>
  );
}
