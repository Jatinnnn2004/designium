'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CONSTRUCTION_PROCESS, 
  CONSTRUCTION_12_PHASES,
  CONSTRUCTION_PHASES_AT_A_GLANCE,
  ProjectItem, 
} from '@/data/projects';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectLightbox from '@/components/ProjectLightbox';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import PageMediaGallery from '@/components/PageMediaGallery';
import ConstructionSiteArchive from '@/components/ConstructionSiteArchive';
import { 
  Building2, 
  HardHat, 
  CheckCircle2, 
  ArrowUpRight, 
  Layers, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Coins, 
  AlertCircle 
} from 'lucide-react';

export default function ConstructionPage() {
  const { projects, timeline, fitouts, resolveImage } = useCms();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeProcessStage, setActiveProcessStage] = useState(0);
  const [selectedPhaseGroup, setSelectedPhaseGroup] = useState<string>('all');

  // Elevation and City Tower data
  const residentialElevationProject = projects.find((p) => p.id === 'residential-elevations');
  const cityTowerProject = projects.find((p) => p.id === 'city-tower');

  const heroElevation = resolveImage(
    "elevation_facade_2_dusk", 
    "DESIGNIUM Contemporary Multi-Storey Residential Facade Architecture"
  );

  const elevationDusk = resolveImage("elevation_dusk", "Residential elevation dusk view");
  const elevationDay = resolveImage("elevation_day", "Residential elevation daylight study");
  const elevationModern3 = resolveImage("elevation_modern_3", "Contemporary multi-unit residential elevation");
  const cityTowerFacade = resolveImage("city_tower_facade", "City Tower Commercial Building Facade Render");
  const cityTowerSite1 = resolveImage("city_tower_site_1", "City Tower superstructure under construction");
  const cityTowerSite3 = resolveImage("city_tower_site_3", "Ground podium column casting and shuttering");
  const hoardingImage = resolveImage("construction_hoarding", "Raghav Infratech Project Site Hoarding");

  const surveyImage1 = resolveImage(
    "survey_total_station_1",
    "Digital Total Station Survey Sector-105 Noida"
  );
  const surveyImage2 = resolveImage(
    "survey_total_station_2",
    "Survey leveling instruments and plot validation"
  );

  return (
    <>
      {/* ============================================================== */}
      {/* 1. HERO SECTION: RESIDENTIAL ELEVATION & CIVIL EXECUTION       */}
      {/* ============================================================== */}
      <section className="pt-36 pb-20 lg:pb-28 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
                <HardHat className="w-3.5 h-3.5 text-[#B8654F]" />
                <span>Civil Construction &amp; Turnkey Execution</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
                Structural integrity. Precision civil execution.
              </h1>

              <p className="text-base sm:text-lg text-[#2B2B2B]/85 font-light leading-relaxed max-w-2xl">
                From landmark residential builder-floor elevations to commercial concrete superstructures, topographic plot investigations, and turnkey interior fit-out delivery across Delhi NCR.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs"
                >
                  <span>Plan Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#2E1A0E] border border-[#2E1A0E]/25 hover:border-[#2E1A0E] transition-colors"
                >
                  <span>View Construction Timeline</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#E5DFDA] border border-[#2E1A0E]/10 shadow-lg group">
                <Image
                  src={heroElevation.src}
                  alt={heroElevation.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-102 transition-transform duration-700"
                  priority
                  unoptimized={isDynamicImageSrc(heroElevation.src)}
                />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/60 backdrop-blur-md text-white text-[11px] flex items-center justify-between">
                  <span className="image-caption-text text-white">DELHI NCR • RESIDENTIAL ELEVATION</span>
                  <span className="text-[10px] uppercase text-[#DFC9BC] font-medium">Design Render</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. RESIDENTIAL BUILDINGS & ELEVATIONS                          */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="editorial-kicker text-terracotta-readable">
                Residential Typologies
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
                Luxury Residential Buildings
              </h2>
            </div>
            <p className="text-sm text-bronze-readable max-w-md font-light leading-relaxed">
              Elevations crafted for builder floors, private villas, and multi-dwelling residences, prioritizing thermal performance, privacy louvers, and ambient facade lighting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Elevation 1: Dusk Perspective */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DFDA]">
                <Image
                  src={elevationDusk.thumb}
                  alt={elevationDusk.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized={isDynamicImageSrc(elevationDusk.thumb)}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                  Dusk Lighting Study
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] uppercase font-semibold">
                  Design Render
                </div>
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-terracotta-readable">
                  Delhi NCR
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mt-1 mb-2">
                  Sculptural Stone &amp; Brass Louver Facade
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-4">
                  Multi-tier facade with warm fluted limestone pilasters, horizontal balcony planters, and concealed continuous perimeter lighting.
                </p>
                {residentialElevationProject && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(residentialElevationProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-readable hover:text-[#2E1A0E]"
                  >
                    <span>View Elevation Set</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Elevation 2: Daylight Perspective */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DFDA]">
                <Image
                  src={elevationDay.thumb}
                  alt={elevationDay.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized={isDynamicImageSrc(elevationDay.thumb)}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                  Daylight Study
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] uppercase font-semibold">
                  Design Render
                </div>
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-terracotta-readable">
                  Delhi NCR
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mt-1 mb-2">
                  Solar Shading &amp; Fenestration Detail
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-4">
                  Daytime solar exposure analysis integrating double-glazed low-E thermal fenestrations and cantilevered shading overhangs.
                </p>
                {residentialElevationProject && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(residentialElevationProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-readable hover:text-[#2E1A0E]"
                  >
                    <span>View Elevation Set</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Elevation 3: Modern Multi-Dwelling */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DFDA]">
                <Image
                  src={elevationModern3.thumb}
                  alt={elevationModern3.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized={isDynamicImageSrc(elevationModern3.thumb)}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                  Builder Floor Design
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] uppercase font-semibold">
                  Design Render
                </div>
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-terracotta-readable">
                  Delhi NCR
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mt-1 mb-2">
                  Contemporary Multi-Dwelling Facade
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed mb-4">
                  Crisp rectilinear volumes clad in durable textured porcelain tiles, black powder-coated aluminium frames, and tempered glass balconies.
                </p>
                {residentialElevationProject && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(residentialElevationProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-readable hover:text-[#2E1A0E]"
                  >
                    <span>View Elevation Set</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. COMMERCIAL BUILDINGS (City Tower Hub)                       */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
                <Building2 className="w-3.5 h-3.5" />
                <span>Commercial Architecture &amp; Construction</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] leading-tight">
                City Tower Commercial Building
              </h2>

              <p className="text-base text-[#2B2B2B]/80 font-light leading-relaxed">
                Designed as a premier corporate destination, City Tower combines structural glass curtain walling, retail podiums, high-efficiency vertical transportation cores, and column-free floor plates tailored for institutional tenants.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-terracotta-readable shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#2E1A0E]">Curtain Wall Glazing &amp; Thermal Louvers</h4>
                    <p className="text-xs text-[#2B2B2B]/70">Engineered to reduce solar heat gain while maximizing natural ambient light.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-terracotta-readable shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#2E1A0E]">Multi-tier Structural Execution</h4>
                    <p className="text-xs text-[#2B2B2B]/70">Heavy reinforced concrete frame monitored throughout every pour.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                {cityTowerProject && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(cityTowerProject)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase text-[#2E1A0E] bg-[#DFC9BC] hover:bg-[#2E1A0E] hover:text-white transition-colors"
                  >
                    <span>View City Tower Site &amp; Render Gallery</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* City Tower Visual Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-xl border border-[#2E1A0E]/15">
                <Image
                  src={cityTowerFacade.src}
                  alt={cityTowerFacade.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(cityTowerFacade.src)}
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#2E1A0E]/85 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                  Design Render
                </div>
              </div>

              {/* Under-construction site progress grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5DFDA] border border-[#2E1A0E]/10">
                  <Image
                    src={cityTowerSite1.thumb}
                    alt={cityTowerSite1.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(cityTowerSite1.thumb)}
                  />
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                    Superstructure Progress
                  </div>
                </div>

                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5DFDA] border border-[#2E1A0E]/10">
                  <Image
                    src={cityTowerSite3.thumb}
                    alt={cityTowerSite3.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(cityTowerSite3.thumb)}
                  />
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                    Podium Level Pour
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. CONSTRUCTION PROGRESS TIMELINE                              */}
      {/* ============================================================== */}
      <section id="timeline" className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Full-Cycle Civil Delivery
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Construction Progress Timeline
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              From site survey and foundation excavation to rebar reinforcement, brickwork, and turnkey handover. Step 6 demonstrates our completed architectural vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeline.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-[#E5DFDA]">
                  <Image
                    src={step.image.thumb || step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    unoptimized={isDynamicImageSrc(step.image.thumb || step.image.src)}
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/85 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                    {step.phase}
                  </div>
                  <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-[#DFC9BC] text-[10px] font-semibold uppercase tracking-wider">
                    {step.tag}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-terracotta-readable font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{step.location}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#2B2B2B]/80 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4B. COMPLETE 12-PHASE CONSTRUCTION PROCESS (START TO FINISH)   */}
      {/* ============================================================== */}
      <section id="complete-process" className="py-24 lg:py-32 bg-white border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="editorial-kicker text-terracotta-readable">
                Complete Construction Process: Start to Finish
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E]">
                12 Major Phases of Building Construction
              </h2>
              <p className="text-sm sm:text-base text-bronze-readable font-light leading-relaxed">
                Construction of a building or residence generally progresses across 12 structured phases—starting from land selection and legal verification and culminating in rigorous final testing and key handover.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F5] border border-[#2E1A0E]/10 text-xs font-semibold text-[#2E1A0E] shrink-0">
              <span>Showing {(selectedPhaseGroup === 'all' ? CONSTRUCTION_12_PHASES : CONSTRUCTION_12_PHASES.filter((p) => p.group === selectedPhaseGroup)).length} of 12 Phases</span>
            </span>
          </div>

          {/* Interactive Phase Group Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All 12 Phases' },
              { id: '1-2', label: '1–2 Planning' },
              { id: '3-4', label: '3–4 Foundation & Plinth' },
              { id: '5', label: '5 Structure' },
              { id: '6', label: '6 Masonry' },
              { id: '7-8', label: '7–8 MEP & Plastering' },
              { id: '9-11', label: '9–11 Finishing' },
              { id: '12', label: '12 Handover' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPhaseGroup(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                  selectedPhaseGroup === tab.id
                    ? 'bg-[#2E1A0E] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-[#2B2B2B] border border-[#2E1A0E]/10 hover:border-[#8F3D2A] hover:text-[#8F3D2A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 12 Phase Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(selectedPhaseGroup === 'all'
              ? CONSTRUCTION_12_PHASES
              : CONSTRUCTION_12_PHASES.filter((p) => p.group === selectedPhaseGroup)
            ).map((phase) => {
              const phaseImg = resolveImage(phase.imageKey, phase.title);
              return (
                <article
                  key={phase.number}
                  className="bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DFDA]">
                      <Image
                        src={phaseImg.src}
                        alt={phase.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        unoptimized={isDynamicImageSrc(phaseImg.src)}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/90 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                        Phase {phase.number}
                      </div>
                      <div className="absolute bottom-3 left-4 right-4">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#DFC9BC]">
                          {phase.groupLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] leading-snug">
                        {phase.phaseNumber}. {phase.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                        {phase.elaboration}
                      </p>

                      <ul className="space-y-2 pt-3 border-t border-[#2E1A0E]/10 text-xs text-[#2B2B2B] font-medium">
                        {phase.activities.map((act, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8F3D2A] shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Construction Phases at a Glance + Overlapping Activities Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            <div className="lg:col-span-7 bg-[#FAF8F5] rounded-3xl border border-[#2E1A0E]/10 overflow-hidden shadow-xs">
              <div className="px-6 sm:px-8 py-5 border-b border-[#2E1A0E]/10 bg-[#2E1A0E] text-white flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#DFC9BC] font-semibold block">
                    Summary Matrix
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-white">
                    Construction Phases at a Glance
                  </h3>
                </div>
                <span className="text-xs text-[#DFC9BC]">Phases 01 – 12</span>
              </div>

              <div className="divide-y divide-[#2E1A0E]/8">
                <div className="grid grid-cols-12 px-6 sm:px-8 py-3 bg-[#E5DFDA]/50 text-[11px] font-semibold uppercase tracking-wider text-[#63483A]">
                  <span className="col-span-3">Phase</span>
                  <span className="col-span-9">Main Work</span>
                </div>
                {CONSTRUCTION_PHASES_AT_A_GLANCE.map((row) => (
                  <div
                    key={row.phases}
                    className="grid grid-cols-12 px-6 sm:px-8 py-3.5 text-sm items-center hover:bg-white transition-colors"
                  >
                    <span className="col-span-3 font-serif text-lg font-medium text-[#8F3D2A]">
                      {row.phases}
                    </span>
                    <span className="col-span-9 text-[#2E1A0E] font-medium">
                      {row.mainWork}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#2E1A0E] text-[#E5DFDA] rounded-3xl p-8 sm:p-10 space-y-5 shadow-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B8654F]/25 border border-[#B8654F]/40 text-[#DFC9BC] text-[11px] font-semibold uppercase tracking-widest">
                <AlertCircle className="w-3.5 h-3.5 text-[#B8654F]" />
                <span>Important Site Sequencing Note</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-snug">
                Parallel &amp; Overlapping Site Activities
              </h3>

              <p className="text-sm text-[#E5DFDA]/85 font-light leading-relaxed">
                Important: On an active construction site, some activities overlap rather than occurring as isolated silos. For example, electrical conduit chasing and plumbing rough-in installations happen alongside brickwork and plaster preparation to save weeks on schedule and avoid wall cutting after curing.
              </p>

              <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-[#DFC9BC]">
                <p>• Masonry &amp; lintel work coordinates directly with electrical box placement.</p>
                <p>• Plumbing pressure testing concludes prior to bathroom waterproofing &amp; screeding.</p>
                <p>• Putty &amp; primer coats synchronize with false ceiling framing and joinery installation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4C. REAL SITE EXECUTION ARCHIVE (36 Photos & 15 Videos)        */}
      {/* ============================================================== */}
      <ConstructionSiteArchive />

      {/* ============================================================== */}
      {/* 5. INTERIOR FIT-OUT EXECUTION (Jakson, Dibber, Shair House)    */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Turnkey Interior Fit-Outs
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Interior Fit-Out Execution
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Active on-site craftsmanship across corporate headquarters, early childhood educational facilities, and luxury high-rise residences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {fitouts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Photo Collage of site photos */}
                  <div className="grid grid-cols-2 gap-1.5 p-2 bg-[#E5DFDA]/30">
                    {item.images.slice(0, 4).map((img, idx) => (
                      <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E5DFDA]">
                        <Image
                          src={img.thumb || img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, 20vw"
                          className="object-cover"
                          unoptimized={isDynamicImageSrc(img.thumb || img.src)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                        {item.typology}
                      </span>
                      <span className="text-xs text-bronze-readable font-medium">
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-[#2E1A0E]/8 flex items-center gap-2 text-xs text-terracotta-readable font-semibold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-[#B8654F]" />
                    <span>On-Site Fit-Out Verification</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. OUR PROCESS (Folded 3-Stage Methodology from PDF)          */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Structured Methodology
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Our 3-Stage Construction Process
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Our sequential framework guarantees disciplined progress from initial working drawings through multi-trade design coordination to on-site execution.
            </p>
          </div>

          {/* Process Stage Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONSTRUCTION_PROCESS.map((stage, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                      {stage.stage}
                    </span>
                    <span className="font-serif text-2xl font-light text-[#63483A]/50">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mb-3">
                    {stage.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#2E1A0E]/8 flex items-center gap-2 text-xs font-medium text-terracotta-readable">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Quality Assured Milestone</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. QUALITY / TIME / COST MANAGEMENT TRIFECTA                   */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Rigorous Governance
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Quality, Time &amp; Cost Management
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              The three core pillars ensuring every construction commission is structurally sound, punctually delivered, and financially controlled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Block 1: Quality Management */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E5DFDA] text-[#8F3D2A] flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                  Quality Management
                </h3>
                <p className="text-xs uppercase tracking-wider text-terracotta-readable font-semibold mt-1 mb-4">
                  Planning • Assurance • Control
                </p>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                  Adherence to technical building codes and material specifications. We conduct routine concrete cylinder crush testing, steel tensile verification, joinery tolerance checks, and zero-defect handover inspections.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Routine on-site concrete cube &amp; rebar testing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Strict zero-tolerance waterproofing audits</span>
                </li>
              </ul>
            </div>

            {/* Block 2: Time Management */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#DFC9BC] text-[#2E1A0E] flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                  Time Management
                </h3>
                <p className="text-xs uppercase tracking-wider text-terracotta-readable font-semibold mt-1 mb-4">
                  Sequencing • Duration • Control
                </p>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                  Methodical activity definition, critical path analysis, duration forecasting, and synchronized inter-trade scheduling to completely eliminate site trade bottlenecks.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Critical path scheduling &amp; milestone baselines</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Proactive multi-contractor coordination</span>
                </li>
              </ul>
            </div>

            {/* Block 3: Cost Management */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E5DFDA] text-[#8F3D2A] flex items-center justify-center mb-6">
                  <Coins className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                  Cost Management
                </h3>
                <p className="text-xs uppercase tracking-wider text-terracotta-readable font-semibold mt-1 mb-4">
                  Estimating • Budgeting • Auditing
                </p>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                  Precision quantity surveying, transparent rate comparative analysis, milestone-based billing approval, and rigorous expenditure tracking to prevent unauthorized budget inflation.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-[#2B2B2B] pt-4 border-t border-[#2E1A0E]/8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Comparative tender bid rate verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-readable" />
                  <span>Milestone-backed contractor payment certification</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. SITE SURVEYING & TOPOGRAPHIC INVESTIGATION                  */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta-readable">
                <MapPin className="w-3.5 h-3.5" />
                <span>Sector-105, Noida Field Investigation</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] leading-tight">
                Topographic Surveying &amp; Soil Leveling
              </h2>

              <p className="text-base text-[#2B2B2B]/80 font-light leading-relaxed">
                Prior to structural excavation, DESIGNIUM performs comprehensive physical site surveys. Utilizing digital total stations, optical levels, and boundary markers, our engineers eliminate coordinate discrepancies before column footings are dug.
              </p>

              <div className="space-y-2.5 text-xs text-[#2B2B2B] font-medium pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-readable" />
                  <span>Digital Total Station coordinate mapping</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-readable" />
                  <span>Plot contouring and drainage gradient analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-readable" />
                  <span>Statutory setback and boundary alignment</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-lg border border-[#2E1A0E]/10">
                <Image
                  src={surveyImage1.thumb}
                  alt={surveyImage1.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(surveyImage1.thumb)}
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                  Total Station • Sec-105
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-lg border border-[#2E1A0E]/10">
                <Image
                  src={surveyImage2.thumb}
                  alt={surveyImage2.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(surveyImage2.thumb)}
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                  Leveling &amp; Alignment
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 9. RAGHAV INFRATECH (Civil Capability Partner)                 */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-[#2E1A0E] text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Ambient pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#DFC9BC_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8654F]/20 text-[#DFC9BC] border border-[#B8654F]/30 text-xs font-semibold tracking-widest uppercase">
                  <HardHat className="w-3.5 h-3.5 text-[#B8654F]" />
                  <span>Execution Capability Partner</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                  Raghav Infratech Civil Capability
                </h2>

                <div className="inline-block px-3 py-1 rounded-md bg-[#8F3D2A] text-white text-xs font-semibold tracking-wider uppercase mb-2">
                  [CONFIRM RELATIONSHIP WITH CLIENT]
                </div>

                <p className="text-sm sm:text-base text-[#E5DFDA]/90 font-light leading-relaxed">
                  Designium leverages robust on-site civil execution and heavy structural capability through our construction execution ecosystem. From tower crane deployment and automated batching to strict on-site safety adherence, our civil teams ensure architectural intent translates directly into concrete durability.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-[#E5DFDA]/85">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8654F]" />
                    <span>Seismic Grade Reinforcement</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8654F]" />
                    <span>Dedicated Material Testing Labs</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8654F]" />
                    <span>Daily Progress &amp; Quality Audits</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8654F]" />
                    <span>Zero Tolerance Cover Thickness</span>
                  </div>
                </div>
              </div>

              {/* Hoarding & Construction Visual */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-black/40 border border-white/20 shadow-xl">
                  <Image
                    src={hoardingImage.thumb}
                    alt={hoardingImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(hoardingImage.thumb)}
                  />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs text-[#DFC9BC] text-[10px] font-semibold uppercase">
                    On-Site Project Hoarding
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#DFC9BC]/80 italic">
                  <AlertCircle className="w-4 h-4 text-[#B8654F] shrink-0" />
                  <span>Documented site hoarding &amp; structural machinery at active Delhi NCR site.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uploaded Construction Photos & Videos from Admin */}
      <PageMediaGallery
        page="construction"
        kicker="Site Media Showcase"
        heading="Construction Photos &amp; Walkthrough Videos"
        subtitle="On-site civil progress photographs, structural inspections, and project walkthrough videos."
        bgClass="bg-[#FAF8F5]"
      />

      {/* CTA Band */}
      <ProjectCtaBand
        title="Plan your construction or development project."
        subtitle="Consult directly with our structural and civil execution leads for site surveys, working drawings, and comprehensive execution supervision."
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
