import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";

const typedData = websiteData as unknown as WebsiteData;
const sections = typedData.categories.HomeServices.sections;
const citiesData = sections.Cities.variants.NestCities1;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;

export function generateStaticParams() {
  return citiesData.items.map((city) => ({
    slug: city.slug,
  }));
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = citiesData.items.find((item) => item.slug === slug);

  if (!city) {
    notFound();
  }

  return (
    <div>
      <PageBanner
        title={city.name}
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: bannerMeta.pages.cities.currentLabel, href: "/cities" },
          { label: city.name },
        ]}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Link
          href="/cities"
          className="inline-block text-xs font-medium uppercase tracking-wider text-orange-600 hover:underline"
        >
          {citiesData.backLinkText}
        </Link>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-medium uppercase tracking-wider">
            {city.tagline}
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-[-0.03em]">
            {citiesData.detailTitlePrefix}{" "}
            <span className="font-normal text-orange-600">{city.name}</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {city.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-medium text-slate-900">
              {citiesData.branchCardTitle}
            </h3>
            <p className="flex items-start gap-2.5 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-orange-600 mt-1 shrink-0" />
              <span>{city.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-600">
              <Phone className="w-4 h-4 text-orange-600 shrink-0" />
              <a
                href={`tel:${city.phone.replace(/[^+\d]/g, "")}`}
                className="hover:text-orange-600"
              >
                {city.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-600">
              <Mail className="w-4 h-4 text-orange-600 shrink-0" />
              <a href={`mailto:${city.email}`} className="hover:text-orange-600">
                {city.email}
              </a>
            </p>
            <div className="pt-2">
              <Link
                href={citiesData.bookButtonHref}
                className="inline-block px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold tracking-wider transition-colors"
              >
                {citiesData.bookButtonTextPrefix} {city.name.toUpperCase()}
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/40 p-6 space-y-4">
            <h3 className="text-base font-medium text-slate-900">
              {citiesData.highlightsTitle}
            </h3>
            <ul className="space-y-2.5">
              {city.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
