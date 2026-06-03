import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { InquiryProvider } from "@/lib/inquiry/inquiry-context";
import { InquiryDrawer } from "@/components/inquiry/inquiry-drawer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hoang Gia Furniture — Premium Outdoor Furniture Manufacturer",
    template: "%s · Hoang Gia Furniture",
  },
  description:
    "Crafted outdoor living, manufactured in Vietnam. OEM/ODM partner for premium global brands. 17+ years of expertise, FSC and BSCI certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <InquiryProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <InquiryDrawer />
        </InquiryProvider>
      </body>
    </html>
  );
}
