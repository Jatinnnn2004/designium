import imagesManifest from './images-manifest.json';

export interface ImageAsset {
  src: string;
  thumb: string;
  width: number;
  height: number;
  thumb_width: number;
  thumb_height: number;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  clientSubtitle?: string;
  location: string;
  category: 'Corporate' | 'Luxury Residential' | 'Retail' | 'Hospitality' | 'Fitness' | 'Educational' | 'Commercial Architecture' | 'Residential Facades';
  discipline: 'Interior' | 'Exterior' | 'Both' | 'Construction';
  description: string;
  scope: string[];
  featured: boolean;
  heroImage: ImageAsset;
  gallery: ImageAsset[];
  sliderComparison?: {
    type: 'render_vs_finished' | 'old_vs_new' | 'design_vs_site';
    beforeLabel: string;
    afterLabel: string;
    beforeImage: ImageAsset;
    afterImage: ImageAsset;
    note?: string;
  };
  metrics?: { label: string; value: string }[];
}

const manifest = imagesManifest as Record<string, {
  src: string;
  thumb: string;
  width: number;
  height: number;
  thumb_width: number;
  thumb_height: number;
}>;

export function getImage(key: string, alt: string, caption?: string): ImageAsset {
  const item = manifest[key];
  if (!item) {
    return {
      src: '/images/hero/hero-dusk-residence.webp',
      thumb: '/images/hero/hero-dusk-residence-thumb.webp',
      width: 1162,
      height: 1280,
      thumb_width: 800,
      thumb_height: 881,
      alt,
      caption,
    };
  }
  return {
    src: item.src,
    thumb: item.thumb,
    width: item.width,
    height: item.height,
    thumb_width: item.thumb_width,
    thumb_height: item.thumb_height,
    alt,
    caption,
  };
}

