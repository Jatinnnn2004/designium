'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HeroOptionBlueprint,
  HeroOptionKineticGallery,
  HeroOptionPavilion3D,
  HeroOptionReel,
} from '@/components/hero-options/HeroOptions';
import { ArrowLeft, Check } from 'lucide-react';

const OPTIONS = [
  {
    id: 'reel',
    number: 'Option 1',
    name: 'Cinematic Architectural Reel',
    tagline: 'Real projects slow-zoom crossfade',
  },
  {
    id: 'blueprint',
    number: 'Option 2',
    name: 'Blueprint-to-Reality Sweep',
    tagline: 'CAD line drawing wipes into dusk render',
  },
  {
    id: 'kinetic',
    number: 'Option 3',
    name: '3-Column Kinetic Gallery',
    tagline: 'Alternating luxury vertical motion',
  },
  {
    id: 'pavilion3d',
    number: 'Option 4',
    name: 'Warm Lit 3D Pavilion',
    tagline: 'Upgraded architectural 3D model',
  },
] as const;

type OptionId = (typeof OPTIONS)[number]['id'];

export default function HeroPreviewPage() {
  const [selected, setSelected] = useState<OptionId>('reel');

  return (
    <div className="min-h-screen bg-[#150F0B]">
      {/* Live Switcher Floating Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl bg-[#1A120D]/92 backdrop-blur-xl border border-[#DFC9BC]/25 rounded-2xl sm:rounded-full p-2 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider text-[#DFC9BC] hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 flex-1 justify-center">
            {OPTIONS.map((opt) => {
              const active = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelected(opt.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#B8654F] text-white shadow-md'
                      : 'bg-white/5 text-[#E5DFDA] hover:bg-white/15'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span className="font-semibold">{opt.number}:</span>
                  <span className="hidden md:inline">{opt.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Render Selected Live Hero Option */}
      {selected === 'reel' && <HeroOptionReel />}
      {selected === 'blueprint' && <HeroOptionBlueprint />}
      {selected === 'kinetic' && <HeroOptionKineticGallery />}
      {selected === 'pavilion3d' && <HeroOptionPavilion3D />}
    </div>
  );
}

