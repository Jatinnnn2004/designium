/**
 * DESIGNIUM ESTIMATED PRICE CALCULATOR CONFIGURATION
 *
 * Package Rates:
 * - Standard: ₹999 / sq ft
 * - Premium:  ₹1,399 / sq ft
 * - Luxury:   ₹1,699 / sq ft
 */

export const PRICING_TILES = {
  standard: 999,
  premium: 1399,
  luxury: 1699,
};

export const PRICING_CONFIG = {
  // Base rates per sq ft in INR (Service x Specification Tier)
  baseRatesPerSqFt: {
    interior_design: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
    architecture_consultancy: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
    construction: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
    work_execution: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
    project_management: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
    bim_solutions: {
      standard: 999,
      premium: 1399,
      luxury: 1699,
    },
  },

  // Multipliers by Property Type
  propertyTypeMultipliers: {
    residential: 1.0,
    office_corporate: 1.08,
    retail_hospitality: 1.15,
    fitness_educational: 1.1,
  },

  // Multipliers by Scope of Work
  scopeMultipliers: {
    // For Architecture, Interiors, Construction, Work Execution & Project Management
    design_only: 0.35,
    design_execution: 1.0,
    work_execution: 1.0,
    project_management: 1.0,
    complete_turnkey: 1.15,

    // For BIM Solutions (adapted scope)
    bim_modelling: 0.7,
    bim_coordination: 1.0,
    bim_complete: 1.2,
  },

  // Multipliers by Project Location
  locationMultipliers: {
    delhi_ncr: 1.0,
    other_india: 1.1,
  },

  // Multipliers by Timeline Urgency
  timelineMultipliers: {
    urgent: 1.12,
    standard: 1.0,
    flexible: 0.96,
  },

  // Range percentage for estimate boundaries
  rangeMargin: 0.1, // -10% and +10% around calculated median

  // Minimum and Maximum square footage constraints
  areaLimits: {
    min: 100,
    max: 50000,
    default: 2000,
  },
};

/**
 * Format Indian currency values into Lakhs / Crores string
 * e.g. 4500000 -> "₹45 Lakh", 12500000 -> "₹1.25 Crore"
 */
export function formatINR(val) {
  if (val == null || isNaN(val)) return '₹0';
  const num = Math.round(val);

  if (num >= 10000000) {
    const cr = (num / 10000000).toFixed(2);
    return `₹${cr.replace(/\.00$/, '')} Crore`;
  }
  if (num >= 100000) {
    const l = (num / 100000).toFixed(1);
    return `₹${l.replace(/\.0$/, '')} Lakh`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Core estimate calculation function
 */
export function calculateEstimate(inputs) {
  const {
    service = 'interior_design',
    propertyType = 'residential',
    areaSqFt = 2000,
    finishQuality = 'premium',
    scope = 'design_execution',
    location = 'delhi_ncr',
    timeline = 'standard',
  } = inputs;

  const validArea = Math.min(
    Math.max(Number(areaSqFt) || PRICING_CONFIG.areaLimits.min, PRICING_CONFIG.areaLimits.min),
    PRICING_CONFIG.areaLimits.max
  );

  // 1. Resolve base rate per sq ft
  const serviceRates =
    PRICING_CONFIG.baseRatesPerSqFt[service] || PRICING_CONFIG.baseRatesPerSqFt.interior_design;
  const baseRate = serviceRates[finishQuality] || serviceRates.premium;

  // 2. Resolve multipliers
  const propMult = PRICING_CONFIG.propertyTypeMultipliers[propertyType] || 1.0;

  let resolvedScope = scope;
  if (service === 'bim_solutions') {
    if (scope === 'design_only') resolvedScope = 'bim_modelling';
    else if (scope === 'complete_turnkey') resolvedScope = 'bim_complete';
    else resolvedScope = 'bim_coordination';
  }
  const scopeMult =
    PRICING_CONFIG.scopeMultipliers[resolvedScope] ||
    PRICING_CONFIG.scopeMultipliers[scope] ||
    1.0;
  const locMult = PRICING_CONFIG.locationMultipliers[location] || 1.0;
  const timeMult = PRICING_CONFIG.timelineMultipliers[timeline] || 1.0;

  // 3. Compute baseline total
  const rawSubtotal = validArea * baseRate;
  const rawTotal = rawSubtotal * propMult * scopeMult * locMult * timeMult;

  // 4. Compute Range
  const minVal = Math.round(rawTotal * (1 - PRICING_CONFIG.rangeMargin));
  const maxVal = Math.round(rawTotal * (1 + PRICING_CONFIG.rangeMargin));
  const medianVal = Math.round(rawTotal);

  return {
    minVal,
    maxVal,
    medianVal,
    formattedRange: `${formatINR(minVal)} – ${formatINR(maxVal)}`,
    breakdown: {
      areaSqFt: validArea,
      baseRatePerSqFt: baseRate,
      propertyFactor: propMult,
      scopeFactor: scopeMult,
      locationFactor: locMult,
      timelineFactor: timeMult,
      effectiveRatePerSqFt: Math.round(medianVal / validArea),
    },
  };
}
