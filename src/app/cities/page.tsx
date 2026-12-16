import React from "react";
import Link from "next/link";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const citiesComponents = template.pages.cities.components;
const citiesData = sections.Cities.variants.NestCities1;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const pageBanner = bannerMeta.pages.cities;

export default function CitiesPage() {
  return (
    <div>
      <PageBanner
        title={pageBanner.title}
        titleHighlight={pageBanner.titleHighlight}
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: pageBanner.currentLabel },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-medium uppercase tracking-wider">
            {citiesData.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-[-0.03em]">
            {citiesData.title}{" "}
            <span className="font-normal text-orange-600">
              {citiesData.titleHighlight}
            </span>
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            {citiesData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {citiesData.items.map((city) => (
            <Link
              key={city.slug}
              href={`/cities/${city.slug}`}
              className="rounded-xl border border-slate-200 hover:border-orange-300 bg-white p-5 shadow-sm transition-colors space-y-2.5"
            >
              <h3 className="text-lg font-medium text-slate-900">{city.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{city.summary}</p>
              <p className="text-xs text-slate-500 pt-1">{city.address}</p>
              <span className="inline-block pt-2 text-xs font-semibold text-orange-600">
                {citiesData.cardCtaText}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {citiesComponents.map((item) => {
        switch (item.key) {
          case "WhyChooseUs":
            return (
              <WhyChooseUs
                key={item.key}
                data={sections.WhyChooseUs.variants.NestWhyChooseUs1}
              />
            );
          case "Contact":
            return (
              <Contact
                key={item.key}
                data={sections.Contact.variants.NestContact1}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
