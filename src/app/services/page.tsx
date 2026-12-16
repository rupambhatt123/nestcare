import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";
import Offers from "@/components/Offers";
import WhyChooseUs from "@/components/WhyChooseUs";
import Quote from "@/components/Quote";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const servicesComponents = template.pages.services.components;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const pageBanner = bannerMeta.pages.services;

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title={pageBanner.title}
        titleHighlight={pageBanner.titleHighlight}
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: pageBanner.currentLabel },
        ]}
      />
      {servicesComponents.map((item) => {
        switch (item.key) {
          case "Services":
            return (
              <Services
                key={item.key}
                data={sections.Services.variants.NestServices1}
              />
            );
          case "Offers":
            return (
              <Offers
                key={item.key}
                data={sections.Offers.variants.NestOffers1}
              />
            );
          case "WhyChooseUs":
            return (
              <WhyChooseUs
                key={item.key}
                data={sections.WhyChooseUs.variants.NestWhyChooseUs1}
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
