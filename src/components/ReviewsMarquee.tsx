'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import type { ReviewItem } from '@/types/cms';
import { Star, Quote, MapPin, BadgeCheck, Pause, Play, X, ArrowUpRight } from 'lucide-react';

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function ReviewsMarquee() {
  const { reviews } = useCms();
  const [paused, setPaused] = useState(false);
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);

  if (!reviews || reviews.length === 0) return null;

  const avgRating = (
    reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
  ).toFixed(1);

  // Duplicate list for seamless infinite rolling track
  const trackItems = [...reviews, ...reviews];

  return (
    <section className="py-24 lg:py-32 bg-[#FAF8F5] border-y border-[#2E1A0E]/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="editorial-kicker text-terracotta-readable">
              Client Testimonials
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E]">
              Trusted by Clients Across Delhi NCR &amp; India
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable font-light leading-relaxed">
              Verified feedback from corporate leaders, institutional directors, and homeowners—paired with real executed spaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-[#2E1A0E]/10 shadow-2xs">
              <div className="flex items-center gap-0.5 text-[#B8654F]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#2E1A0E]">
                {avgRating} / 5.0
              </span>
              <span className="text-xs text-bronze-readable">
                ({reviews.length} Reviews)
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#2E1A0E]/15 bg-white text-[#2E1A0E] hover:border-[#8F3D2A] hover:text-[#8F3D2A] transition-colors"
              aria-label={paused ? 'Resume rolling reviews' : 'Pause rolling reviews'}
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{paused ? 'Resume' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Rolling Strip */}
      <div className="relative w-full overflow-hidden py-2">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#FAF8F5] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#FAF8F5] to-transparent" />

        <div
          className={`animate-reviews-marquee gap-6 px-3 ${paused ? 'is-paused' : ''}`}
          role="region"
          aria-label="Rolling client reviews"
        >
          {trackItems.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              onClick={() => setActiveReview(review)}
              className="w-[330px] sm:w-[400px] shrink-0 bg-white rounded-3xl border border-[#2E1A0E]/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Real Project Photo Header */}
                {review.projectImage ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={review.projectImage}
                      alt={`${review.projectTitle} — ${review.clientName}`}
                      fill
                      sizes="400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized={isDynamicImageSrc(review.projectImage)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full">
                        <MapPin className="w-3 h-3 text-[#DFC9BC]" />
                        <span className="truncate max-w-[180px]">{review.location}</span>
                      </span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#DFC9BC] bg-[#2E1A0E]/85 px-2.5 py-1 rounded-full">
                          <BadgeCheck className="w-3 h-3 text-emerald-400" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="px-6 pt-6 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#8F3D2A] bg-[#E5DFDA] px-2.5 py-1 rounded-full">
                      <MapPin className="w-3 h-3" />
                      <span>{review.location}</span>
                    </span>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#2E1A0E]">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Rating & Quote */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#B8654F]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx < (review.rating || 5)
                              ? 'fill-[#B8654F] text-[#B8654F]'
                              : 'text-[#E5DFDA]'
                          }`}
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#DFC9BC]" />
                  </div>

                  <p className="text-sm text-[#2B2B2B]/90 leading-relaxed font-light line-clamp-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Client Attribution with Real Uploaded Portrait */}
              <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#2E1A0E]/8 flex items-center gap-3.5">
                {review.avatarImage ? (
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#2E1A0E]/15 shrink-0 bg-[#E5DFDA]">
                    <Image
                      src={review.avatarImage}
                      alt={review.clientName}
                      fill
                      sizes="44px"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(review.avatarImage)}
                    />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#2E1A0E] text-[#DFC9BC] flex items-center justify-center text-xs font-semibold tracking-wider shrink-0">
                    {getInitials(review.clientName)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="font-serif text-lg font-medium text-[#2E1A0E] leading-tight truncate">
                    {review.clientName}
                  </p>
                  <p className="text-[11px] text-bronze-readable truncate">
                    {review.clientRole} • <span className="text-[#8F3D2A] font-medium">{review.projectTitle}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom link */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bronze-readable">
        <p>Hover or click any review card to inspect the project photo and full testimonial.</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E] transition-colors"
        >
          <span>Start your own landmark project</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Expanded Review Modal */}
      {activeReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Review by ${activeReview.clientName}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A0F08]/80 backdrop-blur-md"
          onClick={() => setActiveReview(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#2E1A0E]/15"
            onClick={(e) => e.stopPropagation()}
          >
            {activeReview.projectImage && (
              <div className="relative aspect-[16/9] w-full bg-[#E5DFDA]">
                <Image
                  src={activeReview.projectImage}
                  alt={activeReview.projectTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(activeReview.projectImage)}
                />
                <button
                  type="button"
                  onClick={() => setActiveReview(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-[#8F3D2A] transition-colors"
                  aria-label="Close review modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[#B8654F]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < activeReview.rating ? 'fill-[#B8654F] text-[#B8654F]' : 'text-[#E5DFDA]'
                      }`}
                    />
                  ))}
                </div>
                {!activeReview.projectImage && (
                  <button
                    type="button"
                    onClick={() => setActiveReview(null)}
                    className="p-2 rounded-full bg-[#E5DFDA] text-[#2E1A0E]"
                    aria-label="Close review modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="font-serif text-xl sm:text-2xl text-[#2E1A0E] leading-relaxed font-normal">
                &ldquo;{activeReview.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-[#2E1A0E]/10 flex items-center gap-4">
                {activeReview.avatarImage ? (
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#2E1A0E]/15 shrink-0">
                    <Image
                      src={activeReview.avatarImage}
                      alt={activeReview.clientName}
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(activeReview.avatarImage)}
                    />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-full bg-[#2E1A0E] text-[#DFC9BC] flex items-center justify-center text-sm font-semibold">
                    {getInitials(activeReview.clientName)}
                  </div>
                )}
                <div>
                  <h4 className="font-serif text-xl text-[#2E1A0E]">{activeReview.clientName}</h4>
                  <p className="text-xs text-bronze-readable">
                    {activeReview.clientRole} • {activeReview.projectTitle} ({activeReview.location})
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
