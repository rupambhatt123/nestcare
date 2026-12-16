import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
  Wrench,
  ArrowRight,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Quote from "@/components/Quote";
import FAQ from "@/components/Faq";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const servicesData = sections.Services.variants.NestServices1;
const serviceDetailComponents = template.pages.serviceDetail.components;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;

export function generateStaticParams() {
  return servicesData.items.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.items.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const detailMeta = servicesData.detailLayout;
  const quickStats = service.quickStats ?? [];
  const benefits = service.benefits ?? [];
  const idealFor = service.idealFor ?? service.keyBenefits;
  const processSteps = service.processSteps ?? [];

  const statIcons = [ShieldCheck, Clock, Sparkles, Wrench];

  return (
    <div className="bg-slate-50/70">
      <PageBanner
        title={service.name}
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: bannerMeta.pages.services.currentLabel, href: "/services" },
          { label: service.name },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 shadow-sm space-y-3">
              <h2 className="text-lg font-medium text-slate-900 px-1">
                {detailMeta.sidebarTitle}
              </h2>
              <nav className="space-y-2">
                {servicesData.items.map((item) => {
                  const isActive = item.slug === service.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-orange-600 text-white shadow-sm"
                          : "bg-white text-slate-700 hover:bg-orange-50 hover:text-orange-600 border border-slate-100"
                      }`}
                    >
                      <span className="truncate">{item.name}</span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-slate-400"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[340px] flex flex-col justify-end p-6 text-white shadow-sm">
              <img
                src={detailMeta.helpCardImage}
                alt={detailMeta.helpCardTitle}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/15" />
              <div className="relative z-10 space-y-3">
                <p className="text-xl font-medium leading-tight">
                  {detailMeta.helpCardTitle}
                </p>
                <p className="text-sm font-semibold text-orange-300">
                  {detailMeta.helpCardSubtitle}
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {detailMeta.helpCardDescription}
                </p>
                <Link
                  href={`/book?service=${service.slug}`}
                  className="mt-2 inline-flex items-center justify-center gap-2 w-full rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                >
                  <span>{detailMeta.helpCardCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold uppercase tracking-wider">
                  {service.name}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {detailMeta.startingPriceLabel}{" "}
                  <span className="text-base font-semibold text-orange-600">
                    {service.priceFrom}
                  </span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-tight">
                {service.heading}{" "}
                {service.headingHighlight && (
                  <span className="font-normal text-orange-600">
                    {service.headingHighlight}
                  </span>
                )}
              </h1>

              <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[16/9]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.desc1}
              </p>

              {quickStats.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {quickStats.map((stat, idx) => {
                    const IconComponent = statIcons[idx % statIcons.length];
                    return (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-center space-y-1.5"
                      >
                        <div className="mx-auto w-9 h-9 rounded-full bg-orange-100/80 text-orange-600 flex items-center justify-center">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <p className="text-[11px] text-slate-500">{stat.topLabel}</p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900">
                          {stat.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                      {service.overviewTitle}
                    </h2>
                    <div className="w-12 h-0.5 bg-orange-600 rounded-full" />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.desc2}
                  </p>
                  {service.desc3 && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.desc3}
                    </p>
                  )}
                </div>
                <div className="md:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[4/3]">
                    <img
                      src={service.secondaryImage || service.image}
                      alt={service.overviewTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {benefits.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                    {service.benefitsTitle}
                  </h2>
                  <div className="w-12 h-0.5 bg-orange-600 rounded-full" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {benefits.map((benefitItem, idx) => {
                    const IconComponent = statIcons[idx % statIcons.length];
                    return (
                      <div
                        key={benefitItem}
                        className="text-center space-y-2.5 p-3 rounded-xl bg-orange-50/40 border border-orange-100/70"
                      >
                        <div className="mx-auto w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                          {benefitItem}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[4/3]">
                    <img
                      src={service.checklistImage || service.image}
                      alt={service.checklistTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                      {service.checklistTitle}
                    </h2>
                    <div className="w-12 h-0.5 bg-orange-600 rounded-full" />
                  </div>
                  <ul className="space-y-2.5">
                    {idealFor.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {processSteps.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                    {service.processTitle}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {service.processSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="relative rounded-2xl border border-orange-100 bg-orange-50/40 p-4 pt-6 text-center space-y-2"
                    >
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-600 text-white text-xs font-bold shadow-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </section>

      {serviceDetailComponents.map((item) => {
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
    </div>
  );
}
