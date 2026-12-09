'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCms } from '@/components/CmsProvider';
import { Plus, Minus, ArrowUpRight, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const { faqs } = useCms();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#F7F4F1] border-t border-[#2E1A0E]/8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-[11px] font-semibold tracking-widest uppercase">
              <HelpCircle className="w-3.5 h-3.5 text-[#B8654F]" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
              Clarity before construction begins.
            </h2>

            <p className="text-sm sm:text-base text-[#2B2B2B]/80 font-light leading-relaxed">
              Answers to common questions around our integrated Architecture, Interior Design, Civil Construction, and BIM workflows across Delhi NCR and pan-India.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs"
              >
                <span>Ask Our Architects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E] transition-colors"
              >
                <span>Read Studio Journal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'bg-white border-[#B8654F]/40 shadow-sm'
                      : 'bg-[#FAF8F5] border-[#2E1A0E]/10 hover:border-[#2E1A0E]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left focus:outline-none"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta-readable block">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#2E1A0E] leading-snug">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#2E1A0E] text-white'
                          : 'bg-[#E5DFDA] text-[#2E1A0E]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-[#2B2B2B]/85 font-light leading-relaxed border-t border-[#2E1A0E]/8">
                      <p className="pt-3">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
