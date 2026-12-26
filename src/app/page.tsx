'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  BRAND_DATA, 
  ProjectItem, 
} from '@/data/projects';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCard from '@/components/ProjectCard';
import ProjectLightbox from '@/components/ProjectLightbox';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import PriceCalculator from '@/components/PriceCalculator';
import HeroSection from '@/components/HeroSection';
import KineticGalleryBand from '@/components/KineticGalleryBand';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import FaqSection from '@/components/FaqSection';
import PageMediaGallery from '@/components/PageMediaGallery';
import { 
  ArrowUpRight, 
  Building2, 
  Paintbrush, 
  CheckCircle2, 
  Layers,
  HardHat,
  Cpu
} from 'lucide-react';

export default function HomePage() {
  const { projects, resolveImage } = useCms();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Featured projects for the homepage
  const featuredProjects = projects.filter((p) => p.featured);

  // Featured Before/After Comparison: MMTC-PAMP Boutique
  const mmtcProject = projects.find((p) => p.id === "mmtc-pamp");

  // Dusk Render Showcase image
  const duskShowcase = resolveImage(
    "hero_dusk_residence",
    "DESIGNIUM Dusk Residential Elevation Architectural Render"
  );

  return (
    <>
      {/* ============================================================== */}
      {/* 1. 3D HERO                                                      */}
      {/* ============================================================== */}
      <HeroSection />

      {/* ============================================================== */}
      {/* 2. EDITORIAL INTRODUCTION                                      */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="editorial-kicker text-terracotta-readable">
                Studio Practice
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
                Under one roof: integrated spatial design &amp; execution.
              </h2>
              <p className="image-caption-text pt-1">
                Delhi NCR • Architecture • Interiors • Construction • BIM
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6 text-[#2B2B2B] text-base sm:text-lg leading-relaxed font-light">
              <p className="font-serif text-xl sm:text-2xl text-[#2E1A0E] leading-snug font-normal">
                DESIGNIUM is formulated on the ethics of professionalism and architectural versatility, guided by a proven team dedicated to technical excellence and punctual delivery.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 text-sm text-[#2B2B2B]/85">
                <div className="space-y-2">
                  <h4 className="font-serif text-lg font-normal text-[#2E1A0E]">Collaborative Design</h4>
                  <p className="leading-relaxed font-light">
                    Founded by Principal Architect Ar. Kuldeep Raghav, our practice draws top engineering acumen to suit complex commercial, institutional, and residential requirements.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-lg font-normal text-[#2E1A0E]">Turnkey Coordination</h4>
                  <p className="leading-relaxed font-light">
                    We eliminate inter-contractor friction, monitoring every stage to ensure specifications are met within agreed timelines without budget inflation.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E] transition-colors"
                >
                  <span>Learn about our practice and team</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FOUR CORE SERVICE CARDS                                      */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4 sm:gap-6">
            <div>
              <span className="editorial-kicker text-terracotta-readable">
                Core Disciplines
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
                Four Integrated Services
              </h2>
            </div>
            <p className="text-sm text-bronze-readable max-w-md font-light leading-relaxed">
              Consolidating architectural planning, interior styling, civil construction, and advanced BIM coordination under unified studio leadership.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {/* Card 1: Interior Design */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#2E1A0E]/8 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
              <div>
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#DFC9BC] flex items-center justify-center text-[#2E1A0E] mb-3 sm:mb-6">
                  <Paintbrush className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <span className="image-caption-text">Service 01</span>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#2E1A0E] mt-1 mb-2 sm:mb-3 leading-snug">Interior Design</h3>
                <p className="text-[11px] sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                  Corporate office floors, luxury residential living, gold retail showrooms, preschools, and boutique hospitality spaces.
                </p>
                <ul className="hidden sm:block space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Executive boardrooms &amp; work bays</span></li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Photorealistic 3D visualization</span></li>
                </ul>
              </div>
              <div className="mt-3 sm:mt-8 pt-2 sm:pt-4 border-t border-[#2E1A0E]/8 sm:border-0">
                <Link href="/design" className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]">
                  <span>Explore</span><ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: Architecture & Consultancy */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#2E1A0E]/8 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
              <div>
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#E5DFDA] flex items-center justify-center text-[#8F3D2A] mb-3 sm:mb-6">
                  <Building2 className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <span className="image-caption-text">Service 02</span>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#2E1A0E] mt-1 mb-2 sm:mb-3 leading-snug">Architecture &amp; Consultancy</h3>
                <p className="text-[11px] sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                  Master planning, bespoke residential &amp; commercial elevations, space advisory, and technical design consultancy.
                </p>
                <ul className="hidden sm:block space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Architectural planning &amp; elevations</span></li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Design consultancy &amp; feasibility</span></li>
                </ul>
              </div>
              <div className="mt-3 sm:mt-8 pt-2 sm:pt-4 border-t border-[#2E1A0E]/8 sm:border-0">
                <Link href="/design?filter=exterior" className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]">
                  <span>Explore</span><ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3: Construction */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#2E1A0E]/8 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
              <div>
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#FAF8F5] border border-[#2E1A0E]/15 flex items-center justify-center text-[#8F3D2A] mb-3 sm:mb-6">
                  <HardHat className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <span className="image-caption-text">Service 03</span>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#2E1A0E] mt-1 mb-2 sm:mb-3 leading-snug">Construction</h3>
                <p className="text-[11px] sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                  Full-cycle civil construction: topographic survey, deep foundation excavation, rebar reinforcement, brickwork, and interior fit-outs.
                </p>
                <ul className="hidden sm:block space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Multi-storey structural framing</span></li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Turnkey interior fit-out execution</span></li>
                </ul>
              </div>
              <div className="mt-3 sm:mt-8 pt-2 sm:pt-4 border-t border-[#2E1A0E]/8 sm:border-0">
                <Link href="/construction" className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]">
                  <span>Explore</span><ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 4: BIM Solutions */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#2E1A0E]/8 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
              <div>
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#E5DFDA] flex items-center justify-center text-[#2E1A0E] mb-3 sm:mb-6">
                  <Cpu className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <span className="image-caption-text">Service 04</span>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#2E1A0E] mt-1 mb-2 sm:mb-3 leading-snug">BIM Solutions</h3>
                <p className="text-[11px] sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                  Parametric 3D building information modelling, MEP clash detection, material take-offs, and coordinated working drawing documentation.
                </p>
                <ul className="hidden sm:block space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Inter-disciplinary clash resolution</span></li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable shrink-0" /><span>Model-driven BOQ &amp; as-builts</span></li>
                </ul>
              </div>
              <div className="mt-3 sm:mt-8 pt-2 sm:pt-4 border-t border-[#2E1A0E]/8 sm:border-0">
                <Link href="/bim-solutions" className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]">
                  <span>Explore</span><ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. ESTIMATED PRICE CALCULATOR                                   */}
      {/* ============================================================== */}
      <PriceCalculator />

      {/* ============================================================== */}
      {/* 4B. 3-COLUMN KINETIC ARCHITECTURAL GALLERY                     */}
      {/* ============================================================== */}
      <KineticGalleryBand />

      {/* ============================================================== */}
      {/* 5. FEATURED WORKS (Hover Cards + Modal)                        */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="editorial-kicker text-terracotta-readable">Portfolio Highlights</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">Featured Projects</h2>
            </div>
            <Link href="/design" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E] transition-colors">
              <span>View All Projects</span><ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenLightbox={(p) => setSelectedProject(p)}
                priority={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. DUSK RENDER SHOWCASE (replaced hero image lives here)       */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="editorial-kicker text-terracotta-readable">Architectural Visualisation</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
                Dusk elevation render — residential facade.
              </h2>
              <p className="text-sm sm:text-base text-[#2B2B2B]/80 font-light leading-relaxed">
                Photorealistic dusk rendering capturing warm façade lighting, articulated limestone louvers, and landscaped ground plane. Every material, shadow, and detail modelled to specification before a single brick is laid.
              </p>
              <Link href="/design" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E] transition-colors">
                <span>Explore the portfolio</span><ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src={duskShowcase.src}
                  alt={duskShowcase.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-[72%_30%]"
                  unoptimized={isDynamicImageSrc(duskShowcase.src)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. RENDER VS. EXECUTION COMPARISON (MMTC-PAMP Boutique)        */}
      {/* ============================================================== */}
      {mmtcProject?.sliderComparison && (
        <section className="py-24 lg:py-32 bg-[#F7F4F1]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-[11px] font-semibold tracking-widest uppercase">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Execution Fidelity</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
                  From 3D Render to Executed Reality.
                </h2>
                <p className="text-sm sm:text-base text-[#2B2B2B]/80 font-light leading-relaxed">
                  Compare our 3D conceptual design for MMTC-PAMP&apos;s Swiss gold retail store against the finished physical boutique in Thane, Mumbai.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(mmtcProject)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase text-[#2E1A0E] bg-[#DFC9BC] hover:bg-[#2E1A0E] hover:text-white transition-colors"
                  >
                    <span>View MMTC Gallery &amp; Plan</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage={mmtcProject.sliderComparison.beforeImage}
                  afterImage={mmtcProject.sliderComparison.afterImage}
                  beforeLabel={mmtcProject.sliderComparison.beforeLabel}
                  afterLabel={mmtcProject.sliderComparison.afterLabel}
                  note={mmtcProject.sliderComparison.note}
                  aspectRatio="aspect-[16/11]"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 8. ROLLING CLIENT REVIEWS                                      */}
      {/* ============================================================== */}
      <ReviewsMarquee />

      {/* ============================================================== */}
      {/* 9. VERIFIED STATS COUNTER                                      */}
      {/* ============================================================== */}
      <section className="py-20 bg-[#2E1A0E] text-[#E5DFDA] border-t border-[#2E1A0E]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E5DFDA]/15">
            {BRAND_DATA.stats.map((stat, idx) => (
              <div key={idx} className={`pt-6 md:pt-0 ${idx > 0 ? 'md:pl-8' : ''}`}>
                <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white">
                  {stat.value}<span className="text-[#DFC9BC] text-2xl sm:text-3xl">{stat.suffix}</span>
                </div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFC9BC] mt-2">{stat.label}</h3>
                <p className="text-xs text-[#E5DFDA]/60 mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 10. FREQUENTLY ASKED QUESTIONS (F&Q)                           */}
      {/* ============================================================== */}
      <FaqSection />

      <PageMediaGallery
        page="home"
        kicker="Studio Highlights"
        heading="Recent Photos &amp; Walkthrough Reels"
        subtitle="Latest project photography and walkthrough clips from DESIGNIUM."
        bgClass="bg-[#FAF8F5]"
      />

      {/* ============================================================== */}
      {/* 11. CTA BAND                                                   */}
      {/* ============================================================== */}
      <ProjectCtaBand
        title="Formulate your next landmark with DESIGNIUM."
        subtitle="Connect directly with our Principal Architect to explore conceptual planning, interior design, construction execution, or BIM coordination."
      />

      {/* Lightbox Modal */}
      {selectedProject && (
        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
