'use client';

import React, { useState, useId } from 'react';
import { z } from 'zod';
import { 
  calculateEstimate, 
  PRICING_CONFIG, 
  formatINR 
} from '@/data/pricing';
import { 
  Calculator, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  RotateCcw, 
  Sparkles, 
  Send, 
  Building, 
  Home, 
  Briefcase, 
  ShoppingBag, 
  GraduationCap, 
  Sliders, 
  MapPin, 
  Clock, 
  Layers, 
  Check 
} from 'lucide-react';

// Zod Schema for Lead Submission
const leadSchema = z.object({
  name: z.string().trim().min(2, { message: 'Please enter your full name (at least 2 characters).' }),
  phone: z.string().trim().min(8, { message: 'Please provide a valid phone number (at least 8 digits).' }),
  email: z.string().trim().email({ message: 'Please provide a valid email address.' }),
  message: z.string().trim().optional(),
  website_trap: z.string().max(0, { message: 'Bot submission detected.' }).optional()
});

export default function PriceCalculator() {
  const formId = useId();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  // Calculator State
  const [inputs, setInputs] = useState({
    service: 'interior_design',
    propertyType: 'residential',
    areaSqFt: 2500,
    finishQuality: 'premium',
    scope: 'design_execution',
    location: 'delhi_ncr',
    timeline: 'standard'
  });

  // Lead Form State
  const [leadData, setLeadData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    website_trap: ''
  });
  const [leadErrors, setLeadErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  // Calculate real-time estimate result
  const result = calculateEstimate(inputs);

  const handleNext = () => {
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSubmitSuccess(false);
    setSubmitError('');
    setWhatsappUrl(null);
    setLeadErrors({});
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadErrors({});
    setSubmitError('');

    // Zod client validation
    const valResult = leadSchema.safeParse(leadData);
    if (!valResult.success) {
      const errMap: { [key: string]: string } = {};
      valResult.error.issues.forEach((err) => {
        if (err.path[0]) {
          errMap[String(err.path[0])] = err.message;
        }
      });
      setLeadErrors(errMap);
      return;
    }

    setSubmitting(true);

    try {
      const serviceDisplayMap: Record<string, string> = {
        interior_design: 'Interior Design',
        architecture_consultancy: 'Architecture & Consultancy',
        construction: 'Construction',
        work_execution: 'Work Execution',
        project_management: 'Project Management',
        bim_solutions: 'BIM Solutions'
      };

      const payload = {
        name: leadData.name.trim(),
        email: leadData.email.trim(),
        phone: leadData.phone.trim(),
        service: serviceDisplayMap[inputs.service] || 'Price Calculator Estimate',
        location: inputs.location === 'delhi_ncr' ? 'Delhi NCR' : 'Other city in India',
        budget: result.formattedRange,
        message: leadData.message.trim() || undefined,
        website_trap: leadData.website_trap,
        estimate: {
          service: serviceDisplayMap[inputs.service] || inputs.service,
          propertyType: inputs.propertyType,
          areaSqFt: inputs.areaSqFt,
          finishQuality: inputs.finishQuality,
          scope: inputs.scope,
          location: inputs.location,
          timeline: inputs.timeline,
          formattedRange: result.formattedRange
        }
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitSuccess(true);
        setWhatsappUrl(typeof data.whatsappUrl === 'string' ? data.whatsappUrl : null);
      } else {
        setSubmitError(data.error || 'Failed to register quotation request. Please try calling directly.');
      }
    } catch {
      setSubmitError('Network transmission issue. Please call our studio directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="estimate" className="py-14 sm:py-24 lg:py-32 bg-[#F7F4F1] border-b border-[#2E1A0E]/8 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#B8654F]" />
            <span>Interactive Estimator</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2E1A0E] leading-tight">
            Estimate Your Project Investment
          </h2>

          <p className="text-xs sm:text-base text-[#2B2B2B]/80 font-light leading-relaxed mt-2 sm:mt-3">
            Obtain an indicative budget benchmark tailored to your property typology, square footage, design requirements, and delivery timeline.
          </p>
        </div>

        {/* Calculator Main Container */}
        <div className="bg-white rounded-3xl p-4 sm:p-10 md:p-12 border border-[#2E1A0E]/10 shadow-xl transition-all">
          {/* Progress Bar (Only during steps 1 to 7) */}
          {currentStep <= totalSteps && (
            <div className="mb-5 sm:mb-8">
              <div className="flex items-center justify-between text-xs font-medium text-[#63483A] mb-2.5">
                <span className="uppercase tracking-wider">Step {currentStep} of {totalSteps}</span>
                <span className="text-terracotta-readable font-semibold">
                  {Math.round((currentStep / totalSteps) * 100)}% Completed
                </span>
              </div>
              <div 
                className="w-full h-1.5 bg-[#E5DFDA] rounded-full overflow-hidden" 
                role="progressbar" 
                aria-valuenow={currentStep} 
                aria-valuemin={1} 
                aria-valuemax={totalSteps}
              >
                <div 
                  className="h-full bg-[#B8654F] transition-all duration-300 ease-out rounded-full"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* STEP 1: SERVICE SELECTION                                      */}
          {/* ============================================================== */}
          {currentStep === 1 && (
            <fieldset className="space-y-4 sm:space-y-6 animate-in fade-in duration-300">
              <div>
                <legend className="font-serif text-xl sm:text-3xl font-normal text-[#2E1A0E] mb-1 sm:mb-2">
                  1. Select the primary architectural discipline:
                </legend>
                <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light">
                  Choose the scope of service your project requires.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {[
                  {
                    id: 'interior_design',
                    title: 'Interior Design',
                    desc: 'Corporate offices, luxury residences, hospitality & retail showrooms'
                  },
                  {
                    id: 'architecture_consultancy',
                    title: 'Architecture & Consultancy',
                    desc: 'Architectural planning, builder floor elevations, facade concepts & design consultancy'
                  },
                  {
                    id: 'construction',
                    title: 'Construction',
                    desc: 'Full-cycle civil construction, structural framing, foundation & masonry'
                  },
                  {
                    id: 'work_execution',
                    title: 'Work Execution',
                    desc: 'Turnkey on-site fit-out, civil works, MEP installations & quality control'
                  },
                  {
                    id: 'project_management',
                    title: 'Project Management',
                    desc: 'End-to-end PMC, contractor coordination, scheduling & cost supervision'
                  },
                  {
                    id: 'bim_solutions',
                    title: 'BIM Solutions',
                    desc: '3D BIM coordination, MEP clash detection, BOQ takeoff & working drawings'
                  }
                ].map(opt => {
                  const selected = inputs.service === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, service: opt.id })}
                      className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                        selected
                          ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs ring-1 ring-[#B8654F]/30'
                          : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-serif text-base sm:text-xl font-normal text-[#2E1A0E] leading-snug">
                          {opt.title}
                        </span>
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${
                          selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                        }`}>
                          {selected && <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#2B2B2B]/70 mt-1.5 sm:mt-2 font-light line-clamp-2 sm:line-clamp-none leading-snug">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 2: PROPERTY TYPE                                          */}
          {/* ============================================================== */}
          {currentStep === 2 && (
            <fieldset className="space-y-4 sm:space-y-6 animate-in fade-in duration-300">
              <div>
                <legend className="font-serif text-xl sm:text-3xl font-normal text-[#2E1A0E] mb-1 sm:mb-2">
                  2. What type of property is this assignment?
                </legend>
                <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light">
                  Property typologies govern structural requirements, services complexity, and municipal standards.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                {[
                  {
                    id: 'residential',
                    title: 'Residential',
                    sub: 'Apartment, private villa, builder floor, penthouse',
                    icon: Home
                  },
                  {
                    id: 'office_corporate',
                    title: 'Office / Corporate',
                    sub: 'Commercial headquarters, executive floors, co-working bays',
                    icon: Briefcase
                  },
                  {
                    id: 'retail_hospitality',
                    title: 'Retail / Hospitality',
                    sub: 'Boutique showrooms, restaurants, cafes, luxury retail stores',
                    icon: ShoppingBag
                  },
                  {
                    id: 'fitness_educational',
                    title: 'Fitness / Educational / Other',
                    sub: 'Preschools, training centers, gymnasiums, sports clubs',
                    icon: GraduationCap
                  }
                ].map(opt => {
                  const selected = inputs.propertyType === opt.id;
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, propertyType: opt.id })}
                      className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                        selected
                          ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs'
                          : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                      }`}
                    >
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? 'bg-[#B8654F] text-white' : 'bg-[#E5DFDA] text-[#8F3D2A]'
                      }`}>
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div className="flex-1 w-full">
                        <div className="flex items-start justify-between gap-1.5">
                          <span className="font-serif text-base sm:text-lg font-normal text-[#2E1A0E] leading-snug">
                            {opt.title}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#2B2B2B]/70 mt-1 font-light line-clamp-2 sm:line-clamp-none">
                          {opt.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 3: AREA IN SQ FT (SLIDER + NUMERIC INPUT)                 */}
          {/* ============================================================== */}
          {currentStep === 3 && (
            <fieldset className="space-y-6 animate-in fade-in duration-300">
              <legend className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E] mb-2">
                3. Approximate area in square feet:
              </legend>
              <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light mb-6">
                Enter your carpet or built-up area (from 100 sq ft up to 50,000 sq ft).
              </p>

              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#2E1A0E]/8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <label htmlFor={`${formId}-area`} className="text-xs uppercase tracking-wider font-semibold text-[#63483A]">
                    Built-up / Carpet Area:
                  </label>
                  <div className="inline-flex items-center gap-2">
                    <input
                      id={`${formId}-area`}
                      type="number"
                      min={PRICING_CONFIG.areaLimits.min}
                      max={PRICING_CONFIG.areaLimits.max}
                      step={50}
                      value={inputs.areaSqFt}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setInputs({ ...inputs, areaSqFt: val });
                      }}
                      className="w-32 px-3 py-2 text-right font-serif text-2xl font-semibold text-[#2E1A0E] bg-white rounded-xl border border-[#2E1A0E]/15 focus:border-[#B8654F] focus:outline-hidden"
                    />
                    <span className="text-xs font-semibold uppercase text-[#63483A]">Sq Ft</span>
                  </div>
                </div>

                {/* Range Slider */}
                <div className="space-y-2">
                  <input
                    type="range"
                    min={PRICING_CONFIG.areaLimits.min}
                    max={PRICING_CONFIG.areaLimits.max}
                    step={100}
                    value={inputs.areaSqFt}
                    onChange={(e) => setInputs({ ...inputs, areaSqFt: Number(e.target.value) })}
                    className="w-full accent-[#B8654F] cursor-pointer"
                    aria-label="Area range slider in square feet"
                  />
                  <div className="flex justify-between text-[11px] text-[#63483A] font-medium">
                    <span>100 sq ft</span>
                    <span>10,000 sq ft</span>
                    <span>25,000 sq ft</span>
                    <span>50,000 sq ft</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="pt-2 border-t border-[#2E1A0E]/8">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#63483A] block mb-2.5">
                    Common Footprints:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Compact / Studio (800 sq ft)', val: 800 },
                      { label: '3 BHK Floor (1,800 sq ft)', val: 1800 },
                      { label: 'Luxury Villa (3,500 sq ft)', val: 3500 },
                      { label: 'Corporate Bay (8,000 sq ft)', val: 8000 },
                      { label: 'Commercial Wing (20,000 sq ft)', val: 20000 }
                    ].map(preset => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() => setInputs({ ...inputs, areaSqFt: preset.val })}
                        className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                          inputs.areaSqFt === preset.val
                            ? 'bg-[#2E1A0E] text-white border-[#2E1A0E]'
                            : 'bg-white text-[#2B2B2B] border-[#2E1A0E]/15 hover:border-[#B8654F]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 4: FINISH / QUALITY                                       */}
          {/* ============================================================== */}
          {currentStep === 4 && (
            <fieldset className="space-y-4 sm:space-y-6 animate-in fade-in duration-300">
              <div>
                <legend className="font-serif text-xl sm:text-3xl font-normal text-[#2E1A0E] mb-1 sm:mb-2">
                  4. Select desired specification &amp; finish level:
                </legend>
                <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light">
                  Specification tier determines material grades, joinery complexity, lighting fixtures, and architectural hardware.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
                {[
                  {
                    id: 'standard',
                    title: 'Standard',
                    badge: 'Essential Quality',
                    desc: 'Durable commercial finishes, modular hardware, vitrified tiling, and clean architectural lighting.'
                  },
                  {
                    id: 'premium',
                    title: 'Premium',
                    badge: 'Recommended',
                    desc: 'Engineered hardwood, Italian marble accents, bespoke joinery, low-glare architectural lighting.'
                  },
                  {
                    id: 'luxury',
                    title: 'Luxury',
                    badge: 'Bespoke Atelier',
                    desc: 'Imported bookmatched stone, artisanal veneers, brass detailing, smart home integration & acoustic layering.'
                  }
                ].map(opt => {
                  const selected = inputs.finishQuality === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, finishQuality: opt.id })}
                      className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                        selected
                          ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs ring-1 ring-[#B8654F]'
                          : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5 sm:mb-3">
                          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            selected ? 'bg-[#8F3D2A] text-white' : 'bg-[#E5DFDA] text-[#63483A]'
                          }`}>
                            {opt.badge}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#2E1A0E] mb-1 sm:mb-2">
                          {opt.title}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-[#2B2B2B]/70 font-light leading-relaxed">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 5: SCOPE OF WORK                                          */}
          {/* ============================================================== */}
          {currentStep === 5 && (
            <fieldset className="space-y-6 animate-in fade-in duration-300">
              <legend className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E] mb-2">
                5. Scope of engagement:
              </legend>
              <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light mb-6">
                {inputs.service === 'bim_solutions'
                  ? 'Select the level of BIM depth, coordination, and documentation required.'
                  : 'Determine whether you require conceptual design only, or end-to-end turnkey site execution.'}
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {inputs.service === 'bim_solutions' ? (
                  // Adapted scope for BIM Solutions
                  [
                    {
                      id: 'design_only',
                      title: '3D BIM Modelling',
                      sub: 'Parametric LOD 300 model creation (Arch & Struct)'
                    },
                    {
                      id: 'design_execution',
                      title: 'Full Coordination',
                      sub: 'Multi-disciplinary MEP clash detection & resolution'
                    },
                    {
                      id: 'complete_turnkey',
                      title: 'Turnkey BIM & As-Built',
                      sub: 'Clash resolution, BOQ takeoff schedules & as-built model handover'
                    }
                  ].map(opt => {
                    const selected = inputs.scope === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setInputs({ ...inputs, scope: opt.id })}
                        className={`p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                          selected
                            ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs'
                            : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif text-lg font-normal text-[#2E1A0E]">
                            {opt.title}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#2B2B2B]/70 font-light leading-relaxed">
                          {opt.sub}
                        </p>
                      </button>
                    );
                  })
                ) : (
                  // General Scope for Design / Architecture & Consultancy / Construction / Work Execution / Project Management
                  [
                    {
                      id: 'design_only',
                      title: 'Design Only',
                      sub: 'Schematic concepts, 3D photorealistic visualization & full working drawing package'
                    },
                    {
                      id: 'design_execution',
                      title: 'Design + Execution',
                      sub: 'Design package combined with active on-site supervision and contractor coordination'
                    },
                    {
                      id: 'work_execution',
                      title: 'Work Execution',
                      sub: 'Dedicated on-site civil, MEP, joinery and interior fit-out execution'
                    },
                    {
                      id: 'project_management',
                      title: 'Project Management',
                      sub: 'End-to-end PMC: scheduling, billing verification, vendor control & quality audits'
                    },
                    {
                      id: 'complete_turnkey',
                      title: 'Complete Turnkey',
                      sub: 'Single-source responsibility: procurement, civil work, joinery, MEP & handover'
                    }
                  ].map(opt => {
                    const selected = inputs.scope === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setInputs({ ...inputs, scope: opt.id })}
                        className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                          selected
                            ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs'
                            : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5 mb-1 sm:mb-2">
                          <span className="font-serif text-base sm:text-lg font-normal text-[#2E1A0E] leading-snug">
                            {opt.title}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#2B2B2B]/70 font-light leading-snug line-clamp-2 sm:line-clamp-none">
                          {opt.sub}
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 6: LOCATION                                               */}
          {/* ============================================================== */}
          {currentStep === 6 && (
            <fieldset className="space-y-6 animate-in fade-in duration-300">
              <legend className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E] mb-2">
                6. Project geographic location:
              </legend>
              <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light mb-6">
                Our core studio is located in Delhi NCR, with logistical capability deployed across India.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'delhi_ncr',
                    title: 'Delhi NCR',
                    sub: 'Noida, Gurugram, Delhi, Faridabad, Ghaziabad & Greater Noida'
                  },
                  {
                    id: 'other_india',
                    title: 'Other City in India',
                    sub: 'Tier 1 & Tier 2 destinations (Includes outstation team mobilization & travel allowances)'
                  }
                ].map(opt => {
                  const selected = inputs.location === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, location: opt.id })}
                      className={`p-6 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                        selected
                          ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs'
                          : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? 'bg-[#B8654F] text-white' : 'bg-[#E5DFDA] text-[#8F3D2A]'
                      }`}>
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-xl font-normal text-[#2E1A0E]">
                            {opt.title}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#2B2B2B]/70 mt-1 font-light leading-relaxed">
                          {opt.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 7: TIMELINE                                               */}
          {/* ============================================================== */}
          {currentStep === 7 && (
            <fieldset className="space-y-6 animate-in fade-in duration-300">
              <legend className="font-serif text-2xl sm:text-3xl font-normal text-[#2E1A0E] mb-2">
                7. Expected execution timeline:
              </legend>
              <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light mb-6">
                Milestone urgency informs staffing density, contractor double-shifts, and procurement priority.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: 'urgent',
                    title: 'Urgent',
                    sub: 'Under 1 month',
                    note: 'Accelerated double-shift deployment'
                  },
                  {
                    id: 'standard',
                    title: '1 to 3 Months',
                    sub: 'Standard schedule',
                    note: 'Optimized milestone sequencing'
                  },
                  {
                    id: 'flexible',
                    title: 'Flexible',
                    sub: 'Over 3 months',
                    note: 'Advanced planning & cost efficiencies'
                  }
                ].map(opt => {
                  const selected = inputs.timeline === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, timeline: opt.id })}
                      className={`p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#B8654F] ${
                        selected
                          ? 'border-[#B8654F] bg-[#FAF8F5] shadow-xs'
                          : 'border-[#2E1A0E]/12 hover:border-[#B8654F]/50 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif text-xl font-normal text-[#2E1A0E]">
                            {opt.title}
                          </span>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            selected ? 'border-[#B8654F] bg-[#B8654F] text-white' : 'border-[#2E1A0E]/30'
                          }`}>
                            {selected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-terracotta-readable block mb-1">
                          {opt.sub}
                        </span>
                        <p className="text-xs text-[#2B2B2B]/70 font-light">
                          {opt.note}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* ============================================================== */}
          {/* STEP 8: RESULT SCREEN & UNGATED LEAD FORM                      */}
          {/* ============================================================== */}
          {currentStep === 8 && (
            <div className="space-y-10 animate-in fade-in duration-300">
              {/* Result Summary Banner */}
              <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF8F5] border border-[#2E1A0E]/10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2E1A0E]/10 pb-6">
                  <div>
                    <span className="editorial-kicker text-terracotta-readable">
                      Estimated Investment Range
                    </span>
                    <h3 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E1A0E] mt-1 tracking-tight">
                      {result.formattedRange}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#8F3D2A] hover:text-[#2E1A0E] transition-colors self-start sm:self-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Recalculate</span>
                  </button>
                </div>

                {/* Plain Breakdown */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#2B2B2B]">
                  <div className="p-3.5 rounded-xl bg-white border border-[#2E1A0E]/8 space-y-0.5">
                    <span className="text-[#63483A] block">Footprint:</span>
                    <span className="font-serif text-base font-medium text-[#2E1A0E]">
                      {result.breakdown.areaSqFt.toLocaleString('en-IN')} sq ft
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#2E1A0E]/8 space-y-0.5">
                    <span className="text-[#63483A] block">Base Rate:</span>
                    <span className="font-serif text-base font-medium text-[#2E1A0E]">
                      ₹{result.breakdown.baseRatePerSqFt}/sq ft
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#2E1A0E]/8 space-y-0.5">
                    <span className="text-[#63483A] block">Effective Unit Rate:</span>
                    <span className="font-serif text-base font-medium text-[#2E1A0E]">
                      ₹{result.breakdown.effectiveRatePerSqFt}/sq ft
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#2E1A0E]/8 space-y-0.5">
                    <span className="text-[#63483A] block">Specification:</span>
                    <span className="font-serif text-base font-medium text-[#2E1A0E] capitalize">
                      {inputs.finishQuality} Quality
                    </span>
                  </div>
                </div>

                {/* Mandatory Disclaimer Text */}
                <p className="text-xs text-[#63483A] italic font-light pt-2">
                  Indicative estimate only. Final quotation after site visit and requirements. Excludes GST unless stated.
                </p>
              </div>

              {/* Lead Capture Form */}
              <div className="bg-[#FAF8F5]/50 p-6 sm:p-8 rounded-3xl border border-[#2E1A0E]/10 space-y-6">
                <div>
                  <span className="editorial-kicker text-terracotta-readable">
                    Request Formal Quotation
                  </span>
                  <h4 className="font-serif text-2xl font-normal text-[#2E1A0E] mt-1">
                    Receive your detailed scope &amp; schedule
                  </h4>
                  <p className="text-xs sm:text-sm text-[#2B2B2B]/75 font-light mt-1">
                    Your estimated investment range ({result.formattedRange}) will automatically be attached to your enquiry.
                  </p>
                </div>

                {submitSuccess ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2 animate-in fade-in duration-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <h5 className="font-serif text-xl font-normal text-emerald-950">
                        Quotation Request Registered
                      </h5>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed font-light">
                      Thank you, {leadData.name}. Our principal architectural lead will review your {result.breakdown.areaSqFt} sq ft project parameters and contact you at {leadData.phone} within 24 hours.
                    </p>
                    {whatsappUrl && (
                      <div className="pt-3">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E1A0E] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#8F3D2A] transition-colors"
                        >
                          <span>Share Estimate on WhatsApp (+91 83 83 84 84 30)</span>
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    {/* Honeypot field (hidden from real users) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor={`${formId}-trap`}>Anti-spam field</label>
                      <input
                        type="text"
                        id={`${formId}-trap`}
                        name="website_trap"
                        tabIndex={-1}
                        value={leadData.website_trap}
                        onChange={(e) => setLeadData({ ...leadData, website_trap: e.target.value })}
                      />
                    </div>

                    {submitError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor={`${formId}-name`} className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E1A0E] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id={`${formId}-name`}
                          type="text"
                          required
                          placeholder="Your Name"
                          value={leadData.name}
                          onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#2B2B2B] bg-white focus:outline-hidden transition-colors ${
                            leadErrors.name ? 'border-rose-500 focus:border-rose-500' : 'border-[#2E1A0E]/15 focus:border-[#B8654F]'
                          }`}
                        />
                        {leadErrors.name && (
                          <span className="text-[11px] text-rose-600 mt-1 block">{leadErrors.name}</span>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`${formId}-phone`} className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E1A0E] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id={`${formId}-phone`}
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={leadData.phone}
                          onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#2B2B2B] bg-white focus:outline-hidden transition-colors ${
                            leadErrors.phone ? 'border-rose-500 focus:border-rose-500' : 'border-[#2E1A0E]/15 focus:border-[#B8654F]'
                          }`}
                        />
                        {leadErrors.phone && (
                          <span className="text-[11px] text-rose-600 mt-1 block">{leadErrors.phone}</span>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`${formId}-email`} className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E1A0E] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          required
                          placeholder="name@company.com"
                          value={leadData.email}
                          onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#2B2B2B] bg-white focus:outline-hidden transition-colors ${
                            leadErrors.email ? 'border-rose-500 focus:border-rose-500' : 'border-[#2E1A0E]/15 focus:border-[#B8654F]'
                          }`}
                        />
                        {leadErrors.email && (
                          <span className="text-[11px] text-rose-600 mt-1 block">{leadErrors.email}</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${formId}-msg`} className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E1A0E] mb-1.5">
                        Specific Project Requirements (Optional)
                      </label>
                      <textarea
                        id={`${formId}-msg`}
                        rows={2}
                        placeholder="e.g. 4-bedroom builder floor in Gurugram Phase 1 with imported stone finishes..."
                        value={leadData.message}
                        onChange={(e) => setLeadData({ ...leadData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#2E1A0E]/15 focus:border-[#B8654F] focus:outline-hidden text-sm text-[#2B2B2B] bg-white transition-colors"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs disabled:opacity-60"
                      >
                        {submitting ? (
                          <span>Transmitting Estimate...</span>
                        ) : (
                          <>
                            <span>Request Detailed Site Assessment</span>
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Stepper Navigation Buttons (Steps 1 to 7) */}
          {currentStep <= totalSteps && (
            <div className="mt-6 sm:mt-10 sticky bottom-3 z-20 sm:static bg-white/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none px-3 py-2.5 sm:p-0 sm:pt-6 rounded-2xl sm:rounded-none border sm:border-0 sm:border-t border-[#2E1A0E]/12 shadow-lg sm:shadow-none flex items-center justify-between gap-2 mr-12 sm:mr-0">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2E1A0E] border border-[#2E1A0E]/20 hover:border-[#2E1A0E] transition-colors bg-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-[11px] font-medium text-[#63483A] sm:hidden">
                  Select an option →
                </span>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-xs shrink-0"
              >
                <span>{currentStep === totalSteps ? 'Calculate Estimate' : 'Next Step'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
