import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BRAND_DATA } from '@/data/projects';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2E1A0E] text-[#E5DFDA] pt-16 pb-12 border-t border-[#2E1A0E]">
      {/* Client Marquee Strip (Text wordmarks per guideline 5) */}
      <div className="border-b border-[#E5DFDA]/15 pb-12 mb-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-4 flex items-center justify-between">
          <span className="editorial-kicker text-[#DFC9BC]">
            Trusted Client & Project Collaborations
          </span>
          <span className="text-[11px] text-[#DFC9BC]/70 tracking-widest uppercase">
            [Wordmarks shown â€¢ Logos pending confirmation]
          </span>
        </div>

        <div className="flex overflow-hidden select-none py-3 border-y border-[#E5DFDA]/10 bg-black/20">
          <div className="animate-marquee flex items-center gap-16 md:gap-24 whitespace-nowrap">
            {[...BRAND_DATA.marqueeClients, ...BRAND_DATA.marqueeClients, ...BRAND_DATA.marqueeClients, ...BRAND_DATA.marqueeClients].map((client, idx) => (
              <div key={idx} className="flex items-center gap-6">
                <span className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-[#FAF8F5]/85 hover:text-[#DFC9BC] transition-colors">
                  {client}
                </span>
                <span className="text-[#B8654F] text-lg">â€¢</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/brand/logo-light.png"
                alt="Designium"
                width={2410}
                height={1195}
                sizes="300px"
                className="object-contain w-auto h-[54px]"
                style={{ height: '54px', width: 'auto' }}
              />
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#DFC9BC] font-medium">
              Architecture • Interiors • Construction • BIM
            </p>
            <p className="text-sm leading-relaxed text-[#E5DFDA]/80 max-w-sm pt-2">
              Formulated on the ethics of professionalism and architectural versatility. Delivering high-profile institutional, commercial, and luxury residential assignments across Delhi NCR and beyond.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs text-[#DFC9BC] bg-[#E5DFDA]/10 px-3 py-1.5 rounded-full border border-[#DFC9BC]/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Delhi NCR Studio • Accepting New Commissions</span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFC9BC] mb-5">
              Disciplines
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/design" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  Interior Architecture
                </Link>
              </li>
              <li>
                <Link href="/design?filter=exterior" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  Architecture &amp; Consultancy
                </Link>
              </li>
              <li>
                <Link href="/construction" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  Construction &amp; Execution
                </Link>
              </li>
              <li>
                <Link href="/bim-solutions" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  BIM Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  Studio &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#E5DFDA]/80 hover:text-white transition-colors">
                  Architectural Journal &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-[#DFC9BC]/70 hover:text-white transition-colors text-xs uppercase tracking-wider">
                  Studio CMS Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFC9BC] mb-5">
              Connect
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND_DATA.email}`}
                  className="flex items-center gap-2.5 text-[#E5DFDA]/80 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B8654F] shrink-0" />
                  <span>{BRAND_DATA.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_DATA.phones[0].raw}`}
                  className="flex items-center gap-2.5 text-[#E5DFDA]/80 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B8654F] shrink-0" />
                  <span>{BRAND_DATA.phones[0].display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_DATA.phones[1].raw}`}
                  className="flex items-center gap-2.5 text-[#E5DFDA]/80 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B8654F] shrink-0" />
                  <span>{BRAND_DATA.phones[1].display}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#E5DFDA]/80 text-xs pt-1 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#B8654F] shrink-0 mt-0.5" />
                <div>
                  <a
                    href={BRAND_DATA.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors block"
                  >
                    {BRAND_DATA.address.line1}, {BRAND_DATA.address.line2}, {BRAND_DATA.address.city}
                  </a>
                  <span className="text-[#DFC9BC]/70 block mt-1">
                    Near Ahlcon Public School • Opp. Fine Home Apt • Metro: Mayur Vihar Ph-1
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Action */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFC9BC] mb-5">
              Enquiries
            </h4>
            <p className="text-xs text-[#E5DFDA]/70 leading-relaxed mb-4">
              Planning a commercial tower, luxury residence, or turnkey interior transformation?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#2E1A0E] bg-[#DFC9BC] hover:bg-white transition-colors"
            >
              <span>Initiate Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <div className="mt-6 pt-4 border-t border-[#E5DFDA]/10">
              <span className="text-[11px] text-[#DFC9BC]/70 block mb-2">Instagram</span>
              <a
                href={BRAND_DATA.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#E5DFDA]/90 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#B8654F] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{BRAND_DATA.socials.instagramHandle}</span>
                <ArrowUpRight className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#E5DFDA]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E5DFDA]/60 gap-4">
          <p>© {new Date().getFullYear()} DESIGNIUM. All rights reserved. Registered Indian Architecture Practice.</p>
          <p className="tracking-wide">
            Designed for Editorial Excellence • Delhi NCR
          </p>
        </div>
      </div>
    </footer>
  );
}

