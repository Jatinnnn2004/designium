'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ArchiveStageKey,
  SITE_ARCHIVE_PHOTOS,
  SITE_ARCHIVE_STAGE_FILTERS,
  SITE_ARCHIVE_VIDEOS,
  SiteArchivePhoto,
} from '@/data/construction-archive';

export default function ConstructionSiteArchive() {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedStage, setSelectedStage] = useState<ArchiveStageKey>('all');
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos: SiteArchivePhoto[] =
    selectedStage === 'all'
      ? SITE_ARCHIVE_PHOTOS
      : SITE_ARCHIVE_PHOTOS.filter((p) => p.stage === selectedStage);

  const activeVideo = SITE_ARCHIVE_VIDEOS[activeVideoIndex] ?? SITE_ARCHIVE_VIDEOS[0];
  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleStageSelect = (stage: ArchiveStageKey) => {
    setSelectedStage(stage);
    setLightboxIndex(null);
  };

  return (
    <section
      id="site-archive"
      className="py-24 lg:py-32 bg-white border-b border-[#2E1A0E]/8"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Header & Primary Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Unedited On-Site Documentation · May – July 2025
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Real Site Execution Archive
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Explore {SITE_ARCHIVE_PHOTOS.length} verified field photographs and{' '}
              {SITE_ARCHIVE_VIDEOS.length} site walkthrough videos documenting every stage from
              substructure plumbing and RCC shuttering to concealed MEP chasing, plastering, and
              POP interior execution.
            </p>
          </div>

          <div className="flex flex-wrap sm:inline-flex gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#F7F4F1] border border-[#2E1A0E]/10 w-full sm:w-fit self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('photos')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-[11px] sm:text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-all ${
                activeTab === 'photos'
                  ? 'bg-[#2E1A0E] text-white shadow-sm'
                  : 'text-[#2E1A0E]/75 hover:text-[#2E1A0E]'
              }`}
            >
              <Camera className="w-3.5 h-3.5 shrink-0" />
              <span>Site Photos ({SITE_ARCHIVE_PHOTOS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('videos')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-[11px] sm:text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-all ${
                activeTab === 'videos'
                  ? 'bg-[#B8654F] text-white shadow-sm'
                  : 'text-[#2E1A0E]/75 hover:text-[#2E1A0E]'
              }`}
            >
              <Film className="w-3.5 h-3.5 shrink-0" />
              <span>Walkthrough Videos ({SITE_ARCHIVE_VIDEOS.length})</span>
            </button>
          </div>
        </div>

        {/* PHOTOS TAB */}
        {activeTab === 'photos' && (
          <div className="space-y-8">
            {/* Stage Filters */}
            <div className="flex flex-wrap gap-2.5">
              {SITE_ARCHIVE_STAGE_FILTERS.map((filter) => {
                const isActive = selectedStage === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => handleStageSelect(filter.key)}
                    className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all border ${
                      isActive
                        ? 'bg-[#B8654F] text-white border-[#B8654F] shadow-sm'
                        : 'bg-[#F7F4F1] text-[#2E1A0E]/80 border-[#2E1A0E]/10 hover:border-[#B8654F]/40'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {/* Responsive Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left bg-[#F7F4F1] rounded-3xl overflow-hidden border border-[#2E1A0E]/10 hover:border-[#B8654F]/40 hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2E1A0E]/10">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A0E]/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2E1A0E]/85 backdrop-blur-sm text-[10px] font-mono uppercase tracking-wider text-white">
                      {photo.stageLabel}
                    </div>
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#2E1A0E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 font-mono">
                      <span>{photo.date}</span>
                      <span>
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-serif text-lg text-[#2E1A0E] leading-snug group-hover:text-[#B8654F] transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-bronze-readable font-light leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Featured Video Player */}
            <div className="lg:col-span-7 bg-[#2E1A0E] rounded-3xl overflow-hidden border border-[#2E1A0E]/15 shadow-xl text-white">
              <div className="relative bg-black aspect-video w-full">
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#B8654F] text-[10px] font-mono uppercase tracking-widest text-white">
                    {activeVideo.phase}
                  </span>
                  <span className="text-xs font-mono text-[#DFC9BC]">
                    Video {String(activeVideoIndex + 1).padStart(2, '0')} of{' '}
                    {SITE_ARCHIVE_VIDEOS.length} · {activeVideo.date}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {activeVideo.title}
                  </h3>
                  <p className="text-sm text-[#E5DFDA]/80 font-light leading-relaxed mt-2">
                    {activeVideo.caption}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoIndex((prev) =>
                        (prev - 1 + SITE_ARCHIVE_VIDEOS.length) %
                        SITE_ARCHIVE_VIDEOS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous Walkthrough</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoIndex(
                        (prev) => (prev + 1) % SITE_ARCHIVE_VIDEOS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B8654F] hover:bg-[#a25641] text-xs font-medium transition-colors"
                  >
                    <span>Next Walkthrough</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 15-Video Playlist */}
            <div className="lg:col-span-5 bg-[#F7F4F1] rounded-3xl border border-[#2E1A0E]/10 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#2E1A0E]/10 pb-3">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#B8654F] font-semibold">
                    Site Video Log
                  </p>
                  <h4 className="font-serif text-xl text-[#2E1A0E]">
                    All {SITE_ARCHIVE_VIDEOS.length} Walkthrough Clips
                  </h4>
                </div>
                <span className="text-xs font-mono text-bronze-readable">
                  MP4 · 540p Web
                </span>
              </div>

              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {SITE_ARCHIVE_VIDEOS.map((video, idx) => {
                  const isCurrent = idx === activeVideoIndex;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => setActiveVideoIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 ${
                        isCurrent
                          ? 'bg-[#2E1A0E] text-white border-[#2E1A0E] shadow-sm'
                          : 'bg-white text-[#2E1A0E] border-[#2E1A0E]/10 hover:border-[#B8654F]/50'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isCurrent
                            ? 'bg-[#B8654F] text-white'
                            : 'bg-[#F7F4F1] text-[#B8654F]'
                        }`}
                      >
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider opacity-75">
                          <span>#{String(idx + 1).padStart(2, '0')} · {video.date}</span>
                        </div>
                        <p className="font-serif text-base leading-snug mt-0.5 truncate">
                          {video.title}
                        </p>
                        <p
                          className={`text-xs mt-1 line-clamp-1 font-light ${
                            isCurrent ? 'text-[#E5DFDA]/80' : 'text-bronze-readable'
                          }`}
                        >
                          {video.phase}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Photo Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#2E1A0E]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#1C1009] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close site photo preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[62vh] sm:h-[70vh] bg-black">
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#2E1A0E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#DFC9BC]">
                  <span>{activeLightboxPhoto.stageLabel}</span>
                  <span>·</span>
                  <span>{activeLightboxPhoto.date}</span>
                  <span>·</span>
                  <span>
                    {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl mt-1">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E5DFDA]/80 font-light mt-1">
                  {activeLightboxPhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) %
                        filteredPhotos.length
                    )
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#B8654F] hover:bg-[#a25641] text-xs font-medium transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