export const BRAND_DATA = {
  name: "DESIGNIUM",
  tagline: "ARCHITECTURE | INTERIOR DESIGN | CONSTRUCTION | BIM",
  location: "Delhi NCR, India",
  description: "A premier multidisciplinary architecture, interior design, construction, and BIM studio based in Delhi NCR, delivering end-to-end spaces formulated on the ethics of professionalism and precision execution.",
  phones: [
    { display: "+91 83 83 84 84 30", raw: "+918383848430" },
    { display: "+91 9 55 55 5 00 50", raw: "+919555550050" }
  ],
  email: "Connect@Designium.in",
  addressPlaceholder: "Unit No. 1, First Floor, P 35-36, Gate No. 2, P Block, Pandav Nagar, Mayur Vihar Phase 1, East Delhi - 110091, New Delhi, India",
  address: {
    line1: "Unit No. 1, First Floor, P 35-36, Gate No. 2, P Block",
    line2: "Pandav Nagar, Mayur Vihar Phase 1",
    city: "East Delhi – 110091, New Delhi, India",
    postalCode: "110091",
    full: "Unit No. 1, First Floor, P 35-36, Gate No. 2, P Block, Pandav Nagar, Mayur Vihar Phase 1, East Delhi – 110091, New Delhi, India",
    landmark: "Former Nilgiris Restaurant",
    opposite: "Fine Home Apartment",
    nearTo: "Ahlcon Public School",
    nearestMetro: "Mayur Vihar Phase 1 Metro Station",
    coordinatesDms: "28°36'30.0\"N 77°17'34.1\"E",
    lat: 28.608333,
    lng: 77.292806,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=28.608333,77.292806",
    embedUrl: "https://maps.google.com/maps?q=28.608333,77.292806&z=17&output=embed",
  },
  socials: {
    facebook: "# [CONFIRM WITH CLIENT]",
    instagram: "https://www.instagram.com/designium.in/",
    instagramHandle: "@designium.in",
    linkedin: "# [CONFIRM WITH CLIENT]",
    twitter: "# [CONFIRM WITH CLIENT]"
  },
  marqueeClients: ["Jakson", "Dibber", "MMTC-PAMP"],
  stats: [
    { label: "Core Disciplines", value: "4", suffix: "", note: "Architecture, Interiors, Construction, BIM" },
    { label: "Principal Leadership", value: "2+", suffix: " Yrs", note: "Recognized industry practice" },
    { label: "Turnkey Capability", value: "100", suffix: "%", note: "Concept through Handover" },
    { label: "Specialist Team", value: "15+", suffix: "", note: "Architects, Engineers & BIM [CONFIRM]" }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "residential-elevations",
    slug: "residential-elevations-delhi-ncr",
    title: "Luxury Residential Facades",
    clientSubtitle: "Builder Floor & Villa Elevations",
    location: "Delhi NCR",
    category: "Residential Facades",
    discipline: "Exterior",
    description: "Sculptural multi-tiered residential facade concepts crafted with geometric warm limestone louvers, vertical brass detailing, layered perimeter lighting, and floor-to-ceiling thermal glazing.",
    scope: ["Architectural Elevation", "Day & Dusk Lighting Design", "3D Visualization", "Material & Stone Detailing"],
    featured: true,
    heroImage: getImage("hero_dusk_residence", "Luxury Residential Elevation at Dusk - DESIGNIUM Architecture", "Dusk facade render with ambient architectural lighting"),
    gallery: [
      getImage("elevation_dusk", "Residential elevation twilight perspective"),
      getImage("elevation_day", "Daylight view showing limestone louvers and balcony articulation"),
      getImage("elevation_facade_2_dusk", "Alternative dusk elevation with warm timber soffits"),
      getImage("elevation_facade_2_night", "Night elevation with integrated lighting system"),
      getImage("elevation_modern_3", "Contemporary multi-unit residential elevation"),
      getImage("elevation_modern_4", "Geometric facade articulation with stone fluting")
    ]
  },
  {
    id: "mmtc-pamp",
    slug: "mmtc-pamp-gold-retail-mumbai",
    title: "MMTC-PAMP Boutique",
    clientSubtitle: "Swiss Excellence Precious Metals Retail Store",
    location: "Thane, Mumbai",
    category: "Retail",
    discipline: "Interior",
    description: "A flagship retail boutique for MMTC-PAMP, combining Swiss precision, secure bullion display casework, bespoke acoustic timber paneling, and discreet VIP consultation alcoves.",
    scope: ["Retail Interior Architecture", "Security & Vault Integration", "Custom Display Millwork", "Turnkey Lighting"],
    featured: true,
    heroImage: getImage("mmtc_finished_photo", "MMTC-PAMP Boutique Completed Retail Store in Thane, Mumbai"),
    gallery: [
      getImage("mmtc_finished_photo", "Completed retail showroom execution"),
      getImage("mmtc_render_facade", "Original 3D conceptual render of the storefront"),
      getImage("mmtc_plan_view", "Detailed architectural space plan and customer flow diagram"),
      getImage("mmtc_detail_render_1", "3D render detail of transaction counter and branded focal wall"),
      getImage("mmtc_detail_render_2", "VIP bullion consultation zone with acoustic acoustic fins"),
      getImage("mmtc_detail_render_3", "Display pedestal render with directional high-CRI lighting"),
      getImage("mmtc_detail_render_4", "Entrance vestibule render with illuminated signage")
    ],
    sliderComparison: {
      type: "render_vs_finished",
      beforeLabel: "3D Design Render",
      afterLabel: "Executed Reality",
      beforeImage: getImage("mmtc_render_facade", "MMTC-PAMP 3D Conceptual Design Render"),
      afterImage: getImage("mmtc_finished_photo", "MMTC-PAMP Completed Store Execution in Thane"),
      note: "Side-by-side comparison demonstrating millimeter accuracy between Designium's 3D render and final on-site execution."
    }
  },
  {
    id: "jakson-green",
    slug: "jakson-green-corporate-headquarters",
    title: "Jakson Green Headquarters",
    clientSubtitle: "Corporate Office & Executive Management Floor",
    location: "Noida",
    category: "Corporate",
    discipline: "Interior",
    description: "Comprehensive corporate interior architecture spanning executive boardrooms, senior management suites, open work bays, acoustic collaboration hubs, and a complete cafeteria transformation.",
    scope: ["Corporate Interior Architecture", "Turnkey Construction", "Executive Boardroom Design", "Cafeteria Transformation", "Bespoke Acoustic Integration"],
    featured: true,
    heroImage: getImage("jakson_built_1", "Jakson Green Noida Corporate Headquarters Interior Execution"),
    gallery: [
      getImage("jakson_built_1", "Completed executive work lounge and corridor"),
      getImage("jakson_built_2", "Primary corporate circulation spine"),
      getImage("jakson_built_3", "Collaborative team workspace with ergonomic pods"),
      getImage("jakson_built_4", "Executive office suite with soundproof acoustic glass"),
      getImage("jakson_boardroom_1", "3D visualization of board table with integrated AV system"),
      getImage("jakson_boardroom_2", "Management conference room render with acoustic timber slats"),
      getImage("jakson_cabin_1", "Executive director cabin 3D visualization"),
      getImage("jakson_cabin_2", "Senior management private consultation suite"),
      getImage("jakson_reception", "Main corporate welcome reception and waiting lobby"),
      getImage("jakson_construction_1", "On-site partition framing and MEP rough-in progress"),
      getImage("jakson_construction_2", "Ceiling framing and ductwork installation at site")
    ],
    sliderComparison: {
      type: "old_vs_new",
      beforeLabel: "Original Space",
      afterLabel: "Renovated Cafeteria",
      beforeImage: getImage("jakson_cafe_old_2", "Jakson Noida Original Outdated Cafeteria Space"),
      afterImage: getImage("jakson_cafe_new_2", "Jakson Green Revitalized Contemporary Cafeteria Design"),
      note: "Complete cafeteria renewal: replacing industrial utilitarian dining with an energizing Scandinavian biophilic dining lounge."
    }
  },
  {
    id: "residence-gurugram",
    slug: "residence-experion-windchants-gurugram",
    title: "Residence, Gurugram",
    clientSubtitle: "Experion Windchants Luxury Apartment",
    location: "Gurugram, Haryana",
    category: "Luxury Residential",
    discipline: "Interior",
    description: "An ultra-luxury bespoke apartment interior blending Italian marble floors, fluted champagne-gold metal partitions, ambient warm coves, and custom-tailored joinery for elevated family living.",
    scope: ["Space Planning & Layouts", "Interior Detailing & 3D Renders", "Material Palette Selection", "Site Supervision"],
    featured: true,
    heroImage: getImage("gurugram_living_render", "Residence Gurugram Luxury Living Room Designium Interior"),
    gallery: [
      getImage("gurugram_living_render", "Grand formal living room with custom bronze screen and Italian marble"),
      getImage("gurugram_dining_render", "Dining suite with bespoke chandelier and brass display wall"),
      getImage("gurugram_master_bed_render", "Master bedroom retreat with upholstered headboard wall"),
      getImage("gurugram_bedroom_render_2", "Secondary bedroom with integrated study alcove"),
      getImage("gurugram_bedroom_render_3", "Guest bedroom featuring neutral textured wall coverings"),
      getImage("gurugram_site_progress_3", "Site progress: masonry, electrical conduit channeling, and drywalls")
    ]
  },
  {
    id: "residence-faridabad",
    slug: "residence-faridabad-kommon-people",
    title: "Residence, Faridabad",
    clientSubtitle: "Kommon People Luxury Home",
    location: "Faridabad, Haryana",
    category: "Luxury Residential",
    discipline: "Interior",
    description: "Contemporary residential interiors emphasizing warm minimalist textures, discreet recessed architectural illumination, open-concept kitchen flow, and bespoke millwork storage.",
    scope: ["Concept Design", "3D Photorealistic Renders", "Kitchen Engineering", "Joinery Detailing"],
    featured: false,
    heroImage: getImage("faridabad_living_render", "Residence Faridabad Open Concept Living Area"),
    gallery: [
      getImage("faridabad_living_render", "Open-plan living room with fluted panelling and soft cove lighting"),
      getImage("faridabad_dining_render", "Integrated dining and entertaining setting"),
      getImage("faridabad_kitchen_render", "Contemporary modular kitchen with concealed handleless cabinetry"),
      getImage("faridabad_bedroom_render", "Serene bedroom design with natural wood and linen tones"),
      getImage("faridabad_lounge_render", "Private family entertainment lounge")
    ]
  },
  {
    id: "dibber-preschool",
    slug: "dibber-international-preschool-gurugram",
    title: "Dibber International Preschool",
    clientSubtitle: "Nordic Early Childhood Education Facility",
    location: "Gurugram, Haryana",
    category: "Educational",
    discipline: "Both",
    description: "A dual-scope architecture and interior project delivering Scandinavian-inspired educational spaces prioritizing child safety, biophilic light penetration, play ergonomics, and vibrant facade accents.",
    scope: ["Exterior Facade Design", "Classroom & Activity Room Interiors", "Child-Safe Landscape Architecture", "Site Progress Supervision"],
    featured: true,
    heroImage: getImage("dibber_exterior_render", "Dibber International Preschool Gurugram Exterior Facade"),
    gallery: [
      getImage("dibber_exterior_render", "Exterior architecture with colorful rhythmic geometric louvers"),
      getImage("dibber_reception_render", "Child-friendly reception and parent greeting lobby"),
      getImage("dibber_play_area", "Indoor developmental soft-play arena with natural wood finishes"),
      getImage("dibber_site_1", "On-site construction: boundary wall, foundation and structural framework"),
      getImage("dibber_site_2", "Interior framing and drywall partitions on site"),
      getImage("dibber_site_3", "Mechanical and electrical ceiling installation on site")
    ]
  },
  {
    id: "city-tower",
    slug: "city-tower-commercial-hub",
    title: "City Tower Commercial Hub",
    clientSubtitle: "Corporate Commercial Building",
    location: "Delhi NCR",
    category: "Commercial Architecture",
    discipline: "Construction",
    description: "Contemporary commercial tower featuring high-efficiency double-glazed curtain walls, structural solar shading fins, multi-level retail podiums, and grade-A corporate floor plates.",
    scope: ["Commercial Facade Architecture", "Structural Planning Coordination", "Construction Progress Supervision", "Curtain Wall Engineering"],
    featured: false,
    heroImage: getImage("city_tower_facade", "City Tower Commercial Facade Designium Architecture"),
    gallery: [
      getImage("city_tower_facade", "3D architectural render of modern multi-storey commercial tower"),
      getImage("city_tower_site_1", "Tower superstructure under construction with perimeter safety netting"),
      getImage("city_tower_site_2", "Structural frame progress view from adjacent roadway"),
      getImage("city_tower_site_3", "Ground podium level columns and shuttering work"),
      getImage("city_tower_site_4", "Elevated floor slab casting and rebar reinforcement")
    ]
  },
  {
    id: "ds-fitness",
    slug: "ds-fitness-club-delhi",
    title: "DS Fitness Club",
    clientSubtitle: "High-Energy Health & Performance Facility",
    location: "Mayur Vihar, East Delhi",
    category: "Fitness",
    discipline: "Interior",
    description: "A dynamic fitness interior engineered with industrial charcoal acoustic ceilings, vibration-absorbing athletic flooring, high-contrast linear neon tracks, and zoned workout bays.",
    scope: ["Commercial Interior Design", "Acoustic & Vibration Engineering", "HVAC Air Exchange Layout", "Dynamic Lighting Design"],
    featured: false,
    heroImage: getImage("fitness_floor_1", "DS Fitness Club Main Workout Floor Mayur Vihar"),
    gallery: [
      getImage("fitness_floor_1", "Main cardio and resistance training arena"),
      getImage("fitness_floor_2", "Free-weights area with safety mirrors and rubberized athletic flooring"),
      getImage("fitness_cardio_1", "Treadmill and cross-trainer bank facing full-height window wall"),
      getImage("fitness_weights_1", "Heavy lifting platform with architectural truss lighting"),
      getImage("fitness_lounge_1", "Nutrition shake counter and recovery lounge"),
      getImage("fitness_reception_1", "Branded members check-in desk with backlit acrylic logo")
    ]
  },
  {
    id: "boollywood-cafe",
    slug: "boollywood-of-momos-delhi",
    title: "Boollywood of Momos Cafe",
    clientSubtitle: "Boutique Hospitality & Dining Concept",
    location: "Laxmi Nagar, East Delhi",
    category: "Hospitality",
    discipline: "Interior",
    description: "A high-energy urban cafe interior infused with cinematic neon typography, exposed brick accents, custom faux-leather banquet booths, and efficient compact kitchen coordination.",
    scope: ["Hospitality Interior Architecture", "Bespoke Lighting & Neon Art", "Kitchen Ventilation Layout", "Custom Millwork & Seating"],
    featured: false,
    heroImage: getImage("cafe_neon_seating_1", "Boollywood of Momos Cafe Interior with Neon Art"),
    gallery: [
      getImage("cafe_neon_seating_1", "Main dining zone with custom typographic neon artwork"),
      getImage("cafe_booth_1", "Cozy upholstered dining booths with pendant ambient glow"),
      getImage("cafe_counter_1", "Order placement counter with illuminated menu bulkheads"),
      getImage("cafe_dining_1", "Banquette dining line with patterned feature backdrop"),
      getImage("cafe_ambiance_1", "Warm atmospheric lighting across customer seating")
    ]
  }
];

