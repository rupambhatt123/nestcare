import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/Faq";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const myBookingsComponents = template.pages.myBookings.components;

export default function MyBookingsPage() {
  return (
    <>
      {myBookingsComponents.map((item) => {
        switch (item.key) {
          case "Testimonials":
            return (
              <Testimonials
                key={item.key}
                data={sections.Testimonials.variants.NestTestimonials1}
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

