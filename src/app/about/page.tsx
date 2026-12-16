import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const aboutComponents = template.pages.about.components;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const pageBanner = bannerMeta.pages.about;

export default function AboutPage() {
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
      {aboutComponents.map((item) => {
        switch (item.key) {
          case "About":
            return (
              <About
                key={item.key}
                data={sections.About.variants.NestAbout1}
              />
            );
          case "WhyChooseUs":
            return (
              <WhyChooseUs
                key={item.key}
                data={sections.WhyChooseUs.variants.NestWhyChooseUs1}
              />
            );
          case "Testimonials":
            return (
              <Testimonials
                key={item.key}
                data={sections.Testimonials.variants.NestTestimonials1}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