export const CONSTRUCTION_TIMELINE = [
  {
    phase: "Stage 01",
    title: "Site Survey & Investigation",
    location: "Sector-105, Noida",
    description: "Comprehensive geotechnical testing, plot boundary validation, and total station leveling to establish precision site coordinates.",
    image: getImage("survey_total_station_1", "Digital Total Station Site Survey Sector-105 Noida", "Total station survey instrumentation at Sector-105, Noida"),
    tag: "Field Investigation"
  },
  {
    phase: "Stage 02",
    title: "Ground Breaking & Foundation",
    location: "Delhi NCR Site",
    description: "Deep earth excavation, soil compaction, anti-termite treatment, and foundation footings in strict accordance with structural drawings.",
    image: getImage("construction_foundation", "Foundation Excavation & Shuttering", "Earthwork and initial foundation excavation"),
    tag: "Substructure"
  },
  {
    phase: "Stage 03",
    title: "Rebar Reinforcement & Columns",
    location: "Delhi NCR Site",
    description: "High-grade steel reinforcement tying, column casting, and rigorous inspection of concrete cover and rebar lap lengths.",
    image: getImage("construction_rebar", "Rebar Reinforcement & Column Cage Tying", "Heavy column rebar reinforcement grid"),
    tag: "Structural Reinforcement"
  },
  {
    phase: "Stage 04",
    title: "Brick Masonry & Superstructure",
    location: "Delhi NCR Site",
    description: "Erection of multi-storey structural frames, precision brick masonry wall infills, and MEP conduit trenching across all levels.",
    image: getImage("construction_brickwork", "Multi-Storey Brickwork & Superstructure Framework", "Brick masonry and structural slab curing"),
    tag: "Superstructure Frame"
  },
  {
    phase: "Stage 05",
    title: "Facade Glazing & Turnkey Finishing",
    location: "Delhi NCR Site",
    description: "Installation of external insulation, exterior weather-coat finishes, fenestrations, railings, and initial interior plaster coats.",
    image: getImage("construction_facade_finishing", "Facade Construction & Finishing", "Exterior elevation plaster and scaffolding"),
    tag: "Enclosure & Finishing"
  },
  {
    phase: "Stage 06",
    title: "Turnkey Handover",
    location: "Delhi NCR Site",
    description: "Final quality snagging, integrated MEP testing, deep cleaning, and client keys handover conforming to architectural design.",
    image: getImage("construction_handover_render", "Turnkey Handover Architectural Design Render", "Design render"),
    tag: "Design render"
  }
];

