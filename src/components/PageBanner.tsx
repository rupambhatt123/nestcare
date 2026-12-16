"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  title: string;
  titleHighlight?: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageBanner({
  title,
  titleHighlight,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative py-8 sm:py-10 bg-gradient-to-r from-orange-50/90 via-amber-50/40 to-orange-50/80 border-b border-orange-100 overflow-hidden">
      <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${index}`}>
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="text-slate-600 hover:text-orange-600 font-medium transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-orange-600 font-semibold">
                    {crumb.label}
                  </span>
                )}
                {!isLast && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <h1 className="text-2xl sm:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-tight">
          {title}{" "}
          {titleHighlight && (
            <span className="font-normal text-orange-600">
              {titleHighlight}
            </span>
          )}
        </h1>
      </div>
    </section>
  );
}