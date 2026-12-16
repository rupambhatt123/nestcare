"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { FooterVariant, NavLink, SocialLinks } from "@/types/website";

interface FooterProps {
  data: FooterVariant;
  siteName: string;
  tagline: string;
  logo: string;
  navLinks: NavLink[];
  socialLinks: SocialLinks & { youtube?: string };
}

export default function Footer({
  data,
  siteName,
  logo,
  navLinks,
  socialLinks,
}: FooterProps) {
  const serviceLinks =
    navLinks.find((item) => item.path === "/services")?.children?.slice(0, 6) ?? [];
  const footerLogo = data.logo || logo;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className="relative bg-slate-950 text-slate-300 border-t border-orange-500/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center">
            <img
              src={footerLogo}
              alt={siteName}
              className="h-20 sm:h-24 w-auto max-w-[260px] sm:max-w-[320px] object-contain shrink-0"
            />
          </Link>

          <p className="text-xs font-light text-slate-400 leading-relaxed line-clamp-3">
            {data.about}
          </p>

          <div className="flex items-center gap-2 pt-0.5">
            {socialLinks.whatsapp && (
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </a>
            )}

            {socialLinks.youtube && (
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            )}

            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-1.5 text-xs font-light">
            {navLinks.map((link) => (
              <li key={link.path + link.title}>
                <Link
                  href={link.path}
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Popular Services
          </h3>
          <ul className="space-y-1.5 text-xs font-light">
            {serviceLinks.map((service) => (
              <li key={service.path}>
                <Link
                  href={service.path}
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5 text-xs font-light">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Contact Info
          </h3>
          <p className="flex items-start gap-2 text-slate-400 leading-relaxed">
            <MapPin className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0" />
            <span>{data.location}</span>
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <a
              href={`tel:${data.phone.replace(/\s+/g, "")}`}
              className="hover:text-orange-400 transition-colors"
            >
              {data.phone}
            </a>
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <a
              href={`mailto:${data.email}`}
              className="hover:text-orange-400 transition-colors"
            >
              {data.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800/90 bg-slate-950/90 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] font-light text-slate-400">
          <span>{data.copyright}</span>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={data.privacyPolicyHref}
              className="hover:text-orange-400 transition-colors"
            >
              {data.privacyPolicyLabel}
            </Link>
            <Link
              href={data.termsHref}
              className="hover:text-orange-400 transition-colors"
            >
              {data.termsLabel}
            </Link>
          </div>

          <span className="text-slate-400">
            {data.poweredByLabel}{" "}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-orange-400 hover:text-orange-300 transition-colors"
            >
              {data.poweredByBrand}
            </a>
          </span>
        </div>
      </div>
    </motion.footer>
  );
}