export const CONSTRUCTION_PROCESS = [
  {
    stage: "STAGE I",
    title: "Planning & Working Drawings",
    description: "Complete architectural conceptualization, master planning, structural schemes, statutory documentation, tenders, and final working drawings."
  },
  {
    stage: "STAGE II",
    title: "Design Management & Coordination",
    description: "End-to-end design management and multi-agency coordination across structural, MEP, HVAC, life-safety, and acoustics with detailed process documentation."
  },
  {
    stage: "STAGE III",
    title: "Site Supervision & Execution",
    description: "Complete and effective supervision and control of the project on behalf of the owner—monitoring quality, schedule adherence, and budget control without cost overruns."
  }
];

export const FITOUT_EXECUTION_ITEMS = [
  {
    id: "jakson-fitout",
    title: "Jakson Green Headquarters Execution",
    location: "Noida, Sector-63",
    typology: "Corporate Fit-Out",
    description: "On-site interior fit-out spanning acoustic ceilings, executive boardroom AV routing, cafeteria transformation, and modular workstation assembly.",
    images: [
      getImage("jakson_built_1", "Jakson Green Completed Executive Lounge Execution"),
      getImage("jakson_built_2", "Jakson Green Corporate Boardroom Finished Fit-Out"),
      getImage("jakson_construction_1", "Jakson site execution: ceiling framing and ducting"),
      getImage("jakson_construction_2", "Jakson cafeteria under active flooring installation")
    ]
  },
  {
    id: "dibber-fitout",
    title: "Dibber International Preschool",
    location: "Gurugram, Haryana",
    typology: "Institutional Fit-Out",
    description: "Specialized child-safe interior execution featuring rounded joinery corners, soft-play arena framing, impact-resistant wall cladding, and hygienic washroom MEP installation.",
    images: [
      getImage("dibber_site_1", "Dibber site: boundary wall, structural frame, and exterior plaster"),
      getImage("dibber_site_2", "Dibber interior partition framing and drywall assembly"),
      getImage("dibber_site_3", "Dibber ceiling grid, electrical conduit layout, and air handling ducts")
    ]
  },
  {
    id: "shair-house-fitout",
    title: "Shair House (Experion Windchants)",
    location: "Sector 112, Gurugram",
    typology: "Luxury Residential Fit-Out",
    description: "Execution supervision for ultra-luxury high-rise apartment: precision masonry wall modifications, concealed conduit chasing, acoustic drywall layers, and bathroom plumbing rough-ins.",
    images: [
      getImage("gurugram_site_progress_3", "Experion Windchants Shair House site progress: masonry, electrical conduit channeling, and drywalls")
    ]
  }
];

