import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;

export const metadata: Metadata = {
  title: `${typedData.common.siteName} — ${typedData.common.tagline}`,
  description: sections.Banner.variants.NestBanner1.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const topbarKey = template.shared.Topbar as keyof typeof sections.Topbar.variants;
  const headerKey = template.shared.Header as keyof typeof sections.Header.variants;
  const footerKey = template.shared.Footer as keyof typeof sections.Footer.variants;

  const topbarData = sections.Topbar?.variants?.[topbarKey];
  const headerData = sections.Header?.variants?.[headerKey];
  const footerData = sections.Footer?.variants?.[footerKey];

  if (!topbarData || !headerData || !footerData) {
    throw new Error(
      `Missing shared section data: Topbar=${topbarKey} (${Boolean(topbarData)}), Header=${headerKey} (${Boolean(headerData)}), Footer=${footerKey} (${Boolean(footerData)})`
    );
  }

  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans font-normal tracking-[-0.02em] bg-white text-slate-900 antialiased overflow-x-hidden">
        <Topbar data={topbarData} />
        <Header data={headerData} siteName={typedData.common.siteName} />
        <main className="min-h-screen">{children}</main>
        <Footer
          data={footerData}
          siteName={typedData.common.siteName}
          tagline={typedData.common.tagline}
          logo={headerData.logo}
          navLinks={headerData.navLinks}
          socialLinks={typedData.common.socialLinks}
        />
      </body>
    </html>
  );
}