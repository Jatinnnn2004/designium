'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { ProjectItem } from '@/data/projects';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

interface ProjectLightboxProps {
  project: ProjectItem;
  initialIndex?: number;
  onClose: () => void;
}

export default function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose
}: ProjectLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, project]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % project.gallery.length);
  }, [project.gallery.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  }, [project.gallery.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock scroll only while active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose, handleNext, handlePrev]);

  const currentImage = project.gallery[currentIndex] || project.heroImage;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Gallery Modal`}
      className="fixed inset-0 z-50 flex flex-col bg-[#1A0F08]/95 backdrop-blur-xl text-white animate-in fade-in duration-200"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-white">
              {project.title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-[#DFC9BC] tracking-wider uppercase">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#B8654F]" />
                {project.location}
              </span>
              <span>•</span>
              <span>{project.category}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-white/60 tracking-widest hidden sm:inline-block">
            {currentIndex + 1} / {project.gallery.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#8F3D2A] text-white transition-colors focus:outline-hidden"
            aria-label="Close gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0">
        {project.gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-20 p-3 rounded-full bg-black/40 hover:bg-[#8F3D2A] text-white backdrop-blur-md transition-all hover:scale-110 focus:outline-hidden"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-20 p-3 rounded-full bg-black/40 hover:bg-[#8F3D2A] text-white backdrop-blur-md transition-all hover:scale-110 focus:outline-hidden"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="relative w-full h-full max-w-6xl max-h-[75vh] flex items-center justify-center">
          <Image
            src={currentImage.src}
            alt={currentImage.alt || project.title}
            fill
            sizes="100vw"
            className="object-contain drop-shadow-2xl"
            priority
            unoptimized={isDynamicImageSrc(currentImage.src)}
          />
        </div>

        {currentImage.caption && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-xl text-center px-4 py-2 rounded-full bg-black/60 backdrop-blur-md text-xs text-[#E5DFDA] border border-white/10">
            {currentImage.caption}
          </div>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {project.gallery.length > 1 && (
        <div className="px-6 py-3 border-t border-white/10 bg-black/30 shrink-0 overflow-x-auto">
          <div className="flex items-center gap-3 justify-center min-w-max">
            {project.gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                  currentIndex === idx
                    ? 'border-[#B8654F] scale-105 shadow-md'
                    : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <Image
                  src={img.thumb || img.src}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(img.thumb || img.src)}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
