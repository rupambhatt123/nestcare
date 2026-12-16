import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import FAQ from "@/components/Faq";
import Quote from "@/components/Quote";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const faqComponents = template.pages.faq.components;

export default function FaqPage() {
  return (
    <>
      {faqComponents.map((item) => {
        switch (item.key) {
          case "FAQ":
            return (
              <FAQ
                key={item.key}
                data={sections.FAQ.variants.NestFAQ1}
              />
            );
          case "Quote":
            return (
              <Quote
                key={item.key}
                data={sections.Quote.variants.NestQuote1}
                phone={typedData.common.phone}
                email={typedData.common.email}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}