export const BIM_SERVICES_LIST = [
  {
    id: "bim-modelling",
    title: "3D BIM Modelling",
    description: "Parametric architectural and structural building information modelling from conceptual schematic design through to construction-level LOD 300/350 models."
  },
  {
    id: "mep-coordination",
    title: "Architectural, Structural & MEP Coordination",
    description: "Unified federated multi-disciplinary coordination integrating HVAC, electrical, plumbing, fire protection, and low-voltage networks."
  },
  {
    id: "clash-detection",
    title: "Clash Detection & Resolution",
    description: "Automated hard and soft clash identification across trade models before site groundbreak, drastically preventing on-site re-work and costly delays."
  },
  {
    id: "quantity-takeoffs",
    title: "Quantity Take-Offs & BOQ",
    description: "Accurate model-driven quantity extraction and material takeoff schedules directly linked to BIM parameters for transparent tender estimation."
  },
  {
    id: "construction-docs",
    title: "Construction Drawings & Documentation",
    description: "Production of fully annotated working drawing sheets, floor plans, sections, elevations, coordinated service layouts, and fabrication details."
  },
  {
    id: "as-built-models",
    title: "As-Built Models & Asset Data",
    description: "Final verified as-built digital twin representations reflecting on-site deviations, handed over for lifecycle operations and facilities management."
  }
];

