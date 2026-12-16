import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";

const typedData = websiteData as unknown as WebsiteData;
const sections = typedData.categories.HomeServices.sections;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const contactData = sections.Contact.variants.NestContact1;

export default function ContactPage() {
  const pageBanner = bannerMeta.pages.contact;

  return (
    <div>
      <PageBanner
        title={
          pageBanner.titleHighlight
            ? `${pageBanner.title} ${pageBanner.titleHighlight}`
            : pageBanner.title
        }
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: pageBanner.currentLabel },
        ]}
      />

      <Contact data={contactData} />
    </div>
  );
}

