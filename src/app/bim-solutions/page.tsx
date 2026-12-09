'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { BIM_SERVICES_LIST } from '@/data/projects';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import PageMediaGallery from '@/components/PageMediaGallery';
import { 
  Cpu, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight, 
  FileText, 
  Box, 
  SlidersHorizontal, 
  Compass, 
  AlertCircle 
} from 'lucide-react';

const Pavilion3DCanvas = dynamic(() => import('@/components/Pavilion3DCanvas'), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-[#DFC9BC]"
      style={{ background: 'radial-gradient(circle at 60% 45%, #4A2919 0%, #1E130D 58%, #130C08 100%)' }}
    >
      Loading 3D BIM Pavilion...
    </div>
  ),
});

export default function BimSolutionsPage() {
  const { team, resolveImage } = useCms();
  const [heroView, setHeroView] = useState<'3d' | 'plan'>('3d');
  const sintuKumar = team.find((m) => m.name === 'Ar. Sintu Kumar') || team[4];

  const mmtcPlanView = resolveImage(
    "mmtc_plan_view",
    "MMTC-PAMP Coordinated Architectural Plan View and Spatial Flow"
  );

  const elevationVisual = resolveImage(
    "elevation_day",
    "Daylight Architectural Facade Fenestration and Louver Coordinated Model"
  );

  const mepVisual = resolveImage(
    "dibber_site_3",
    "Coordinated Ceiling Mechanical and Electrical Conduit Layout on Site"
  );

  return (
    <>
      {/* ============================================================== */}
      {/* 1. EDITORIAL HEADER & SERVICE STATUS                           */}
      {/* ============================================================== */}
      <section className="pt-36 pb-20 lg:pb-28 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
                  <Cpu className="w-3.5 h-3.5 text-[#B8654F]" />
                  <span>Building Information Modeling</span>
                </div>
                <span className="px-3 py-1 rounded-md bg-[#8F3D2A] text-white text-[11px] font-semibold tracking-wider uppercase">
                  [CONFIRM SERVICES WITH CLIENT]
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
                BIM Coordination &amp; Technical Precision.
              </h1>

              <p className="text-base sm:text-lg text-[#2B2B2B]/85 font-light leading-relaxed max-w-2xl">
                Disciplined 3D building information modelling, cross-trade clash detection, model-driven quantity take-offs, and coordinated working drawing packages that minimize on-site deviations.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?service=BIM%20Solutions"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs"
                >
                  <span>Initiate BIM Dialogue</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#2E1A0E] border border-[#2E1A0E]/25 hover:border-[#2E1A0E] transition-colors"
                >
                  <span>Explore BIM Scope</span>
                </a>
              </div>
            </div>

            {/* Visual: Interactive 3D BIM Pavilion (Option 4) + Plan Toggle */}
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#18100B] border border-[#2E1A0E]/15 shadow-xl">
                {heroView === '3d' ? (
                  <Pavilion3DCanvas />
                ) : (
                  <Image
                    src={mmtcPlanView.src}
                    alt={mmtcPlanView.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                    unoptimized={isDynamicImageSrc(mmtcPlanView.src)}
                  />
                )}
                <div className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 p-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                  <button
                    type="button"
                    onClick={() => setHeroView('3d')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                      heroView === '3d' ? 'bg-[#B8654F] text-white' : 'text-[#DFC9BC] hover:text-white'
                    }`}
                  >
                    3D Model
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroView('plan')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                      heroView === 'plan' ? 'bg-[#B8654F] text-white' : 'text-[#DFC9BC] hover:text-white'
                    }`}
                  >
                    2D Plan
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-20 p-3 rounded-2xl bg-black/60 backdrop-blur-md text-white text-[11px] flex items-center justify-between pointer-events-none">
                  <span className="image-caption-text text-white">
                    {heroView === '3d' ? 'INTERACTIVE 3D BIM PAVILION' : 'COORDINATED ARCHITECTURAL PLAN'}
                  </span>
                  <span className="text-[10px] uppercase text-[#DFC9BC] font-medium">
                    {heroView === '3d' ? 'Drag or Move Cursor' : 'Model Layout'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. SERVICES BREAKDOWN (Accurate & General Descriptions)        */}
      {/* ============================================================== */}
      <section id="services" className="py-24 lg:py-32 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="editorial-kicker text-terracotta-readable">
                Operational Scope
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-[#8F3D2A]/10 text-terracotta-readable">
                [CONFIRM SERVICES WITH CLIENT]
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-1">
              BIM Services &amp; Technical Capabilities
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Standardized digital modeling workflows designed to eliminate spatial conflicts between architectural intent, structural engineering, and building services before site groundbreaking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BIM_SERVICES_LIST.map((srv, idx) => (
              <div
                key={srv.id}
                className="bg-white p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                      Capability 0{idx + 1}
                    </span>
                    <Box className="w-4 h-4 text-[#8F3D2A]/60" />
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mb-3">
                    {srv.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#2E1A0E]/8 flex items-center gap-2 text-xs text-terracotta-readable font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Technical Deliverable Package</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. COORDINATION & TECHNICAL ARTIFACTS SHOWCASE                 */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="editorial-kicker text-terracotta-readable">
                Clash Prevention
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] leading-tight">
                Federated Spatial Coordination
              </h2>
              <p className="text-sm sm:text-base text-[#2B2B2B]/85 font-light leading-relaxed">
                By synthesizing architectural schemes with MEP routing (mechanical ductwork, electrical trays, plumbing stacks, and fire safety systems), our team resolves dimensional bottlenecks in the digital twin. This directly protects owner budgets against site change orders.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-terracotta-readable shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#2E1A0E]">Architectural &amp; Structural Alignment</h4>
                    <p className="text-xs text-[#2B2B2B]/70">Accurate column grids, beam clearances, and structural slab penetrations.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-terracotta-readable shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#2E1A0E]">Pre-Construction Clash Reports</h4>
                    <p className="text-xs text-[#2B2B2B]/70">Hard clashes (pipe through beam) and clearance buffers mapped systematically.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-md border border-[#2E1A0E]/10">
                <Image
                  src={elevationVisual.thumb}
                  alt={elevationVisual.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(elevationVisual.thumb)}
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                  Architectural Elevation
                </div>
              </div>

              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-md border border-[#2E1A0E]/10">
                <Image
                  src={mepVisual.thumb}
                  alt={mepVisual.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  unoptimized={isDynamicImageSrc(mepVisual.thumb)}
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] uppercase font-semibold">
                  Site MEP Layout Verification
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. LED BY AR. SINTU KUMAR (Strictly Based on PDF Facts)        */}
      {/* ============================================================== */}
      {sintuKumar && (
        <section className="py-24 lg:py-32 bg-[#FAF8F5]">
          <div className="max-w-5xl mx-auto px-6 sm:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-14 border border-[#2E1A0E]/10 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#E5DFDA] border border-[#2E1A0E]/10 shadow-sm">
                    <Image
                      src={sintuKumar.image.thumb || sintuKumar.image.src}
                      alt={sintuKumar.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 35vw"
                      className="object-cover"
                      unoptimized={isDynamicImageSrc(sintuKumar.image.thumb || sintuKumar.image.src)}
                    />
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-[#DFC9BC] text-[10px] uppercase font-semibold">
                      Senior Architect &amp; BIM Coordinator
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <div>
                    <span className="editorial-kicker text-terracotta-readable">
                      Practice Leadership
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2E1A0E] mt-1">
                      Led by {sintuKumar.name}
                    </h2>
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#8F3D2A] mt-1">
                      {sintuKumar.role}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#2B2B2B]/85 font-light leading-relaxed">
                    {sintuKumar.bio}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-[#2E1A0E]/10">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#63483A] block">
                      Core Coordination Competencies:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2B2B2B] font-medium">
                      {sintuKumar.credentials.map((cred, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B8654F]" />
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3">
                    <Link
                      href="/contact?service=BIM%20Solutions"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs"
                    >
                      <span>Consult on BIM Scope (Pre-Select)</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <PageMediaGallery
        page="bim"
        kicker="BIM Walkthroughs"
        heading="3D Coordination &amp; Clash Media"
        subtitle="Model walkthrough videos and BIM coordination snapshots."
        bgClass="bg-[#F7F4F1]"
      />

      {/* CTA Band */}
      <ProjectCtaBand
        title="Incorporate BIM accuracy into your project lifecycle."
        subtitle="Connect with our technical team to discuss 3D coordination, clash resolution, and quantity takeoff models."
      />
    </>
  );
}
