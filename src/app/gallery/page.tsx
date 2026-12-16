import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const galleryComponents = template.pages.gallery.components;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const pageBanner = bannerMeta.pages.gallery;

export default function GalleryPage() {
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
      {galleryComponents.map((item) => {
        switch (item.key) {
          case "Gallery":
            return (
              <Gallery
                key={item.key}
                data={sections.Gallery.variants.NestGallery1}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
