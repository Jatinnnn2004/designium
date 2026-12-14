'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { EXTENDED_TEAM, BRAND_DATA } from '@/data/projects';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import { 
  Award, 
  GraduationCap, 
  Leaf, 
  ArrowUpRight, 
  CheckCircle2, 
  Users 
} from 'lucide-react';

export default function AboutPage() {
  const { team } = useCms();
  return (
    <>
      {/* ============================================================== */}
      {/* 1. EDITORIAL STUDIO HEADER                                     */}
      {/* ============================================================== */}
      <section className="pt-36 pb-20 lg:pb-24 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
              <Users className="w-3.5 h-3.5 text-[#B8654F]" />
              <span>Studio &amp; Core Leadership</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
              Ethics of Professionalism. Passion for Spatial Distinction.
            </h1>

            <p className="text-base sm:text-xl text-[#2B2B2B]/85 font-light leading-relaxed">
              Founded by Principal Architect Ar. Kuldeep Raghav, DESIGNIUM is an integrated architecture, interior design, construction, and BIM studio based in Delhi NCR, driven by a commitment to evoke spaces that enrich the rituals of daily life.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. PHILOSOPHY & ETHOS (Polished from PDF page 2)               */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="editorial-kicker text-terracotta-readable">
                Practice Ethos
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
                Collaborative Design Process &amp; Client Trust
              </h2>

              <p className="text-sm sm:text-base text-[#2B2B2B]/85 font-light leading-relaxed">
                We believe in inspirational design through a rigorous collaborative process and the importance of establishing a proficient multidisciplinary team. By pairing design excellence with punctual milestone delivery, we have cultivated an enduring clientele who provide us the opportunity to work across diverse sectors and geographies.
              </p>

              <div className="p-5 rounded-2xl bg-white border border-[#2E1A0E]/10 shadow-2xs space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-readable">
                  Verifiable Fact
                </span>
                <p className="text-sm font-serif text-[#2E1A0E] italic font-normal">
                  &ldquo;Customer satisfaction with quality delivered is recognized and certified by the veracity that at DESIGNIUM we get repeat orders from our clients.&rdquo;
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4">
                <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                  Integrated Project Management Approach
                </h3>
                <p className="text-sm text-[#2B2B2B]/80 font-light leading-relaxed">
                  We adopt an integrated methodology across all project phases to ensure seamless coordination at project sites. By avoiding fragmented contractor hand-offs, our teams resolve clashes before they reach site execution, guaranteeing adherence to agreed timeframes without cost overruns.
                </p>
              </div>

              {/* Green Building Commitment (From PDF page 2) */}
              <div className="bg-[#2E1A0E] text-white p-8 rounded-3xl relative overflow-hidden shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 text-[#DFC9BC] text-xs font-semibold uppercase tracking-widest">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  <span>Green Building &amp; Sustainability</span>
                </div>
                <h3 className="font-serif text-2xl font-normal text-white">
                  Conscious Material Selection &amp; Carbon Footprint
                </h3>
                <p className="text-sm text-[#E5DFDA]/90 font-light leading-relaxed">
                  We believe in continuous updates on construction materials, keeping pace with world-class green building concepts to systematically reduce embodied carbon and enhance operational energy efficiency across every residential and commercial structure we design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. CORE LEADERSHIP TEAM (Photos from PDF Page 4)               */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Our Core Team
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Led by seasoned architects, BIM coordinators, interior directors, and project administrators dedicated to technical mastery and client success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={member.id || idx}
                className="bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Team Member Image from PDF */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DFDA]">
                    <Image
                      src={member.image.thumb || member.image.src}
                      alt={member.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized={isDynamicImageSrc(member.image.thumb || member.image.src)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#DFC9BC] block mb-0.5">
                        Leadership
                      </span>
                      <h3 className="font-serif text-2xl font-normal text-white leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#E5DFDA] font-medium mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-[#2B2B2B]/85 font-light leading-relaxed">
                      {member.bio}
                    </p>

                    {member.credentials.length > 0 && (
                      <div className="pt-3 border-t border-[#2E1A0E]/8 space-y-1.5">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-terracotta-readable block">
                          Qualifications &amp; Practice Scope:
                        </span>
                        <ul className="space-y-1 text-xs text-[#2B2B2B] font-medium">
                          {member.credentials.map((cred, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-1.5">
                              <span className="text-[#8F3D2A] mt-0.5">•</span>
                              <span>{cred}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#2E1A0E]/8 flex items-center justify-between text-[11px] text-bronze-readable font-medium">
                    <span>DESIGNIUM Core Practice</span>
                    <span className="text-terracotta-readable font-semibold">Delhi NCR Studio</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. EXTENDED TEAM & ALLIED CONSULTANTS (From PDF Page 5)        */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-terracotta-readable">
              Architectural Practice Support
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-2">
              Architects Team &amp; Administration
            </h2>
            <p className="text-sm sm:text-base text-bronze-readable mt-3 font-light leading-relaxed">
              Our multidisciplinary team of senior architects, junior architects, and project administration personnel ensuring drawings are prepared, verified, and issued with precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Architects Team */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E5DFDA] text-[#8F3D2A] flex items-center justify-center font-bold">
                  A
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                    Architects Team
                  </h3>
                  <p className="text-xs text-bronze-readable font-medium uppercase tracking-wider">
                    Design &amp; Drafting Coordinators
                  </p>
                </div>
              </div>

              <ul className="space-y-3 divide-y divide-[#2E1A0E]/8 pt-2">
                {EXTENDED_TEAM.architects.map((name, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-sm text-[#2B2B2B]">
                    <span className="font-medium">{name}</span>
                    <span className="text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider">Design Studio</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accounts & Administration */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DFC9BC] text-[#2E1A0E] flex items-center justify-center font-bold">
                  M
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                    Accounts &amp; Administration
                  </h3>
                  <p className="text-xs text-bronze-readable font-medium uppercase tracking-wider">
                    Governance &amp; Project Operations
                  </p>
                </div>
              </div>

              <ul className="space-y-3 divide-y divide-[#2E1A0E]/8 pt-2">
                {EXTENDED_TEAM.admin.map((name, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-sm text-[#2B2B2B]">
                    <span className="font-medium">{name}</span>
                    <span className="text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider">Administration</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialist Structural & Survey Consultants */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E5DFDA] text-[#8F3D2A] flex items-center justify-center font-bold">
                  C
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                    Specialist Consultants
                  </h3>
                  <p className="text-xs text-bronze-readable font-medium uppercase tracking-wider">
                    Structure, Surveying &amp; Leveling
                  </p>
                </div>
              </div>

              <ul className="space-y-3 divide-y divide-[#2E1A0E]/8 pt-2">
                {EXTENDED_TEAM.consultants.map((consultant, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm text-[#2B2B2B]">
                    <span className="font-medium">{consultant.name}</span>
                    <span className="text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider">
                      {consultant.domain}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Associated Architecture Firms */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DFC9BC] text-[#2E1A0E] flex items-center justify-center font-bold">
                  F
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                    Associated Architecture Firms
                  </h3>
                  <p className="text-xs text-bronze-readable font-medium uppercase tracking-wider">
                    Allied Practice Partners
                  </p>
                </div>
              </div>

              <ul className="space-y-3 divide-y divide-[#2E1A0E]/8 pt-2">
                {EXTENDED_TEAM.alliedFirms.map((firm, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-sm text-[#2B2B2B]">
                    <span className="font-medium">{firm}</span>
                    <span className="text-xs text-[#8F3D2A] font-semibold uppercase tracking-wider">
                      Associated Studio
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <ProjectCtaBand
        title="Collaborate directly with our leadership team."
        subtitle="Bring your architectural visions to life with proven directors, senior architects, and turnkey project managers."
      />
    </>
  );
}
