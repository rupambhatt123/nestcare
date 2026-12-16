import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Contact from "@/components/Contact";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const privacyComponents = template.pages.privacyPolicy.components;
const privacyData = sections.PrivacyPolicy.variants.NestPrivacyPolicy1;

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-medium uppercase tracking-wider">
            {privacyData.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-light text-slate-950 tracking-[-0.03em]">
            {privacyData.title}
          </h1>
          <p className="text-xs text-slate-500">{privacyData.lastUpdated}</p>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {privacyData.intro}
        </p>

        <div className="space-y-6 pt-2">
          {privacyData.clauses.map((clause) => (
            <div
              key={clause.heading}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-2"
            >
              <h2 className="text-base font-medium text-slate-900">
                {clause.heading}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {clause.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {privacyComponents.map((item) => {
        switch (item.key) {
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