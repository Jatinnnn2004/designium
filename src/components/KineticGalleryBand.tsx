'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';

export default function KineticGalleryBand() {
  const { resolveImage } = useCms();

  const col1 = [
    { src: resolveImage('hero_dusk_residence', 'Dusk Facade').src, label: 'Residential Facades' },
    { src: resolveImage('elevation_day', 'Day Facade').src, label: 'Limestone Louvers' },
    { src: resolveImage('elevation_modern_3', 'Modern Villa').src, label: 'Builder Floors' },
  ];
  const col2 = [
    { src: resolveImage('mmtc_finished_photo', 'MMTC-PAMP').src, label: 'MMTC-PAMP Boutique' },
    { src: resolveImage('gurugram_living_render', 'Gurugram Living').src, label: 'Experion Windchants' },
    { src: resolveImage('jakson_cafe_new_2', 'Jakson Cafeteria').src, label: 'Jakson Green' },
  ];
  const col3 = [
    { src: resolveImage('dibber_exterior_render', 'Dibber Preschool').src, label: 'Dibber Preschool' },
    { src: resolveImage('city_tower_facade', 'City Tower').src, label: 'City Tower Hub' },
    { src: resolveImage('jakson_built_1', 'Jakson Corporate').src, label: 'Executive Suites' },
  ];

  return (
    <section
      className="relative h-[620px] sm:h-[680px] overflow-hidden flex items-center bg-[#18100B] border-b border-[#2E1A0E]"
      aria-label="Kinetic architectural portfolio gallery"
    >
      {/* Right 58% Kinetic 3-Column Gallery */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[58%] opacity-30 lg:opacity-95 overflow-hidden z-0 pr-4 sm:pr-8">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 h-full">
          {/* Column 1 - Up */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-up">
              {[...col1, ...col1].map((item, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 - Down */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-down">
              {[...col2, ...col2].map((item, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Up slow */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-up-slow">
              {[...col3, ...col3].map((item, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Left & Vertical Vignettes */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #18100B 0%, #18100B 38%, rgba(24,16,11,0.75) 54%, transparent 74%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#18100B] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#18100B] to-transparent z-10 pointer-events-none" />

      {/* Left Editorial Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="max-w-lg space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8654F]/20 border border-[#B8654F]/35 text-[#DFC9BC] text-[11px] font-semibold tracking-widest uppercase">
            <Layers className="w-3.5 h-3.5 text-[#B8654F]" />
            <span>Studio Portfolio in Motion</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F7F4F1] leading-tight">
            From conceptual drafting to executed landmarks.
          </h2>

          <p className="text-sm sm:text-base text-[#E5DFDA]/80 font-light leading-relaxed">
            Explore our living archive of luxury residential facades, bespoke interiors, corporate offices, and civil structures across Delhi NCR and India.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/design"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors"
            >
              <span>Explore Full Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/construction"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F7F4F1] border border-white/35 hover:border-white hover:bg-white/10 transition-colors"
            >
              <span>Construction Process</span>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .kinetic-up {
          animation: kUp 28s linear infinite;
        }
        .kinetic-down {
          animation: kDown 32s linear infinite;
        }
        .kinetic-up-slow {
          animation: kUp 36s linear infinite;
        }
        section:hover .kinetic-up,
        section:hover .kinetic-down,
        section:hover .kinetic-up-slow {
          animation-play-state: paused;
        }
        @keyframes kUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes kDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

