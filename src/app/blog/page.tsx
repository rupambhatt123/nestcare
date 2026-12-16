import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const blogComponents = template.pages.blog.components;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const pageBanner = bannerMeta.pages.blog;

export default function BlogPage() {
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
      {blogComponents.map((item) => {
        switch (item.key) {
          case "Blog":
            return (
              <Blog
                key={item.key}
                data={sections.Blog.variants.NestBlog1}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
