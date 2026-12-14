'use client';

import React from 'react';
import Image from 'next/image';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import { isVideoSrc } from '@/components/admin/ImageUploadControl';
import type { SitePageKey } from '@/types/cms';
import { Film, Image as ImageIcon, MapPin } from 'lucide-react';

interface PageMediaGalleryProps {
  page: SitePageKey;
  selectedCategory?: string;
  selectedDiscipline?: string;
  kicker?: string;
  heading?: string;
  subtitle?: string;
  bgClass?: string;
}

export default function PageMediaGallery({
  page,
  selectedCategory = 'All',
  selectedDiscipline = 'All',
  kicker = 'Studio Field Media',
  heading = 'Photos & Site Walkthrough Videos',
  subtitle = 'Real progress photographs and walkthrough reels uploaded from active projects.',
  bgClass = 'bg-[#FAF8F5]',
}: PageMediaGalleryProps) {
  const { pageMedia } = useCms();

  const items = (pageMedia || []).filter((item) => {
    if (item.page !== page || !item.url) return false;
    if (selectedCategory !== 'All' && item.category && item.category !== selectedCategory) {
      return false;
    }
    if (selectedCategory !== 'All' && !item.category) {
      return false;
    }
    if (
      selectedDiscipline !== 'All' &&
      item.discipline &&
      item.discipline !== 'Both' &&
      item.discipline !== selectedDiscipline
    ) {
      return false;
    }
    return true;
  });

  if (items.length === 0) return null;

  return (
    <section className={`py-20 lg:py-28 ${bgClass} border-b border-[#2E1A0E]/8`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        <div className="max-w-3xl space-y-2">
          <span className="editorial-kicker text-terracotta-readable">{kicker}</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E]">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-bronze-readable font-light leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => {
            const isVideo = item.mediaType === 'video' || isVideoSrc(item.url);
            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full bg-[#1A0F08] overflow-hidden">
                  {isVideo ? (
                    <video
                      src={item.url}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={item.url}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(item.url)}
                    />
                  )}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1 pointer-events-none">
                    {isVideo ? (
                      <>
                        <Film className="w-3 h-3 text-[#DFC9BC]" />
                        <span>Video</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-3 h-3 text-[#DFC9BC]" />
                        <span>Photo</span>
                      </>
                    )}
                  </div>
                  {item.category && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#F7F4F1]/90 backdrop-blur-md text-[#8F3D2A] text-[10px] font-semibold uppercase tracking-wider pointer-events-none">
                      {item.category}
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-2">
                  {item.location && (
                    <div className="flex items-center gap-1.5 text-xs text-terracotta-readable font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </div>
                  )}
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] leading-snug">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
