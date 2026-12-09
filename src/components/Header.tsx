'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND_DATA } from '@/data/projects';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isOverDarkHero = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 80);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Design', href: '/design' },
    { label: 'Construction', href: '/construction' },
    { label: 'BIM Solutions', href: '/bim-solutions' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const closeMobile = useCallback(() => setMobileMenuOpen(false), []);

  const headerHeight = scrolled ? '64px' : '80px';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isOverDarkHero ? 'header-hero-scrim' : 'header-scrolled'}`}
        style={{ height: headerHeight }}
      >
        <div
          className="mx-auto flex items-center justify-between h-full"
          style={{ maxWidth: '1280px', paddingLeft: 'clamp(24px,3vw,40px)', paddingRight: 'clamp(24px,3vw,40px)' }}
        >
          {/* LEFT: Logo image (contains wordmark) */}
          <Link
            href="/"
            className={`relative flex items-center shrink-0 focus:outline-none transition-all duration-300 ${
              scrolled ? 'h-[38px] sm:h-[42px] lg:h-[46px]' : 'h-[44px] sm:h-[50px] lg:h-[56px]'
            }`}
            aria-label="Designium"
          >
            <Image
              src="/images/brand/logo-light.png"
              alt="Designium"
              priority
              width={2410}
              height={1195}
              sizes="320px"
              className={`object-contain w-auto transition-opacity duration-300 absolute top-0 left-0 ${
                scrolled ? 'h-[38px] sm:h-[42px] lg:h-[46px]' : 'h-[44px] sm:h-[50px] lg:h-[56px]'
              }`}
              style={{ width: 'auto', opacity: isOverDarkHero ? 1 : 0 }}
            />
            <Image
              src="/images/brand/logo-dark.png"
              alt="Designium"
              priority
              width={2410}
              height={1195}
              sizes="320px"
              className={`object-contain w-auto transition-opacity duration-300 ${
                scrolled ? 'h-[38px] sm:h-[42px] lg:h-[46px]' : 'h-[44px] sm:h-[50px] lg:h-[56px]'
              }`}
              style={{ width: 'auto', opacity: isOverDarkHero ? 0 : 1 }}
            />
          </Link>

          {/* CENTER: Desktop nav */}
          <nav className="hidden lg:flex items-center" style={{ gap: '24px' }} aria-label="Main navigation">
            {navLinks.map((item) => {
              const isActive = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 transition-opacity duration-200 focus:outline-none ${isOverDarkHero ? 'text-[#F7F4F1] hover:opacity-75' : 'text-[#2E1A0E] hover:opacity-70'}`}
                  style={{ whiteSpace: 'nowrap', fontSize: '14px', letterSpacing: '0.08em', fontWeight: 500 }}
                >
                  {item.label}
                  {isActive && <span className="absolute bottom-0 left-0 w-full" style={{ height: '2px', background: '#B8654F' }} />}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Phone + CTA + Hamburger */}
          <div className="flex items-center" style={{ gap: '12px' }}>
            {/* Phone text >= 1440px */}
            <a href={`tel:${BRAND_DATA.phones[0].raw}`} className={`nav-phone-text items-center gap-2 text-sm font-medium transition-colors ${isOverDarkHero ? 'text-[#F7F4F1]/90 hover:text-[#F7F4F1]' : 'text-[#2E1A0E] hover:text-[#8F3D2A]'}`} style={{ whiteSpace: 'nowrap' }} title="Call studio">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{BRAND_DATA.phones[0].display}</span>
            </a>
            {/* Phone icon 1024-1439px */}
            <a href={`tel:${BRAND_DATA.phones[0].raw}`} className={`nav-phone-icon items-center justify-center w-10 h-10 rounded-full border transition-colors ${isOverDarkHero ? 'border-[#F7F4F1]/40 text-[#F7F4F1] hover:bg-white/10' : 'border-[#2E1A0E]/20 text-[#2E1A0E] hover:bg-[#2E1A0E]/5'}`} title="Call studio" aria-label="Call Designium">
              <Phone className="w-4 h-4" />
            </a>
            {/* CTA button: >= 1024px */}
            <Link href="/contact" className="hidden lg:inline-flex items-center gap-2 rounded-full text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors font-semibold tracking-wider uppercase shadow-sm" style={{ whiteSpace: 'nowrap', height: '44px', paddingLeft: '20px', paddingRight: '20px', fontSize: '12px', letterSpacing: '0.1em' }}>
              <span>Start a project</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            {/* Hamburger < 1024px */}
            <button id="mobile-menu-toggle" type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`lg:hidden p-2 rounded-full border focus:outline-none transition-colors ${isOverDarkHero ? 'border-[#F7F4F1]/40 text-[#F7F4F1] hover:bg-white/10' : 'border-[#2E1A0E]/20 text-[#2E1A0E] hover:bg-[#2E1A0E]/5'}`} aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileMenuOpen}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} aria-hidden={!mobileMenuOpen}>
        <div className="absolute inset-0 bg-black/40" onClick={closeMobile} />
        <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#F7F4F1] flex flex-col transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} style={{ paddingTop: '80px' }}>
          <button type="button" onClick={closeMobile} className="absolute top-5 right-5 p-2 rounded-full border border-[#2E1A0E]/20 text-[#2E1A0E]" aria-label="Close navigation">
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1 overflow-y-auto px-8 pt-6 pb-4">
            <p className="editorial-kicker text-terracotta-readable mb-6">Navigation</p>
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} onClick={closeMobile} className={`font-serif text-4xl font-medium tracking-wide py-2 transition-colors border-l-2 pl-4 ${isActive ? 'text-[#2E1A0E] border-[#B8654F]' : 'text-[#2E1A0E]/70 border-transparent hover:text-[#2E1A0E] hover:border-[#B8654F]/40'}`}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="px-8 pb-10 pt-6 border-t border-[#2E1A0E]/10 space-y-4">
            <p className="editorial-kicker text-terracotta-readable">Delhi NCR Studio</p>
            <div className="space-y-1.5 text-sm text-[#2B2B2B]">
              <p>Direct: <a href={`tel:${BRAND_DATA.phones[0].raw}`} className="font-semibold text-[#8F3D2A]">{BRAND_DATA.phones[0].display}</a></p>
              <p>Alt: <a href={`tel:${BRAND_DATA.phones[1].raw}`} className="font-semibold text-[#8F3D2A]">{BRAND_DATA.phones[1].display}</a></p>
              <p>Email: <a href={`mailto:${BRAND_DATA.email}`} className="font-semibold text-[#8F3D2A]">{BRAND_DATA.email}</a></p>
            </div>
            <Link href="/contact" onClick={closeMobile} className="w-full flex items-center justify-center gap-2 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors" style={{ height: '48px', whiteSpace: 'nowrap' }}>
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
