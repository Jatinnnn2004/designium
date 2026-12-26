'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BRAND_DATA } from '@/data/projects';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  MessageSquare, 
  ArrowUpRight 
} from 'lucide-react';

function resolveInitialService(serviceParam: string | null): string {
  if (!serviceParam) return 'Interior Design';
  const lower = serviceParam.toLowerCase();
  if (lower.includes('bim')) return 'BIM Solutions';
  if (lower.includes('work') || lower.includes('execution')) return 'Work Execution';
  if (lower.includes('project') || lower.includes('management')) return 'Project Management';
  if (lower.includes('construction')) return 'Construction';
  if (lower.includes('consultancy') || lower.includes('exterior') || lower.includes('architecture')) {
    return 'Architecture & Consultancy';
  }
  return 'Interior Design';
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');

  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    service: resolveInitialService(serviceParam),
    location: '',
    budget: '',
    message: '',
    website_trap: '' // Honeypot field
  }));

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successToast, setSuccessToast] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Basic client validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMessage('Please provide a message with at least 10 characters detailing your requirements.');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setSuccessToast(true);
        setWhatsappUrl(typeof data.whatsappUrl === 'string' ? data.whatsappUrl : null);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'Interior Design',
          location: '',
          budget: '',
          message: '',
          website_trap: ''
        });
        setTimeout(() => setSuccessToast(false), 12000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error occurred. Please call our studio directly.');
    }
  };

  return (
    <>
      {/* ============================================================== */}
      {/* 1. EDITORIAL HEADER                                            */}
      {/* ============================================================== */}
      <section className="pt-36 pb-20 lg:pb-24 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
              <MessageSquare className="w-3.5 h-3.5 text-[#B8654F]" />
              <span>Studio Inquiries</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
              Connect with DESIGNIUM
            </h1>

            <p className="text-base sm:text-lg text-[#2B2B2B]/85 font-light leading-relaxed">
              Initiate a dialogue regarding your next architectural commission, corporate interior transformation, construction execution, or BIM coordination.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. FORM & COORDINATES SECTION                                  */}
      {/* ============================================================== */}
      <section className="py-24 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#2E1A0E]/10 shadow-sm">
              <div className="mb-8">
                <span className="editorial-kicker text-terracotta-readable">
                  Project Brief
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E] mt-1">
                  Tell Us About Your Project
                </h2>
                <p className="text-xs sm:text-sm text-[#2B2B2B]/70 mt-1 font-light">
                  Our principal architectural team reviews all briefs directly.
                </p>
              </div>

              {/* Toast Confirmation */}
              {successToast && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold">Enquiry Transmitted Successfully</h4>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Thank you for contacting DESIGNIUM. Our studio leads will review your requirements and reach out within 24 hours.
                    </p>
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E1A0E] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#8F3D2A] transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send Brief on WhatsApp ({BRAND_DATA.phones[0].display})</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Error Message */}
              {errorMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <p className="text-xs font-medium">{errorMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot field (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_trap">Leave empty</label>
                  <input
                    type="text"
                    id="website_trap"
                    name="website_trap"
                    tabIndex={-1}
                    value={formData.website_trap}
                    onChange={(e) => setFormData({ ...formData, website_trap: e.target.value })}
                  />
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Vikram Malhotra"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="e.g. v.malhotra@company.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Service Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Service Required *
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    >
                      <option value="Interior Design">Interior Design</option>
                      <option value="Architecture & Consultancy">Architecture &amp; Consultancy</option>
                      <option value="Construction">Construction</option>
                      <option value="Work Execution">Work Execution</option>
                      <option value="Project Management">Project Management</option>
                      <option value="BIM Solutions">BIM Solutions</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Location & Budget Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="location" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Project Location *
                    </label>
                    <input
                      type="text"
                      id="location"
                      required
                      placeholder="e.g. Golf Course Ext., Gurugram / Noida Sec-105"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                      Estimated Budget Range (Optional)
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                    >
                      <option value="">Select range (optional)</option>
                      <option value="₹25 Lakhs – ₹50 Lakhs">₹25 Lakhs – ₹50 Lakhs</option>
                      <option value="₹50 Lakhs – ₹1 Crore">₹50 Lakhs – ₹1 Crore</option>
                      <option value="₹1 Crore – ₹3 Crores">₹1 Crore – ₹3 Crores</option>
                      <option value="₹3 Crores – ₹10 Crores">₹3 Crores – ₹10 Crores</option>
                      <option value="Above ₹10 Crores">Above ₹10 Crores</option>
                      <option value="To be determined">To be determined</option>
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider font-semibold text-[#2E1A0E] mb-2">
                    Project Scope &amp; Vision *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe your site area, target completion date, aesthetic aspirations, or project requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E1A0E]/15 focus:border-[#8F3D2A] focus:outline-hidden text-sm text-[#2B2B2B] bg-[#FAF8F5]/50 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#2E1A0E] hover:bg-[#8F3D2A] disabled:opacity-50 transition-all duration-300 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'loading' ? 'Transmitting Brief...' : 'Transmit Project Brief'}</span>
                </button>
              </form>
            </div>

            {/* Right Column: Studio Coordinates & Placeholder Map */}
            <div className="lg:col-span-5 space-y-8">
              {/* Studio Coordinates Box */}
              <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-6">
                <div>
                  <span className="editorial-kicker text-terracotta-readable">
                    Direct Coordinates
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] mt-1">
                    Delhi NCR Studio
                  </h3>
                </div>

                <div className="space-y-4 text-sm divide-y divide-[#2E1A0E]/8">
                  {/* Phone 1 (Verified from PDF page 70: "8383 8484 30") */}
                  <div className="pt-3 first:pt-0 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" />
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Principal Studio Line (Call / WhatsApp)
                      </span>
                      <a
                        href={`tel:${BRAND_DATA.phones[0].raw}`}
                        className="text-base font-semibold text-[#2E1A0E] hover:text-[#8F3D2A] transition-colors"
                      >
                        {BRAND_DATA.phones[0].display}
                      </a>
                    </div>
                  </div>

                  {/* Phone 2 (Verified from PDF page 70: "95555-50050") */}
                  <div className="pt-3 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" />
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Project Coordination Line
                      </span>
                      <a
                        href={`tel:${BRAND_DATA.phones[1].raw}`}
                        className="text-base font-semibold text-[#2E1A0E] hover:text-[#8F3D2A] transition-colors"
                      >
                        {BRAND_DATA.phones[1].display}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="pt-3 flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" />
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Official Enquiries Email
                      </span>
                      <a
                        href={`mailto:${BRAND_DATA.email}`}
                        className="text-base font-semibold text-[#2E1A0E] hover:text-[#8F3D2A] transition-colors"
                      >
                        {BRAND_DATA.email}
                      </a>
                    </div>
                  </div>

                  {/* Studio Address */}
                  <div className="pt-3 flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" />
                    <div className="space-y-1.5">
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Office Location
                      </span>
                      <p className="text-sm font-medium text-[#2E1A0E] leading-relaxed">
                        {BRAND_DATA.address.line1}<br />
                        {BRAND_DATA.address.line2}<br />
                        {BRAND_DATA.address.city}
                      </p>
                      <div className="pt-1 space-y-0.5 text-xs text-[#2B2B2B]/80 font-light">
                        <p><span className="font-medium text-[#2E1A0E]">Landmark:</span> {BRAND_DATA.address.landmark}</p>
                        <p><span className="font-medium text-[#2E1A0E]">Opposite:</span> {BRAND_DATA.address.opposite}</p>
                        <p><span className="font-medium text-[#2E1A0E]">Near to:</span> {BRAND_DATA.address.nearTo}</p>
                        <p><span className="font-medium text-[#8F3D2A]">Nearest Metro:</span> {BRAND_DATA.address.nearestMetro}</p>
                      </div>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="pt-3 flex items-start gap-3.5">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Instagram
                      </span>
                      <a
                        href={BRAND_DATA.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E1A0E] hover:text-[#8F3D2A] transition-colors"
                      >
                        <span>{BRAND_DATA.socials.instagramHandle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="pt-3 flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#8F3D2A] shrink-0 mt-1" />
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-bronze-readable font-semibold block">
                        Consultation Timings
                      </span>
                      <p className="text-xs text-[#2B2B2B]">
                        Monday – Saturday: 10:00 AM – 7:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Studio Map */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-widest font-semibold text-terracotta-readable">
                    Studio Location Map
                  </span>
                  <span className="text-[11px] font-mono text-bronze-readable">
                    {BRAND_DATA.address.coordinatesDms}
                  </span>
                </div>

                {/* Live Interactive Google Map */}
                <div className="relative aspect-[16/10] w-full rounded-2xl bg-[#E5DFDA] border border-[#2E1A0E]/15 overflow-hidden shadow-inner">
                  <iframe
                    title="DESIGNIUM Studio Location — Mayur Vihar Phase 1, East Delhi"
                    src={BRAND_DATA.address.embedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-bronze-readable">
                    Metro: <strong className="text-[#2E1A0E] font-medium">Mayur Vihar Ph-1</strong>
                  </span>
                  <a
                    href={BRAND_DATA.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-terracotta-readable hover:text-[#2E1A0E] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4F1] pt-36 px-8 text-center text-sm text-[#2E1A0E]/60">Loading contact portal...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
