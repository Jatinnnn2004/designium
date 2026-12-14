'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { ProjectItem } from '@/data/projects';
import {
  DESIGN_DELIVERY_STAGES,
  DESIGN_SCOPE_PILLARS,
  DESIGN_WORKFLOW_STEPS
} from '@/data/design-process';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCard from '@/components/ProjectCard';
import ProjectLightbox from '@/components/ProjectLightbox';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import PageMediaGallery from '@/components/PageMediaGallery';
import { 
  Sparkles, 
  Layers, 
  MapPin, 
  CheckCircle2, 
  ArrowUpRight,
  Compass
} from 'lucide-react';

type DisciplineFilter = 'All' | 'Interior' | 'Exterior';
type CategoryFilter = 'All' | 'Corporate' | 'Luxury Residential' | 'Retail' | 'Hospitality' | 'Fitness' | 'Educational' | 'Residential Facades';

export default function DesignPage() {
  const { projects, resolveImage } = useCms();
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Filter projects dynamically
  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      // Discipline filter
      const matchesDiscipline =
        selectedDiscipline === 'All' ||
        item.discipline === selectedDiscipline ||
        item.discipline === 'Both' ||
        (selectedDiscipline === 'Exterior' && item.discipline === 'Construction');

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      return matchesDiscipline && matchesCategory;
    });
  }, [projects, selectedDiscipline, selectedCategory]);

  // Comparison projects per user instruction 4:
  // Render vs Execution sliders only for MMTC-PAMP and Jakson cafeteria.
  const mmtcProject = projects.find((p) => p.id === 'mmtc-pamp');
  const jaksonProject = projects.find((p) => p.id === 'jakson-green');
  const gurugramResidence = projects.find((p) => p.id === 'residence-gurugram');
  const dibberPreschool = projects.find((p) => p.id === 'dibber-preschool');

  const gurugramLiving = resolveImage("gurugram_living_render", "Living Room 3D Render");
  const gurugramDining = resolveImage("gurugram_dining_render", "Dining Suite 3D Render");
  const gurugramSite = resolveImage("gurugram_site_progress_3", "On-site masonry and electrical conduits");
  const dibberExterior = resolveImage("dibber_exterior_render", "Dibber exterior facade 3D render");
  const dibberReception = resolveImage("dibber_reception_render", "Dibber reception 3D render");
  const dibberSite = resolveImage("dibber_site_1", "Dibber site boundary and civil construction");

  return (
    <>
      {/* ============================================================== */}
      {/* 1. EDITORIAL PAGE HEADER                                       */}
      {/* ============================================================== */}
      <section className="pt-36 pb-20 lg:pb-24 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#B8654F]" />
              <span>Design Portfolio</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
              Interior Architecture &amp; Facade Design
            </h1>

            <p className="text-base sm:text-lg text-[#2B2B2B]/80 font-light leading-relaxed">
              Explore our portfolio of corporate headquarters, luxury residential residences, educational environments, gold retail stores, and boutique dining concepts.
            </p>
          </div>

          {/* Primary Discipline Tabs (Interior | Architecture & Consultancy) */}
          <div className="mt-10 sm:mt-12 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 border-t border-[#2E1A0E]/10 pt-6 sm:pt-8">
            <div className="flex flex-wrap sm:inline-flex items-center gap-1.5 sm:gap-2 bg-[#E5DFDA]/70 p-1.5 rounded-2xl sm:rounded-full border border-[#2E1A0E]/10 w-full sm:w-fit">
              {(['All', 'Interior', 'Exterior'] as DisciplineFilter[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setSelectedDiscipline(tab);
                    setSelectedCategory('All');
                  }}
                  className={`flex-1 sm:flex-initial text-center px-4 sm:px-6 py-2.5 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-300 ${
                    selectedDiscipline === tab
                      ? 'bg-[#2E1A0E] text-white shadow-md'
                      : 'text-[#2B2B2B] hover:text-[#8F3D2A]'
                  }`}
                >
                  {tab === 'All' ? 'All Disciplines' : tab === 'Interior' ? 'Interior Design' : 'Architecture & Consultancy'}
                </button>
              ))}
            </div>

            <span className="text-xs font-medium text-bronze-readable">
              Showing {filteredProjects.length} Architectural Works
            </span>
          </div>

          {/* Secondary Typology Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {(
              [
                'All',
                'Corporate',
                'Luxury Residential',
                'Retail',
                'Hospitality',
                'Fitness',
                'Educational',
                'Residential Facades'
              ] as CategoryFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wide transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#8F3D2A] text-white shadow-xs'
                    : 'bg-white text-[#2B2B2B] border border-[#2E1A0E]/10 hover:border-[#8F3D2A] hover:text-[#8F3D2A]'
                }`}
              >
                {cat === 'All' ? 'All Typologies' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. MAIN PROJECTS GRID                                          */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <p className="font-serif text-2xl font-normal text-[#2E1A0E]">No projects match this filter selection.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiscipline('All');
                  setSelectedCategory('All');
                }}
                className="text-xs font-semibold tracking-wider uppercase text-terracotta-readable underline"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenLightbox={(p) => setSelectedProject(p)}
                  priority={idx < 3}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Uploaded Design Photos & Videos (Filtered by Discipline & Category) */}
      <PageMediaGallery
        page="design"
        selectedCategory={selectedCategory}
        selectedDiscipline={selectedDiscipline}
        kicker="Design Studio Media"
        heading={
          selectedCategory === 'All'
            ? 'Interior & Architecture Media Gallery'
            : `${selectedCategory} — Photos & Videos`
        }
        subtitle="Curated design photographs, material walkthroughs, and spatial showcase reels."
        bgClass="bg-[#FAF8F5]"
      />

      {/* ============================================================== */}
      {/* 3. INTERACTIVE SLIDER COMPARISONS (MMTC-PAMP & Jakson Cafe)    */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-y border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Verified Technical Fidelity
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Render vs. Execution Case Studies
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Precision is the hallmark of DESIGNIUM. We maintain exact fidelity between 3D architectural plans and final on-site physical builds.
            </p>
          </div>

          {/* Slider 1: MMTC-PAMP (Render vs Finished Store) */}
          {mmtcProject?.sliderComparison && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white p-6 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-terracotta-readable">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Retail Transformation • Thane Mumbai</span>
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E]">
                  MMTC-PAMP Gold Retail Boutique
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 leading-relaxed font-light">
                  Compare our 3D design render against the completed retail showroom. Every display vitrine, illumination fixture, and acoustic panel was installed to millimeter accuracy.
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(mmtcProject)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]"
                  >
                    <span>Inspect Full Gallery & Space Plan</span>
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
          )}

          {/* Slider 2: Jakson Green Cafeteria (Old vs New) */}
          {jaksonProject?.sliderComparison && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white p-6 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-terracotta-readable">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Corporate Renewal • Noida</span>
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E]">
                  Jakson Green Cafeteria Renovation
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 leading-relaxed font-light">
                  Replacing a utilitarian, aging cafeteria with an open, bright biophilic dining hall featuring natural warm wood paneling, designer acoustic light rings, and modular seating arrangements.
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(jaksonProject)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]"
                  >
                    <span>View Jakson Corporate Suite</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage={jaksonProject.sliderComparison.beforeImage}
                  afterImage={jaksonProject.sliderComparison.afterImage}
                  beforeLabel={jaksonProject.sliderComparison.beforeLabel}
                  afterLabel={jaksonProject.sliderComparison.afterLabel}
                  note={jaksonProject.sliderComparison.note}
                  aspectRatio="aspect-[16/11]"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. DESIGN VS. SITE PROGRESS SPOTLIGHT (Gurugram & Dibber)     */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Active Implementations
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Design vs. Site Progress
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Showcasing the journey from 3D photorealistic design renders to physical structural framing and on-site MEP rough-in.
            </p>
          </div>

          {/* Residence, Gurugram (Experion Windchants) */}
          {gurugramResidence && (
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2E1A0E]/10 pb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Residence, Gurugram (Experion Windchants)</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E]">
                    Luxury Residential Architecture
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(gurugramResidence)}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]"
                >
                  <span>Open Residence Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={gurugramLiving.thumb}
                      alt={gurugramLiving.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(gurugramLiving.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Design Render
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Grand Living Room Concept with Bronze Screens</p>
                </div>

                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={gurugramDining.thumb}
                      alt={gurugramDining.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(gurugramDining.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Design Render
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Dining Suite &amp; Custom Millwork Backdrop</p>
                </div>

                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={gurugramSite.thumb}
                      alt={gurugramSite.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(gurugramSite.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#8F3D2A]/90 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Site Progress
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Site Execution: Electrical Conduits &amp; Drywall Partitions</p>
                </div>
              </div>
            </div>
          )}

          {/* Dibber International Preschool, Gurugram */}
          {dibberPreschool && (
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2E1A0E]/10 pb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Dibber International Preschool, Gurugram</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E]">
                    Nordic Early Education Architecture &amp; Interiors
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(dibberPreschool)}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-terracotta-readable hover:text-[#2E1A0E]"
                >
                  <span>Open Dibber Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={dibberExterior.thumb}
                      alt={dibberExterior.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(dibberExterior.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Exterior Render
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Nordic Facade Concept with Rhythmic Color Fins</p>
                </div>

                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={dibberReception.thumb}
                      alt={dibberReception.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(dibberReception.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2E1A0E]/80 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Interior Render
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Parent Welcome Reception &amp; Biophilic Light Design</p>
                </div>

                <div className="space-y-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={dibberSite.thumb}
                      alt={dibberSite.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(dibberSite.thumb)}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#8F3D2A]/90 backdrop-blur-md text-[10px] uppercase font-semibold text-white tracking-wider">
                      Site Progress
                    </div>
                  </div>
                  <p className="text-xs text-[#2B2B2B] font-medium">Site Construction: Foundation, Boundary &amp; Structural Frame</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. INTERIOR & ARCHITECTURAL DESIGN STEPS (Company Profile PDF) */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5] border-t border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="editorial-kicker text-terracotta-readable inline-flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#B8654F]" />
                <span>Design &amp; Interior Methodology</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E]">
                From Concept Brief to Handover in 6 Steps
              </h2>
              <p className="text-sm sm:text-base text-bronze-readable font-light leading-relaxed">
                As a multi-professional studio under one roof, DESIGNIUM rationalizes coordination between interior architecture, specialized engineering, tendering, and site execution—reducing delivery timelines and safeguarding your budget.
              </p>
            </div>

            <div className="bg-white px-5 py-4 rounded-2xl border border-[#2E1A0E]/10 shadow-xs shrink-0 max-w-sm">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-terracotta-readable">
                Single-Roof Delivery Framework
              </p>
              <p className="text-xs text-[#2B2B2B]/80 font-light mt-1 leading-relaxed">
                Structured across Stage I (Planning &amp; Tenders), Stage II (Design &amp; Engineering Coordination), and Stage III (Owner Supervision).
              </p>
            </div>
          </div>

          {/* 3 Stage Summary Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DESIGN_DELIVERY_STAGES.map((stageItem) => (
              <div
                key={stageItem.stage}
                className="bg-[#2E1A0E] text-white p-7 rounded-3xl shadow-md space-y-3"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#DFC9BC] text-[10px] font-semibold uppercase tracking-widest">
                  {stageItem.stage}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                  {stageItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E5DFDA]/85 font-light leading-relaxed">
                  {stageItem.description}
                </p>
              </div>
            ))}
          </div>

          {/* 6-Step Interior & Architecture Process Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESIGN_WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white p-7 sm:p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                      {item.stage} • {item.stageLabel}
                    </span>
                    <span className="font-serif text-3xl font-light text-[#63483A]/45">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[#2E1A0E]/8">
                  {item.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2 text-xs text-[#2B2B2B]/90"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B8654F] shrink-0 mt-0.5" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. SPECIALIZED INTERIOR & CONSULTANCY SCOPE (Company Profile)  */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-t border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="max-w-3xl space-y-2">
            <span className="editorial-kicker text-terracotta-readable">
              Multidisciplinary Scope
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E]">
              Interior Architecture, Technical Services &amp; Control
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable font-light leading-relaxed">
              Every specialized discipline—from illumination and custom furniture to kitchen engineering, acoustics, bid comparison, and payment certification—is managed cleanly under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {DESIGN_SCOPE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-xs space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                    {pillar.stageBadge}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[#2E1A0E]/8">
                  {pillar.items.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2B2B2B]/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#B8654F] shrink-0 mt-0.5" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <ProjectCtaBand
        title="Commission an exceptional interior or architectural design."
        subtitle="Schedule a consultation with our design directors to review your floor plans, site location, and spatial aspirations."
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
