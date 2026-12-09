import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Phone, Sparkles } from 'lucide-react';
import { BRAND_DATA } from '@/data/projects';

interface ProjectCtaBandProps {
  title?: string;
  subtitle?: string;
}

export default function ProjectCtaBand({
  title = "Ready to bring architectural distinction to your next space?",
  subtitle = "Whether it is an ambitious residential elevation, corporate headquarters, turnkey construction, or BIM solutions, our Delhi NCR studio is ready to collaborate."
}: ProjectCtaBandProps) {
  return (
    <section className="relative overflow-hidden py-20 bg-[#2E1A0E] text-white">
      {/* Subtle architectural grid pattern background */}
      <div 
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#DFC9BC_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" 
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8654F]/20 text-[#DFC9BC] border border-[#B8654F]/30 text-xs font-semibold tracking-widest uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#B8654F]" />
          <span>New Commissions Welcome</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white max-w-4xl mx-auto leading-tight mb-6">
          {title}
        </h2>

        <p className="text-base sm:text-lg text-[#E5DFDA]/80 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase text-[#2E1A0E] bg-[#DFC9BC] hover:bg-white hover:shadow-2xl transition-all duration-300"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href={`tel:${BRAND_DATA.phones[0].raw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase text-[#FAF8F5] border border-[#DFC9BC]/40 hover:border-white hover:bg-white/5 transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-[#B8654F]" />
            <span>Speak with Principal Architect</span>
          </a>
        </div>
      </div>
    </section>
  );
}
