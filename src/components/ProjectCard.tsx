'use client';

import React from 'react';
import Image from 'next/image';
import { ProjectItem } from '@/data/projects';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import { ArrowUpRight, MapPin, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenLightbox: (project: ProjectItem) => void;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  onOpenLightbox,
  priority = false
}: ProjectCardProps) {
  return (
    <article
      onClick={() => onOpenLightbox(project)}
      className="group relative cursor-pointer flex flex-col rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#2E1A0E]/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl focus-within:ring-2 focus-within:ring-[#B8654F]"
    >
      {/* Image Container with Zoom effect */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#E5DFDA]">
        <Image
          src={project.heroImage.thumb || project.heroImage.src}
          alt={project.heroImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          priority={priority}
          unoptimized={isDynamicImageSrc(project.heroImage.thumb || project.heroImage.src)}
        />
        
        {/* Subtle Dark Vignette on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-300" />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#F7F4F1]/90 backdrop-blur-md text-[#8F3D2A] border border-[#2E1A0E]/10 shadow-xs">
            {project.category}
          </span>
        </div>

        {/* Comparison Indicator if available */}
        {project.sliderComparison && (
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#2E1A0E]/85 backdrop-blur-md text-white border border-white/20 shadow-xs">
              <Layers className="w-3 h-3 text-[#DFC9BC]" />
              <span>Interactive Compare</span>
            </span>
          </div>
        )}

        {/* Gallery Count on Hover */}
        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider text-white bg-black/70 backdrop-blur-md">
            <span>+{project.gallery.length} Photos</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Card Content & Metadata */}
      <div className="p-6 flex flex-col flex-1 justify-between bg-white">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#63483A] mb-2 font-medium tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-[#8F3D2A] shrink-0" />
            <span>{project.location}</span>
            {project.clientSubtitle && (
              <>
                <span className="text-[#2E1A0E]/20">•</span>
                <span className="truncate">{project.clientSubtitle}</span>
              </>
            )}
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#2E1A0E] group-hover:text-[#8F3D2A] transition-colors leading-tight mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-[#2B2B2B]/80 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#2E1A0E]/8 flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.scope.slice(0, 2).map((item, idx) => (
              <span
                key={idx}
                className="text-[10px] uppercase tracking-wider text-[#63483A] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#2E1A0E]/8 font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <span className="text-xs font-semibold text-[#8F3D2A] flex items-center gap-1 group-hover:translate-x-1 transition-transform shrink-0 ml-2">
            <span>View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
