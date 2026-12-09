'use client';

import React, { useState, useEffect } from 'react';

export default function LoadingIntro() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Only show once per session or if not shown yet
    const hasShown = sessionStorage.getItem('designium_intro_shown');
    if (hasShown) {
      return;
    }

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      sessionStorage.setItem('designium_intro_shown', 'true');
      return;
    }

    setVisible(true);

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1100);

    const endTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('designium_intro_shown', 'true');
    }, 1500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#180E08] text-[#F7F4F1] transition-opacity duration-500 pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Animated D Mark Drawing In */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 relative flex items-center justify-center">
          <svg
            viewBox="0 0 910 1035"
            className="w-full h-full text-[#DFC9BC] fill-none stroke-current animate-d-arc-draw"
            style={{
              strokeWidth: '28px',
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          >
            {/* Real Double-Arc D Curves */}
            {/* Outer Arc */}
            <path
              d="M 120 110 C 520 110 820 280 820 520 C 820 760 520 930 120 930 L 120 110 Z"
              className="stroke-dash-outer"
            />
            {/* Inner Concentric Arc */}
            <path
              d="M 310 240 C 580 240 700 370 700 520 C 700 670 580 800 310 800"
              className="stroke-dash-inner"
            />
          </svg>
        </div>

        {/* Wordmark Reveal */}
        <div className="text-center overflow-hidden">
          <span className="font-serif text-2xl sm:text-3xl font-light tracking-[0.25em] uppercase text-[#F7F4F1] animate-fade-in-up">
            DESIGNIUM
          </span>
          <p className="text-[9px] uppercase tracking-[0.3em] text-[#DFC9BC]/80 mt-1">
            Architecture • Interiors • Construction • BIM
          </p>
        </div>
      </div>
    </div>
  );
}