export const CONSTRUCTION_SCOPE_LIST = [
  "Site Investigation & Topographic Surveying",
  "Master Planning & Zoning Schemes",
  "Preliminary Concepts and Architectural Planning",
  "Structural Planning & Seismic Engineering Coordination",
  "Water Supply, Treatment and Distribution Systems",
  "Power Generation, Transmission and Distribution",
  "Lighting Design & Illumination Systems",
  "Sanitary Works and Sewage Disposal Systems",
  "Heating, Ventilation & Air-conditioning (HVAC)",
  "Interior Architecture & Custom Spatial Detailing",
  "Construction Management & Site Supervision",
  "Kitchen Engineering & Commercial Laundry Layouts",
  "Elevators, Escalators and Vertical Transportation",
  "Telephone, Data and Low-Voltage Communication Systems",
  "Public Address, Acoustics and Sound Engineering",
  "Fire Alarm, Hydrant and Suppression Protection Systems",
  "Facilities Planning & Operational Flow Coordination",
  "Selection of Materials, Fixtures, Fittings and Finishes",
  "Graphics, Spatial Signage and Brand Environmental Assets",
  "Landscaping, Hardscaping and Horticulture Planning",
  "Preparation of Specifications, Tender Documents & Comparative Bid Analysis",
  "Cost Estimating, Quantity Surveying and Project Time Scheduling",
  "Contract Administration and Inter-Agency Site Coordination",
  "Time Schedule Monitoring and Critical Path Analysis",
  "Inspection, Work Quality Approvals and Contractor Payment Certification"
];

export const CORE_TEAM = [
  {
    name: "Ar. Kuldeep Raghav",
    role: "Principal Architect (Founder, Director)",
    image: getImage("team_kuldeep_raghav", "Ar. Kuldeep Raghav - Principal Architect & Founder"),
    bio: "As an illustrious project leader, he oversees the overall development of every assignment from initial conceptualization to turnkey handover.",
    credentials: [
      "Masters of Architecture",
      "MBA in Project Management",
      "Graduation in Architecture",
      "Diploma in Architecture",
      "Council of Architecture (CoA) Registered"
    ]
  },
  {
    name: "Mr. Manoj Raghav",
    role: "Co-Founder, Managing Director",
    image: getImage("team_manoj_raghav", "Mr. Manoj Raghav - Co-Founder & Managing Director"),
    bio: "As administrative head, he leads organizational administration, resource coordination, and oversees the strict execution of established management and operational policies.",
    credentials: [
      "Executive Project Administration",
      "Operations Management",
      "Client Relations & Governance"
    ]
  },
  {
    name: "Ms. Jagriti",
    role: "Director (Interior Designer)",
    image: getImage("team_ms_jagriti", "Ms. Jagriti - Director & Interior Designer"),
    bio: "An eminent interior designer with 8 years of vast industry experience, guiding bespoke residential, hospitality, and corporate interior architecture with refined material fluency.",
    credentials: [
      "8 Years Professional Interior Experience",
      "Bespoke Millwork & Material Specialist",
      "Spatial Ergonomics & Lighting Design"
    ]
  },
  {
    name: "Mr. Sandeep Vajpayee",
    role: "Relationship & Resource Management Head",
    image: getImage("team_sandeep_vajpayee", "Mr. Sandeep Vajpayee - Relationship & Resource Management Head"),
    bio: "Responsible for strategic resource allocation, project staffing capacity, and nurturing enduring client partnerships across corporate and institutional accounts.",
    credentials: [
      "Resource & Staffing Planning",
      "Client Relationship Strategy",
      "Cross-Disciplinary Allocation"
    ]
  },
  {
    name: "Ar. Sintu Kumar",
    role: "Senior Architect, BIM Expert",
    image: getImage("team_sintu_kumar", "Ar. Sintu Kumar - Senior Architect & BIM Coordinator"),
    bio: "An adept design coordinator managing detailed architectural working drawings, client technical interfaces, and BIM document packages for site execution.",
    credentials: [
      "Building Information Modeling (BIM)",
      "Technical Working Drawings & Detailing",
      "Site Execution Coordination"
    ]
  },
  {
    name: "Mr. Lal Mohd.",
    role: "Director (Business Development)",
    image: getImage("team_lal_mohd", "Mr. Lal Mohd. - Director, Business Development"),
    bio: "Drives business growth, strategic alliances, and market competitiveness with a proactive client-focused approach across North India.",
    credentials: [
      "Market Expansion & New Alliances",
      "Strategic Business Development",
      "Institutional Account Management"
    ]
  }
];

