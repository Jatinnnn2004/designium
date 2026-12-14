'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';

function HeroTextColumn() {
  return (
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
  );
}

/* ============================================================================
 * OPTION 1: CINEMATIC ARCHITECTURAL REEL (Ken Burns + Real Project Crossfade)
 * ========================================================================== */
export function HeroOptionReel() {
  const { resolveImage } = useCms();
  const slides = useMemo(
    () => [
      {
        src: resolveImage('hero_dusk_residence', 'Luxury Residential Facade').src,
        title: 'Luxury Residential Facade',
        location: 'Delhi NCR • Exterior Architecture',
      },
      {
        src: resolveImage('mmtc_finished_photo', 'MMTC-PAMP Boutique').src,
        title: 'MMTC-PAMP Gold Boutique',
        location: 'Thane, Mumbai • Turnkey Retail',
      },
      {
        src: resolveImage('jakson_built_1', 'Jakson Green HQ').src,
        title: 'Jakson Green Headquarters',
        location: 'Noida • Corporate Interiors',
      },
      {
        src: resolveImage('gurugram_living_render', 'Experion Windchants').src,
        title: 'Experion Windchants Residence',
        location: 'Gurugram • Luxury Living',
      },
      {
        src: resolveImage('dibber_exterior_render', 'Dibber International Preschool').src,
        title: 'Dibber International Preschool',
        location: 'Gurugram • Architecture & Interiors',
      },
    ],
    [resolveImage]
  );

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden flex items-center bg-[#18110C]"
      aria-label="Hero Option 1"
    >
      {/* Animated Ken Burns Slide Stack */}
      {slides.map((slide, idx) => {
        const isActive = idx === active;
        return (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.title}
              fill
              sizes="100vw"
              priority={idx === 0}
              unoptimized={isDynamicImageSrc(slide.src)}
              className="object-cover object-[68%_35%] transition-transform duration-[6000ms] ease-out"
              style={{
                transform: isActive ? 'scale(1.07) translate3d(-1%, -0.5%, 0)' : 'scale(1)',
              }}
            />
          </div>
        );
      })}

      {/* Editorial Left Gradient Scrim + Top Header Scrim */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(20,12,8,0.92) 0%, rgba(20,12,8,0.72) 42%, rgba(20,12,8,0.18) 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/70 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#18110C] via-[#18110C]/40 to-transparent z-10 pointer-events-none" />

      {/* Subtle architectural drafting hairlines */}
      <div className="hidden lg:block absolute right-12 top-28 bottom-24 w-[44%] border border-[#DFC9BC]/15 rounded-3xl z-10 pointer-events-none" />

      <HeroTextColumn />

      {/* Bottom Right Live Project Caption + Slide Indicator */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-20 flex flex-col items-end gap-3">
        <div className="px-4 py-2.5 rounded-2xl bg-[#1A1410]/75 backdrop-blur-md border border-[#DFC9BC]/20 text-right">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFC9BC] font-semibold">
            0{active + 1} / 0{slides.length} • {slides[active].location}
          </p>
          <p className="font-serif text-lg sm:text-xl text-white mt-0.5">
            {slides[active].title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show ${s.title}`}
              className="group py-1"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${
                  idx === active ? 'w-10 bg-[#B8654F]' : 'w-4 bg-white/30 group-hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * OPTION 2: BLUEPRINT-TO-REALITY SWEEP REVEAL
 * ========================================================================== */
export function HeroOptionBlueprint() {
  const { resolveImage } = useCms();
  const heroImg = resolveImage('hero_dusk_residence', 'DESIGNIUM Dusk Residence');
  const [revealPercent, setRevealPercent] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    let frame: number;
    let start: number | null = null;
    const duration = 3600;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / duration);
      // Wait 1.1s on blueprint, then sweep across smoothly
      const sweep = t < 0.25 ? 0 : Math.min(100, ((t - 0.25) / 0.75) * 100);
      setRevealPercent(sweep);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [cycle]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  }, []);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden flex items-center bg-[#150F0B]"
      aria-label="Hero Option 2"
    >
      {/* Layer 1: Architectural CAD Blueprint Grid + Vector Elevation */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(223,201,188,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(223,201,188,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      >
        {/* Architectural CAD elevation SVG on right half */}
        <svg
          viewBox="0 0 800 700"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[90%] lg:w-[60%] h-[82%] opacity-85"
          style={{ transform: `translate(${mouse.x * -0.4}px, calc(-50% + ${mouse.y * -0.4}px))` }}
          fill="none"
        >
          {/* Drafting outer frame & axis lines */}
          <line x1="60" y1="600" x2="760" y2="600" stroke="#DFC9BC" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
          <line x1="120" y1="70" x2="120" y2="630" stroke="#B8654F" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />
          <line x1="680" y1="70" x2="680" y2="630" stroke="#B8654F" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />

          {/* Animated Multi-Storey Residence Elevation Linework */}
          <rect x="160" y="450" width="480" height="150" stroke="#F7F4F1" strokeWidth="1.5" className="bp-draw" />
          <rect x="140" y="300" width="520" height="150" stroke="#DFC9BC" strokeWidth="1.6" className="bp-draw" />
          <rect x="180" y="160" width="440" height="140" stroke="#F7F4F1" strokeWidth="1.5" className="bp-draw" />
          <line x1="115" y1="160" x2="685" y2="160" stroke="#B8654F" strokeWidth="2.5" className="bp-draw" />

          {/* Vertical Louvers & Window Bays */}
          {[220, 250, 280, 310, 490, 520, 550, 580].map((x) => (
            <line key={x} x1={x} y1="170" x2={x} y2="590" stroke="#DFC9BC" strokeWidth="1" opacity="0.7" />
          ))}
          <rect x="340" y="325" width="120" height="105" stroke="#B8654F" strokeWidth="1.4" />
          <rect x="340" y="185" width="120" height="95" stroke="#B8654F" strokeWidth="1.4" />

          {/* Dimension labels */}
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
          src={heroImg.src}
          alt={heroImg.alt}
          fill
          sizes="100vw"
          priority
          unoptimized={isDynamicImageSrc(heroImg.src)}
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

      {/* Left gradient ensure crisp legibility at all times */}
      <div
        className="absolute inset-y-0 left-0 w-[55%] z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(21,15,11,0.92) 0%, rgba(21,15,11,0.6) 65%, transparent 100%)',
        }}
      />

      <HeroTextColumn />

      {/* Replay Sweep Control */}
      <button
        type="button"
        onClick={() => setCycle((c) => c + 1)}
        className="absolute bottom-6 left-6 sm:left-auto sm:bottom-8 sm:right-24 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#DFC9BC]/25 text-[11px] sm:text-xs uppercase tracking-wider text-[#DFC9BC] hover:bg-[#B8654F] hover:text-white transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Replay Blueprint Reveal</span>
      </button>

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

/* ============================================================================
 * OPTION 3: SPLIT KINETIC ARCHITECTURAL GALLERY (3-Column Floating Motion)
 * ========================================================================== */
export function HeroOptionKineticGallery() {
  const { resolveImage } = useCms();

  const col1 = [
    { src: resolveImage('hero_dusk_residence', 'Dusk Facade').src, label: 'Residential Facades' },
    { src: resolveImage('elevation_day', 'Day Facade').src, label: 'Limestone Louvers' },
    { src: resolveImage('elevation_modern_3', 'Modern Villa').src, label: 'Builder Floors' },
  ];
  const col2 = [
    { src: resolveImage('mmtc_finished_photo', 'MMTC-PAMP').src, label: 'MMTC-PAMP Boutique' },
    { src: resolveImage('gurugram_living_render', 'Gurugram Living').src, label: 'Experion Windchants' },
    { src: resolveImage('jakson_cafe_new_2', 'Jakson Cafeteria').src, label: 'Jakson Green' },
  ];
  const col3 = [
    { src: resolveImage('dibber_exterior_render', 'Dibber Preschool').src, label: 'Dibber Preschool' },
    { src: resolveImage('city_tower_facade', 'City Tower').src, label: 'City Tower Hub' },
    { src: resolveImage('jakson_built_1', 'Jakson Corporate').src, label: 'Executive Suites' },
  ];

  return (
    <section
      className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden flex items-center bg-[#18100B]"
      aria-label="Hero Option 3"
    >
      {/* Right 56% Kinetic 3-Column Gallery */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[58%] opacity-35 lg:opacity-95 overflow-hidden z-0 pr-4 sm:pr-8">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 h-full">
          {/* Column 1 - Up */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-up">
              {[...col1, ...col1].map((item, i) => (
                <div key={i} className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 - Down */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-down">
              {[...col2, ...col2].map((item, i) => (
                <div key={i} className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Up slow */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-4 kinetic-up-slow">
              {[...col3, ...col3].map((item, i) => (
                <div key={i} className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#DFC9BC]/15 shrink-0">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="22vw"
                    className="object-cover"
                    unoptimized={isDynamicImageSrc(item.src)}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-wider text-[#DFC9BC] font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Left & Vertical Vignettes */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #18100B 0%, #18100B 38%, rgba(24,16,11,0.7) 52%, transparent 72%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#18100B] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#18100B] to-transparent z-10 pointer-events-none" />

      <HeroTextColumn />

      <style jsx>{`
        .kinetic-up {
          animation: kUp 28s linear infinite;
        }
        .kinetic-down {
          animation: kDown 32s linear infinite;
        }
        .kinetic-up-slow {
          animation: kUp 36s linear infinite;
        }
        section:hover .kinetic-up,
        section:hover .kinetic-down,
        section:hover .kinetic-up-slow {
          animation-play-state: paused;
        }
        @keyframes kUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes kDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

/* ============================================================================
 * OPTION 4: UPGRADED LIT 3D ARCHITECTURAL PAVILION (Warm Limestone & Dusk Glow)
 * ========================================================================== */
function PavilionMesh({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.55 + Math.sin(t * 0.25) * 0.22 + mouseX * 0.25,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.16 + mouseY * 0.08,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0.4, -0.4, 0]}>
      {/* Warm Dark Plinth */}
      <mesh position={[0, -0.95, 0]} receiveShadow>
        <boxGeometry args={[5.8, 0.22, 4.4]} />
        <meshStandardMaterial color="#2D221B" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Reflective Water Court Strip */}
      <mesh position={[0, -0.82, 1.45]}>
        <boxGeometry args={[5.2, 0.04, 1.1]} />
        <meshPhysicalMaterial color="#1F323C" roughness={0.05} metalness={0.7} clearcoat={1} />
      </mesh>

      {/* Ground Floor Limestone Slab + Warm Lit Interior Core */}
      <mesh position={[0, -0.1, -0.2]}>
        <boxGeometry args={[4.4, 1.45, 2.5]} />
        <meshStandardMaterial color="#FFE2B3" emissive="#FFAE52" emissiveIntensity={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.65, 0.1]}>
        <boxGeometry args={[5.4, 0.16, 3.2]} />
        <meshStandardMaterial color="#E6DDD3" roughness={0.65} />
      </mesh>

      {/* Second Floor Cantilever Volume */}
      <mesh position={[-0.35, 1.38, -0.1]}>
        <boxGeometry args={[3.9, 1.25, 2.3]} />
        <meshStandardMaterial color="#FFD699" emissive="#F59E42" emissiveIntensity={0.5} roughness={0.4} />
      </mesh>
      {/* Cantilevered Roof Canopy with Warm Timber Soffit */}
      <mesh position={[-0.15, 2.08, 0.15]}>
        <boxGeometry args={[5.2, 0.14, 3.1]} />
        <meshStandardMaterial color="#ECE4DC" roughness={0.55} />
      </mesh>
      <mesh position={[-0.15, 1.99, 0.15]}>
        <boxGeometry args={[5.05, 0.05, 2.95]} />
        <meshStandardMaterial color="#9E6234" roughness={0.65} />
      </mesh>

      {/* Vertical Limestone / Timber Facade Louvers */}
      {[-2.1, -1.65, -1.2, 1.35, 1.75, 2.15].map((x) => (
        <mesh key={x} position={[x, 0.68, 1.38]}>
          <boxGeometry args={[0.1, 2.75, 0.24]} />
          <meshStandardMaterial color="#B8654F" roughness={0.5} metalness={0.15} />
        </mesh>
      ))}

      {/* Glass Curtain Wall Panels */}
      <mesh position={[0.1, 0.65, 1.2]}>
        <boxGeometry args={[4.1, 2.6, 0.04]} />
        <meshPhysicalMaterial
          color="#D8E6ED"
          transparent
          opacity={0.28}
          roughness={0.08}
          metalness={0.1}
          transmission={0.5}
        />
      </mesh>
    </group>
  );
}

