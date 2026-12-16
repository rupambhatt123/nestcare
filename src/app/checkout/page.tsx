import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Quote from "@/components/Quote";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const checkoutComponents = template.pages.checkout.components;

export default function CheckoutPage() {
  return (
    <>
      {checkoutComponents.map((item) => {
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
          default:
            return null;
        }
      })}
    </>
  );
}