export const EXTENDED_TEAM = {
  architects: [
    "Mr. Ankit Luthra (Senior Architect)",
    "Mr. Vinay Bhusan (Senior Architect)",
    "Mr. Vivek Kumar (Junior Architect)",
    "Ms. Anushka Maity (Junior Architect)"
  ],
  admin: [
    "Mr. Sachin (Accounts & Administration)",
    "Mr. Sumit Kumar (Accounts & Administration)",
    "Mr. Lalit Rathor (Accounts & Administration)"
  ],
  consultants: [
    { domain: "Structure Consultant", name: "SANRACHNA SOLUTION LLP" },
    { domain: "Surveying & Leveling", name: "DHRUV CONSULTANT PVT. LTD / SHAMIK SHARMA" },
    { domain: "Technical Innovations", name: "ENVOLER INNOVATIONS PVT. LTD" }
  ],
  alliedFirms: [
    "Luthra Associates",
    "C2C Innovations",
    "Scaler Arch Studio"
  ]
};

export interface ConstructionPhaseItem {
  number: string;
  phaseNumber: number;
  group: '1-2' | '3-4' | '5' | '6' | '7-8' | '9-11' | '12';
  groupLabel: string;
  title: string;
  elaboration: string;
  activities: string[];
  imageKey: string;
}

