"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, PhoneCall, Send } from "lucide-react";
import { QuoteVariant } from "@/types/website";

interface QuoteProps {
  data: QuoteVariant;
  phone: string;
  email?: string;
}

export default function Quote({ data, phone, email }: QuoteProps) {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 lg:py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-orange-300 text-xs font-medium tracking-[0.05em] uppercase">
            {data.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] leading-[1.08]">
            {data.title}
          </h2>
          <p className="text-sm sm:text-base font-light text-slate-300 leading-relaxed">
            {data.description}
          </p>

          <div className="space-y-4 pt-1">
            {data.features.map((feat) => (
              <div key={feat.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-normal text-white">{feat.title}</h3>
                  <p className="text-xs font-light text-slate-400">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-orange-600/20 text-orange-400 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-normal text-white">{data.callPrompt}</p>
              <p className="text-xs font-light text-slate-400">
                {data.callSubprompt}{" "}
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="text-orange-400 font-normal hover:underline"
                >
                  {phone}
                </a>
                {email && (
                  <>
                    {" · "}
                    <a
                      href={`mailto:${email}`}
                      className="text-orange-400 font-normal hover:underline"
                    >
                      {email}
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-white text-slate-900 rounded-xl p-6 sm:p-8 shadow-xl space-y-4"
          >
            <h3 className="text-xl font-normal tracking-[-0.02em] text-slate-950">
              Request a Callback / Quote
            </h3>

            {submitted && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-normal">
                Your request has been noted. Our team will reach out shortly.
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Service Required
              </label>
              <input
                type="text"
                required
                value={formState.service}
                onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Details / Preferred Time
              </label>
              <textarea
                rows={3}
                value={formState.notes}
                onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-slate-950 hover:bg-orange-600 text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
            >
              <span>Submit Request</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}