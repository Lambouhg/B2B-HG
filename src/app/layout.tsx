import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { RouteLoader } from "@/components/site/route-loader";
import { InquiryProvider } from "@/lib/inquiry/inquiry-context";
import { InquiryDrawer } from "@/components/inquiry/inquiry-drawer";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema } from "@/lib/seo/schema";
import { BASE_URL } from "@/lib/seo/base-url";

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
  metadataBase: new URL(BASE_URL),
  title: {
    /** Default title for pages that don't set their own — keyword-rich,
     *  ≤60 chars, leads with the primary search intent. */
    default: "Outdoor Furniture Manufacturer Vietnam · OEM ODM · Hoang Gia",
    /** Sub-pages should set `title: { absolute: "..." }` for full SEO
     *  control. Pages using `title: "X"` get this template applied. */
    template: "%s · Hoang Gia Furniture Vietnam",
  },
  description:
    "Outdoor furniture manufacturer and OEM/ODM partner for global brands. Aluminum, steel, wood, poly-wood, fabric, PE wicker. 17+ years, FSC and BSCI certified. Gia Lai, Vietnam.",
  applicationName: "Hoang Gia Furniture",
  authors: [{ name: "Hoang Gia Co., Ltd.", url: BASE_URL }],
  generator: "Next.js",
  keywords: [
    "outdoor furniture manufacturer Vietnam",
    "OEM outdoor furniture",
    "ODM outdoor furniture",
    "aluminum outdoor furniture",
    "PE wicker furniture",
    "FSC certified outdoor furniture",
    "hospitality outdoor furniture",
    "Hoang Gia Furniture",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    siteName: "Hoang Gia Furniture",
    locale: "en_US",
    url: BASE_URL,
    title: "Outdoor Furniture Manufacturer Vietnam · OEM ODM · Hoang Gia",
    description:
      "Outdoor furniture manufacturer and OEM/ODM partner for global brands. 17+ years of craft from Gia Lai, Vietnam.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Outdoor Furniture Manufacturer Vietnam · OEM ODM · Hoang Gia",
    description:
      "OEM/ODM outdoor furniture from Gia Lai, Vietnam. Aluminum, steel, wood, wicker. FSC and BSCI certified.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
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
          <RouteLoader />
        </InquiryProvider>
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
