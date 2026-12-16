import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Banner from "@/components/Banner";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Offers from "@/components/Offers";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Quote from "@/components/Quote";
import FAQ from "@/components/Faq";
import Contact from "@/components/Contact";

const typedData = websiteData as WebsiteData;
const homeServices = typedData.categories.HomeServices;
const template = homeServices.templateComponents["template-1"];
const sections = homeServices.sections;

export default function HomePage() {
  const homeConfig = template.pages.home;

  const renderSection = (key: string, componentName: string) => {
    switch (key) {
      case "Banner": {
        const bannerKey = componentName as keyof typeof sections.Banner.variants;
        return (
          <Banner
            key={key}
            data={sections.Banner.variants[bannerKey] ?? sections.Banner.variants.NestBanner1}
          />
        );
      }
      case "About": {
        const aboutKey = componentName as keyof typeof sections.About.variants;
        return (
          <About
            key={key}
            data={sections.About.variants[aboutKey] ?? sections.About.variants.NestAbout1}
          />
        );
      }
      case "Services": {
        const servicesKey = componentName as keyof typeof sections.Services.variants;
        return (
          <Services
            key={key}
            data={
              sections.Services.variants[servicesKey] ?? sections.Services.variants.NestServices1
            }
          />
        );
      }
      case "WhyChooseUs": {
        const whyKey = componentName as keyof typeof sections.WhyChooseUs.variants;
        return (
          <WhyChooseUs
            key={key}
            data={
              sections.WhyChooseUs.variants[whyKey] ??
              sections.WhyChooseUs.variants.NestWhyChooseUs1
            }
          />
        );
      }
      case "Offers": {
        const offersKey = componentName as keyof typeof sections.Offers.variants;
        return (
          <Offers
            key={key}
            data={sections.Offers.variants[offersKey] ?? sections.Offers.variants.NestOffers1}
          />
        );
      }
      case "Gallery": {
        const galleryKey = componentName as keyof typeof sections.Gallery.variants;
        return (
          <Gallery
            key={key}
            data={
              sections.Gallery.variants[galleryKey] ?? sections.Gallery.variants.NestGallery1
            }
          />
        );
      }
      case "Testimonials": {
        const testimonialsKey = componentName as keyof typeof sections.Testimonials.variants;
        return (
          <Testimonials
            key={key}
            data={
              sections.Testimonials.variants[testimonialsKey] ??
              sections.Testimonials.variants.NestTestimonials1
            }
          />
        );
      }
      case "Blog": {
        const blogKey = componentName as keyof typeof sections.Blog.variants;
        return (
          <Blog
            key={key}
            data={sections.Blog.variants[blogKey] ?? sections.Blog.variants.NestBlog1}
          />
        );
      }
      case "Quote": {
        const quoteKey = componentName as keyof typeof sections.Quote.variants;
        return (
          <Quote
            key={key}
            data={sections.Quote.variants[quoteKey] ?? sections.Quote.variants.NestQuote1}
            phone={typedData.common.phone}
            email={typedData.common.email}
          />
        );
      }
      case "FAQ": {
        const faqKey = componentName as keyof typeof sections.FAQ.variants;
        return (
          <FAQ
            key={key}
            data={sections.FAQ.variants[faqKey] ?? sections.FAQ.variants.NestFAQ1}
          />
        );
      }
      case "Contact": {
        const contactKey = componentName as keyof typeof sections.Contact.variants;
        return (
          <Contact
            key={key}
            data={
              sections.Contact.variants[contactKey] ?? sections.Contact.variants.NestContact1
            }
          />
        );
      }
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      {homeConfig.components.map((item) => renderSection(item.key, item.component))}
    </div>
  );
}