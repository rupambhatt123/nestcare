import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Quote from "@/components/Quote";
import FAQ from "@/components/Faq";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const bookComponents = template.pages.book.components;

export default function BookPage() {
  return (
    <>
      {bookComponents.map((item) => {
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
    </>
  );
}

