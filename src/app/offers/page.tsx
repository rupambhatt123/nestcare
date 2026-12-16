import React from "react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Offers from "@/components/Offers";
import Quote from "@/components/Quote";

const typedData = websiteData as unknown as WebsiteData;
const homeServices = typedData.categories.HomeServices;
const sections = homeServices.sections;

export default function OffersPage() {
  const offersData = sections.Offers?.variants?.NestOffers1;
  const quoteData = sections.Quote?.variants?.NestQuote1;

  return (
    <div className="w-full">
      <PageBanner
        title="Special"
        titleHighlight="Offers"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Offers" },
        ]}
      />
      <Offers data={offersData} />
      {quoteData && (
        <Quote
          data={quoteData}
          phone={typedData.common.phone}
          email={typedData.common.email}
        />
      )}
    </div>
  );
}