export const CONSTRUCTION_12_PHASES: ConstructionPhaseItem[] = [
  {
    number: "01",
    phaseNumber: 1,
    group: "1-2",
    groupLabel: "Planning & Preparation",
    title: "Land Selection & Site Preparation",
    elaboration:
      "Every durable building starts with due diligence on the plot itself. We evaluate soil bearing capacity, legal boundaries, road levels, and natural drainage before clearing and grading the site for layout marking.",
    activities: [
      "Land purchase and legal verification",
      "Soil testing and site survey",
      "Land clearing and levelling"
    ],
    imageKey: "phase_01_land"
  },
  {
    number: "02",
    phaseNumber: 2,
    group: "1-2",
    groupLabel: "Planning & Preparation",
    title: "Architectural Planning, Design & Approvals",
    elaboration:
      "Translating client requirements into Vastu-aligned floor plans, seismic-safe structural grids, 3D elevation studies, and statutory municipal sanction drawings along with coordinated Good-for-Construction (GFC) packages.",
    activities: [
      "Concept floor plans & spatial zoning",
      "Structural & MEP working drawings",
      "Municipal bye-law & statutory approvals"
    ],
    imageKey: "phase_02_planning"
  },
  {
    number: "03",
    phaseNumber: 3,
    group: "3-4",
    groupLabel: "Foundation & Plinth",
    title: "Excavation & Foundation",
    elaboration:
      "Grid lines are marked with total-station accuracy prior to deep excavation. A clean PCC bed isolates soil moisture before reinforced isolated or raft footings are cast, cured, and backfilled.",
    activities: [
      "Marking and excavation",
      "PCC (Plain Cement Concrete)",
      "Footings, reinforcement and foundation concrete",
      "Foundation curing and backfilling"
    ],
    imageKey: "construction_foundation"
  },
  {
    number: "04",
    phaseNumber: 4,
    group: "3-4",
    groupLabel: "Foundation & Plinth",
    title: "Plinth Work",
    elaboration:
      "The plinth ties all foundation columns together above natural ground level, shielding the superstructure from rising dampness, termites, and monsoon water ingress through a continuous Damp-Proof Course (DPC).",
    activities: [
      "Plinth beams",
      "Damp-proof course (DPC)",
      "Soil filling and compaction",
      "Ground floor base preparation"
    ],
    imageKey: "phase_04_plinth"
  },
  {
    number: "05",
    phaseNumber: 5,
    group: "5",
    groupLabel: "Structural Construction",
    title: "Structural Framework",
    elaboration:
      "The RCC skeleton forms the load-bearing spine of the building. Column reinforcement cages, shuttering alignment, beam depth checks, slab concrete pours, and staircase flights are executed level by level under strict engineering supervision.",
    activities: [
      "RCC columns",
      "Beams and slabs",
      "Staircase construction",
      "Floor-by-floor structural work"
    ],
    imageKey: "phase_05_structure"
  },
  {
    number: "06",
    phaseNumber: 6,
    group: "6",
    groupLabel: "Masonry",
    title: "Brickwork & Wall Construction",
    elaboration:
      "External envelope walls and internal room partitions are built to exact plumb and mortar joint thickness, with lintel bands and reinforced sill frames neatly defining every door and window opening.",
    activities: [
      "External and internal walls",
      "Door and window openings",
      "Partition walls"
    ],
    imageKey: "phase_06_brickwork"
  },
  {
    number: "07",
    phaseNumber: 7,
    group: "7-8",
    groupLabel: "MEP, Plastering & Waterproofing",
    title: "Electrical & Plumbing",
    elaboration:
      "Concealed electrical conduits, distribution boards, cold/hot water lines, and gravity-tested drainage stacks are routed through wall chases and sunken slabs—pressure-tested before any wall or floor is closed.",
    activities: [
      "Electrical conduits and wiring",
      "Water supply pipelines",
      "Drainage and sewage pipes",
      "Bathroom and kitchen plumbing"
    ],
    imageKey: "phase_07_mep"
  },
  {
    number: "08",
    phaseNumber: 8,
    group: "7-8",
    groupLabel: "MEP, Plastering & Waterproofing",
    title: "Plastering & Waterproofing",
    elaboration:
      "Internal gypsum or cement-sand plaster delivers razor-straight corners, while external weatherproof plaster and multi-coat elastomeric waterproofing seal wet areas, balconies, and roof terraces against seepage.",
    activities: [
      "Internal and external plaster",
      "Bathroom waterproofing",
      "Terrace waterproofing",
      "Surface levelling"
    ],
    imageKey: "phase_08_plastering"
  },
  {
    number: "09",
    phaseNumber: 9,
    group: "9-11",
    groupLabel: "Finishing",
    title: "Flooring & Tiling",
    elaboration:
      "Italian marble, vitrified slabs, and slip-resistant bathroom tiles are laid over laser-levelled screeds with tight spacer joints, epoxy grouting, neat wall skirting, and bullnosed staircase treads.",
    activities: [
      "Floor tiles or marble",
      "Bathroom and kitchen tiles",
      "Skirting and stair finishes"
    ],
    imageKey: "phase_09_flooring"
  },
  {
    number: "10",
    phaseNumber: 10,
    group: "9-11",
    groupLabel: "Finishing",
    title: "Doors, Windows & Fittings",
    elaboration:
      "Seasoned timber or flush doors, thermally broken aluminium/uPVC glazing, toughened glass balcony railings, MS safety grills, and precision sanitary and electrical switchgear fixtures lock in security and daily comfort.",
    activities: [
      "Door frames and shutters",
      "Windows and glass",
      "Railings and grills",
      "Sanitary fittings and electrical fixtures"
    ],
    imageKey: "phase_10_doors"
  },
  {
    number: "11",
    phaseNumber: 11,
    group: "9-11",
    groupLabel: "Finishing",
    title: "Painting & Final Finishing",
    elaboration:
      "Multi-coat wall putty, primer, and low-VOC luxury emulsion paints are paired with architectural false ceilings, recessed cove lighting, modular kitchens, and custom wardrobes crafted to millimeter joinery tolerances.",
    activities: [
      "Putty, primer and painting",
      "False ceiling and lighting",
      "Kitchen cabinets and wardrobes",
      "Final interior finishing"
    ],
    imageKey: "phase_11_painting"
  },
  {
    number: "12",
    phaseNumber: 12,
    group: "12",
    groupLabel: "Inspection & Handover",
    title: "Final Inspection & Handover",
    elaboration:
      "Before keys are handed over, our engineers execute full electrical load and plumbing pressure tests, complete a room-by-room snag audit, deep-clean every surface, and deliver as-built documentation and warranty manuals.",
    activities: [
      "Electrical and plumbing testing",
      "Structural and finishing inspection",
      "Cleaning and defect correction",
      "Completion documentation and handover"
    ],
    imageKey: "phase_12_handover"
  }
];

export const CONSTRUCTION_PHASES_AT_A_GLANCE = [
  { phases: "1–2", mainWork: "Planning and preparation" },
  { phases: "3–4", mainWork: "Foundation and plinth" },
  { phases: "5", mainWork: "Structural construction" },
  { phases: "6", mainWork: "Masonry" },
  { phases: "7–8", mainWork: "MEP, plastering and waterproofing" },
  { phases: "9–11", mainWork: "Finishing" },
  { phases: "12", mainWork: "Inspection and handover" }
];
