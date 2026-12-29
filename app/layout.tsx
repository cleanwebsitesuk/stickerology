import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const overpass = Overpass({
  variable: "--font-overpass",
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
    <html lang="en-GB" className={overpass.variable}>
      <body className="bg-white font-sans text-body antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
      <GoogleAnalytics gaId="G-S08F2GP94G" />
    </html>
  );
}
