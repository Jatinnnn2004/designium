'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function HeroSection() {
  const { resolveImage } = useCms();
  const heroVisual = resolveImage('hero_dusk_residence', 'DESIGNIUM Dusk Residential Elevation');

  const [revealPercent, setRevealPercent] = useState(0);
  const [reducedMotion] = useState<boolean>(() => detectReducedMotion());
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    let frame: number;
    let start: number | null = null;
    const duration = 3600;

    const tick = (ts: number) => {
      if (reducedMotion) {
        setRevealPercent(100);
        return;
      }
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / duration);
      const sweep = t < 0.25 ? 0 : Math.min(100, ((t - 0.25) / 0.75) * 100);
      setRevealPercent(sweep);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [cycle, reducedMotion]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  }, [reducedMotion]);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden flex items-center bg-[#150F0B]"
      aria-label="Hero"
    >
      {/* Top scrim for header legibility */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/70 to-transparent pointer-events-none z-20" />

      {/* Layer 1: Architectural CAD Blueprint Grid + Vector Elevation */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(223,201,188,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(223,201,188,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      >
        <svg
          viewBox="0 0 800 700"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[90%] lg:w-[60%] h-[82%] opacity-85"
          style={{
            transform: `translate(${mouse.x * -0.4}px, calc(-50% + ${mouse.y * -0.4}px))`,
          }}
          fill="none"
          aria-hidden="true"
        >
          <line x1="60" y1="600" x2="760" y2="600" stroke="#DFC9BC" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
          <line x1="120" y1="70" x2="120" y2="630" stroke="#B8654F" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />
          <line x1="680" y1="70" x2="680" y2="630" stroke="#B8654F" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />

          <rect x="160" y="450" width="480" height="150" stroke="#F7F4F1" strokeWidth="1.5" className="bp-draw" />
          <rect x="140" y="300" width="520" height="150" stroke="#DFC9BC" strokeWidth="1.6" className="bp-draw" />
          <rect x="180" y="160" width="440" height="140" stroke="#F7F4F1" strokeWidth="1.5" className="bp-draw" />
          <line x1="115" y1="160" x2="685" y2="160" stroke="#B8654F" strokeWidth="2.5" className="bp-draw" />

          {[220, 250, 280, 310, 490, 520, 550, 580].map((x) => (
            <line key={x} x1={x} y1="170" x2={x} y2="590" stroke="#DFC9BC" strokeWidth="1" opacity="0.7" />
          ))}
          <rect x="340" y="325" width="120" height="105" stroke="#B8654F" strokeWidth="1.4" />
          <rect x="340" y="185" width="120" height="95" stroke="#B8654F" strokeWidth="1.4" />

          <text x="360" y="138" fill="#DFC9BC" fontSize="11" letterSpacing="4" opacity="0.8">
            ELEVATION +12.45M
          </text>
          <text x="150" y="635" fill="#B8654F" fontSize="10" letterSpacing="3" opacity="0.9">
            BIM LEVEL 350 • DELHI NCR
          </text>
        </svg>
      </div>

      {/* Layer 2: Real Dusk Architectural Render wiped open */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - revealPercent}% 0 0)` }}
      >
        <Image
          src={heroVisual.src}
          alt={heroVisual.alt}
          fill
          sizes="100vw"
          priority
          unoptimized={isDynamicImageSrc(heroVisual.src)}
          className="object-cover object-[70%_32%] transition-transform duration-300 ease-out"
          style={{
            transform: `scale(1.06) translate3d(${mouse.x * 0.4}px, ${mouse.y * 0.4}px, 0)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(20,12,8,0.92) 0%, rgba(20,12,8,0.68) 44%, rgba(20,12,8,0.12) 100%)',
          }}
        />
      </div>

      {/* Glowing Terracotta Scan Line */}
      {revealPercent > 1 && revealPercent < 99 && (
        <div
          className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#DFC9BC] shadow-[0_0_24px_4px_rgba(184,101,79,0.85)] pointer-events-none"
          style={{ left: `${revealPercent}%` }}
        />
      )}

      {/* Left gradient ensures crisp legibility at all times */}
      <div
        className="absolute inset-y-0 left-0 w-[55%] z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(21,15,11,0.92) 0%, rgba(21,15,11,0.6) 65%, transparent 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#150F0B] to-transparent z-10 pointer-events-none" />

      {/* Hero text content – left side */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="max-w-xl space-y-6" style={{ paddingTop: '80px' }}>
          <h1
            className="font-serif font-normal tracking-tight text-[#F7F4F1] leading-[1.05]"
            style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)' }}
          >
            Architecture, interiors and turnkey delivery.
          </h1>

          <p className="text-base sm:text-lg text-[#F7F4F1]/80 font-light leading-relaxed max-w-lg">
            Delhi NCR studio for residential, commercial and corporate projects.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors font-semibold tracking-wider uppercase shadow-sm"
              style={{
                height: '52px',
                paddingLeft: '28px',
                paddingRight: '28px',
                fontSize: '13px',
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap',
              }}
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              href="/design"
              className="inline-flex items-center gap-2 rounded-full text-white border border-white/50 hover:border-white hover:bg-white/10 transition-colors font-semibold tracking-wider uppercase"
              style={{
                height: '52px',
                paddingLeft: '28px',
                paddingRight: '28px',
                fontSize: '13px',
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap',
              }}
            >
              <span>View our work</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Replay Blueprint Sweep Control */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={() => {
            setRevealPercent(0);
            setCycle((c) => c + 1);
          }}
          className="absolute bottom-6 left-6 sm:left-auto sm:bottom-8 sm:right-24 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#DFC9BC]/25 text-[11px] sm:text-xs uppercase tracking-wider text-[#DFC9BC] hover:bg-[#B8654F] hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Blueprint Reveal</span>
        </button>
      )}

      <style jsx>{`
        .bp-draw {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: drawBp 1.8s ease-out forwards;
        }
        @keyframes drawBp {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
}
