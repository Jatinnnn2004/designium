'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { ImageAsset } from '@/data/projects';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: ImageAsset;
  afterImage: ImageAsset;
  beforeLabel?: string;
  afterLabel?: string;
  note?: string;
  aspectRatio?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  note,
  aspectRatio = 'aspect-[16/10]'
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pos);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className={`relative ${aspectRatio} w-full overflow-hidden rounded-2xl select-none shadow-xl cursor-ew-resize border border-[#2E1A0E]/15 bg-[#E5DFDA]`}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
      >
        {/* Layer 2: AFTER Image (Full container underneath) */}
        <div className="absolute inset-0">
          <Image
            src={afterImage.src}
            alt={afterImage.alt || afterLabel}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            className="object-cover"
            priority={false}
            unoptimized={isDynamicImageSrc(afterImage.src)}
          />
          <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-[#2E1A0E]/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-wider uppercase border border-white/20 shadow-md">
            {afterLabel}
          </div>
        </div>

        {/* Layer 1: BEFORE Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image
            src={beforeImage.src}
            alt={beforeImage.alt || beforeLabel}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            className="object-cover"
            priority={false}
            unoptimized={isDynamicImageSrc(beforeImage.src)}
          />
          <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#8F3D2A]/90 backdrop-blur-md text-white text-[11px] font-semibold tracking-wider uppercase border border-white/20 shadow-md">
            {beforeLabel}
          </div>
        </div>

        {/* Vertical Divider Line with Grab Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#2E1A0E] text-white border-2 border-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95">
            <MoveHorizontal className="w-5 h-5 text-[#DFC9BC]" />
          </div>
        </div>
      </div>

      {note && (
        <div className="mt-3 flex items-center justify-between text-xs text-[#63483A]">
          <p className="italic">*{note}</p>
          <span className="text-[11px] font-medium tracking-wider uppercase bg-[#E5DFDA] px-2.5 py-1 rounded-md">
            Drag slider to inspect
          </span>
        </div>
      )}
    </div>
  );
}
