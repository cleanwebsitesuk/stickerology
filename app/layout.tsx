import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin"],
});

const title =
  "Stickerology | Window stickers and signs for shops, taxis and more";
const description =
  "Durable, weather-resistant window stickers and signs for shops, taxis, homes and businesses: door, safety, food and vehicle signs, QR codes, and custom designs with your own wording and logo in any size.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stickerology.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Stickerology",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={archivo.variable}
      data-scroll-behavior="smooth"
    >
      <body className="bg-white font-sans text-body antialiased">
        {children}
      </body>
      <GoogleAnalytics gaId="G-S08F2GP94G" />
    </html>
  );
}
