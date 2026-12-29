import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin"],
});

const title = "Stickerology | Signs, custom signs and QR code stickers";
const description =
  "Signs and stickers for homes, businesses and vehicles. More than 200 designs in a range of sizes, with custom signs and QR code stickers made to order.";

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
    <html lang="en-GB" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-body antialiased">
        {children}
      </body>
      <GoogleAnalytics gaId="G-S08F2GP94G" />
    </html>
  );
}