export function HeroOptionPavilion3D() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    setMouse({
      x: (clientX / width) * 2 - 1,
      y: -((clientY / height) * 2 - 1),
    });
  }, []);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden flex items-center"
      style={{
        background: 'radial-gradient(circle at 72% 48%, #4A2919 0%, #1E130D 52%, #130C08 100%)',
      }}
      aria-label="Hero Option 4"
    >
      <div className="hidden lg:block absolute right-0 top-0 h-full w-[62%] z-0">
        <Canvas camera={{ position: [4.2, 2.2, 7.2], fov: 38 }} dpr={[1, 2]}>
          <ambientLight intensity={0.65} color="#FFEAD5" />
          <directionalLight position={[6, 8, 5]} intensity={2.2} color="#FFD7A8" />
          <pointLight position={[0, 0.5, 2.5]} intensity={2.5} color="#FF9E44" distance={9} />
          <Environment preset="sunset" />
          <PavilionMesh mouseX={mouse.x} mouseY={mouse.y} />
        </Canvas>
      </div>

      {/* Mobile fallback tint */}
      <div
        className="lg:hidden absolute inset-0 z-0 opacity-60"
        style={{
          background: 'radial-gradient(circle at 70% 45%, rgba(184,101,79,0.35), transparent 65%)',
        }}
      />

      <div
        className="absolute inset-y-0 left-0 w-[55%] z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, #130C08 0%, #130C08 45%, transparent 100%)',
        }}
      />

      <HeroTextColumn />

      <div className="absolute bottom-8 right-6 sm:right-12 z-20 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-[#DFC9BC]/20 text-[11px] uppercase tracking-widest text-[#DFC9BC] inline-flex items-center gap-2">
        <Play className="w-3 h-3 text-[#B8654F] fill-current" />
        <span>Interactive 3D Architectural Pavilion (Move cursor)</span>
      </div>
    </section>
  );
}

