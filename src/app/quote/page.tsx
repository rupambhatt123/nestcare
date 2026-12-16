import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Quote from "@/components/Quote";
import FAQ from "@/components/Faq";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const quoteComponents = template.pages.quote.components;

export default function QuotePage() {
  const pageBanner = bannerMeta.pages.quote;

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

      {quoteComponents.map((item) => {
        switch (item.key) {
          case "Quote":
            return (
              <Quote
                key={item.key}
                data={sections.Quote.variants.NestQuote1}
                phone={typedData.common.phone}
                email={typedData.common.email}
              />
            );
          case "FAQ":
            return (
              <FAQ
                key={item.key}
                data={sections.FAQ.variants.NestFAQ1}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}