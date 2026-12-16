import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  User,
  Clock,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import PageBanner from "@/components/PageBanner";
import Quote from "@/components/Quote";
import FAQ from "@/components/Faq";

const typedData = websiteData as unknown as WebsiteData;
const template = typedData.categories.HomeServices.templateComponents["template-1"];
const sections = typedData.categories.HomeServices.sections;
const blogData = sections.Blog.variants.NestBlog1;
const bannerMeta = sections.PageBanners.variants.NestPageBanner1;
const blogDetailComponents = template.pages.blogDetail.components;

export function generateStaticParams() {
  return blogData.posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogData.posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const detailMeta = blogData.detailLayout;
  const keyTakeaways = post.keyTakeaways ?? [];
  const proTips = post.proTips ?? [];
  const extraImages: string[] = post.galleryImages ?? [];

  return (
    <div className="bg-slate-50/70">
      <PageBanner
        title={post.title}
        breadcrumbs={[
          { label: bannerMeta.homeLabel, href: bannerMeta.homeHref },
          { label: bannerMeta.pages.blog.currentLabel, href: "/blog" },
          { label: post.title },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {detailMeta?.sidebarTitle && (
              <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 shadow-sm space-y-3">
                <h2 className="text-lg font-medium text-slate-900 px-1">
                  {detailMeta.sidebarTitle}
                </h2>
                <nav className="space-y-2">
                  {blogData.posts.map((item) => {
                    const isActive = item.slug === post.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/blog/${item.slug}`}
                        className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all ${
                          isActive
                            ? "bg-orange-600 text-white shadow-sm"
                            : "bg-white text-slate-700 hover:bg-orange-50 hover:text-orange-600 border border-slate-100"
                        }`}
                      >
                        <span className="line-clamp-2">{item.title}</span>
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
            )}

            {detailMeta && (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[320px] flex flex-col justify-end p-6 text-white shadow-sm">
                {detailMeta.helpCardImage && (
                  <img
                    src={detailMeta.helpCardImage}
                    alt={detailMeta.helpCardTitle || ""}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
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
                  {(post.relatedServiceHref || detailMeta.helpCardCtaHref) && (
                    <Link
                      href={post.relatedServiceHref || detailMeta.helpCardCtaHref || "/book"}
                      className="mt-2 inline-flex items-center justify-center gap-2 w-full rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                    >
                      <span>{post.relatedServiceLabel || detailMeta.helpCardCtaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </aside>

          <main className="lg:col-span-8 space-y-8">
            <article className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {(post.category || detailMeta?.defaultCategory) && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{post.category || detailMeta?.defaultCategory}</span>
                  </span>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-orange-500" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-orange-500" />
                    {post.author}
                  </span>
                  {post.readTime && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-orange-500" />
                      {post.readTime}
                    </span>
                  )}
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-tight">
                {post.title}
              </h1>

              <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[16/9]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {extraImages.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {extraImages.slice(0, 2).map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="rounded-xl overflow-hidden border border-orange-100 aspect-[16/10] bg-orange-50/30"
                    >
                      <img
                        src={imgUrl}
                        alt={`${post.title} ${idx + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <p className="text-sm sm:text-base font-normal text-slate-700 leading-relaxed bg-orange-50/50 border border-orange-100 rounded-xl p-4">
                {post.summary}
              </p>

              {post.content && post.content.length > 0 && (
                <div className="space-y-4 text-sm sm:text-base font-light text-slate-600 leading-relaxed">
                  {post.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}
            </article>

            {keyTakeaways.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-4">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                    {post.takeawaysTitle || detailMeta?.takeawaysTitle}
                  </h2>
                  <div className="w-12 h-0.5 bg-orange-600 rounded-full" />
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 rounded-xl bg-orange-50/40 border border-orange-100/70 p-3.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {proTips.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-5">
                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-medium text-slate-950">
                    {post.tipsTitle || detailMeta?.tipsTitle}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {post.tipsSubtitle || detailMeta?.tipsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  {proTips.map((tip, index) => (
                    <div
                      key={tip.title}
                      className="relative rounded-2xl border border-orange-100 bg-orange-50/40 p-4 pt-6 space-y-2"
                    >
                      <span className="absolute -top-3 left-4 inline-flex items-center justify-center px-2.5 h-6 rounded-full bg-orange-600 text-white text-xs font-bold shadow-xs">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {tip.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {tip.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detailMeta?.backLinkText && (
              <div className="pt-1">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-600 hover:text-orange-700"
                >
                  <span>{detailMeta.backLinkText}</span>
                </Link>
              </div>
            )}
          </main>
        </div>
      </section>

      {blogDetailComponents.map((item) => {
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