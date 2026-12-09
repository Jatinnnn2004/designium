import { CORE_TEAM, PROJECTS, getImage } from '@/data/projects';
import type { BlogPost, CmsData, FaqItem, ReviewItem, TeamMemberData } from '@/types/cms';

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const DEFAULT_TEAM: TeamMemberData[] = CORE_TEAM.map((member) => ({
  id: slugifyId(member.name),
  name: member.name,
  role: member.role,
  image: member.image,
  bio: member.bio,
  credentials: member.credentials,
}));

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-mmtc-pamp',
    clientName: 'Vikramaditya Mehta',
    clientRole: 'Retail Rollout Lead',
    projectTitle: 'MMTC-PAMP Gold Boutique',
    location: 'Thane, Mumbai',
    rating: 5,
    quote:
      'Designium translated our 3D flagship render into reality down to the millimeter—acoustic timber fins, bullion display lighting, and security vault integration were delivered ahead of launch.',
    avatarImage: '',
    projectImage: getImage('mmtc_finished_photo', 'MMTC-PAMP Boutique').src,
    verified: true,
    createdAt: '2026-08-14',
  },
  {
    id: 'rev-jakson-green',
    clientName: 'Anurag Deshmukh',
    clientRole: 'VP Facilities & Corporate Services',
    projectTitle: 'Jakson Green Headquarters',
    location: 'Noida, Sector 63',
    rating: 5,
    quote:
      'Their single-window control over executive boardrooms, acoustic glass cabins, and our cafeteria transformation eliminated multi-vendor delays and stayed strictly within budget.',
    avatarImage: '',
    projectImage: getImage('jakson_cafe_new_2', 'Jakson Green Cafeteria').src,
    verified: true,
    createdAt: '2026-09-02',
  },
  {
    id: 'rev-windchants',
    clientName: 'Rohan & Meera Kapoor',
    clientRole: 'Homeowners',
    projectTitle: 'Experion Windchants Residence',
    location: 'Sector 112, Gurugram',
    rating: 5,
    quote:
      'From Italian marble inlays and fluted champagne-gold screens to disciplined site MEP chasing, Ar. Kuldeep and Ms. Jagriti crafted a warm, timeless home we love returning to every evening.',
    avatarImage: '',
    projectImage: getImage('gurugram_living_render', 'Experion Windchants Living Room').src,
    verified: true,
    createdAt: '2026-09-21',
  },
  {
    id: 'rev-dibber',
    clientName: 'Nandini Sharma',
    clientRole: 'Centre Operations Director',
    projectTitle: 'Dibber International Preschool',
    location: 'Gurugram, Haryana',
    rating: 5,
    quote:
      'Designium balanced Nordic warmth with uncompromising child-safety detailing—rounded joinery, natural daylighting, and rhythmic exterior louvers delivered on a tight academic calendar.',
    avatarImage: '',
    projectImage: getImage('dibber_exterior_render', 'Dibber International Preschool').src,
    verified: true,
    createdAt: '2026-10-08',
  },
  {
    id: 'rev-elevation',
    clientName: 'Saurabh Bansal',
    clientRole: 'Director, Urban Residential Ventures',
    projectTitle: 'Bespoke Villa & Builder Floor Facades',
    location: 'South Delhi & Faridabad',
    rating: 5,
    quote:
      'Their dusk lighting studies and BIM-coordinated facade drawings meant our site engineers never had to guess a single stone joint or louver anchor.',
    avatarImage: '',
    projectImage: getImage('elevation_dusk', 'Luxury Residential Elevation').src,
    verified: true,
    createdAt: '2026-10-29',
  },
  {
    id: 'rev-city-tower',
    clientName: 'Rajeshwar Goel',
    clientRole: 'Managing Partner',
    projectTitle: 'City Tower Commercial Hub',
    location: 'Delhi NCR',
    rating: 5,
    quote:
      'From initial total station survey and rebar inspections to facade curtain-wall engineering, Designium’s supervision protected both structural quality and project cashflow.',
    avatarImage: '',
    projectImage: getImage('city_tower_facade', 'City Tower Commercial Hub').src,
    verified: true,
    createdAt: '2026-11-11',
  },
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-mmtc-precision-retail',
    slug: 'designing-precision-retail-mmtc-pamp-boutique',
    title: 'Designing Precision Retail: Inside the MMTC-PAMP Swiss Bullion Boutique',
    excerpt:
      'How architectural lighting, concealed vault engineering, and custom acoustic millwork bridged 3D visualization and physical execution in Thane.',
    content: [
      'High-value retail demands a rare equilibrium: an atmosphere of quiet hospitality for discerning buyers paired with unobtrusive, institutional-grade security.',
      'For the MMTC-PAMP flagship boutique in Thane, Mumbai, DESIGNIUM approached the space from first principles—starting with customer circulation choreography and ending with millimeter-accurate custom vitrine fabrication.',
      'High-CRI directional luminaires were calibrated specifically to render 24-karat gold and minted silver without glare, while acoustic timber fins along the VIP consultation alcove absorb ambient street noise and lend tactile warmth.',
      'Crucially, every structural partition, vault anchor, and concealed low-voltage conduit was coordinated in 3D before fabrication began, allowing the finished boutique to match the approved architectural render with near-zero site deviation.'
    ],
    category: 'Interior Design',
    coverImage: getImage('mmtc_finished_photo', 'MMTC-PAMP Boutique').src,
    author: 'Ms. Jagriti',
    authorRole: 'Director (Interior Designer)',
    readTime: '5 min read',
    publishedAt: '2026-11-18',
    featured: true,
  },
  {
    id: 'blog-bim-clash-detection',
    slug: 'how-bim-clash-detection-eliminates-site-rework',
    title: 'How BIM Clash Detection Eliminates Costly Site Rework in Turnkey Builds',
    excerpt:
      'Why coordinating HVAC ducts, structural beams, plumbing risers, and recessed ceiling coves in a federated BIM model saves weeks on site.',
    content: [
      'Traditional 2D CAD drafting leaves critical intersections to chance until contractors arrive on site—where a chilled-water duct collides with a structural drop beam or a recessed linear luminaire.',
      'At DESIGNIUM, our BIM workflow brings architectural, structural, and MEP services into a single coordinated 3D digital twin at LOD 300/350 before slab casting or partition framing commences.',
      'Automated hard-clash and soft-clearance checks identify spatial conflicts early, while model-driven quantity take-offs (BOQs) give project owners transparent cost certainty prior to tender award.',
      'For fast-track corporate fit-outs and multi-storey residential developments across Delhi NCR, BIM discipline routinely compresses execution timelines while preserving architectural ceiling heights and design intent.'
    ],
    category: 'BIM & Tech',
    coverImage: getImage('mmtc_plan_view', 'Coordinated Architectural BIM Plan').src,
    author: 'Ar. Sintu Kumar',
    authorRole: 'Senior Architect, BIM Expert',
    readTime: '6 min read',
    publishedAt: '2026-11-06',
    featured: false,
  },
  {
    id: 'blog-delhi-ncr-facades',
    slug: 'sculptural-facades-delhi-ncr-limestone-thermal-comfort',
    title: 'Sculptural Facades for Delhi NCR: Balancing Limestone, Glazing & Thermal Comfort',
    excerpt:
      'Designing contemporary builder-floor and villa elevations that stay cool in North Indian summers while glowing warmly at dusk.',
    content: [
      'An exterior elevation in Delhi NCR must perform against extreme seasonal amplitudes—45°C summer solar gain, monsoon driving rain, and crisp winter mornings.',
      'Rather than treating facades as flat decorative skins, our architectural language layers deep recessed balconies, vertical limestone or aluminum louvers, and thermally broken double glazing to cut direct solar heat gain.',
      'At dusk, concealed linear grazing fixtures wash fluted stone textures and timber-toned soffits in warm 2700K–3000K illumination, turning residential architecture into a calm evening landmark without harsh light spill.',
      'Every facade is tested through both daylight and dusk photometric renders alongside structural sub-frame detailing prior to site execution.'
    ],
    category: 'Architecture',
    coverImage: getImage('hero_dusk_residence', 'Luxury Residential Facade at Dusk').src,
    author: 'Ar. Kuldeep Raghav',
    authorRole: 'Principal Architect & Founder',
    readTime: '5 min read',
    publishedAt: '2026-10-24',
    featured: false,
  },
  {
    id: 'blog-biophilic-corporate-cafeterias',
    slug: 'transforming-corporate-cafeterias-into-biophilic-hubs',
    title: 'Transforming Utilitarian Corporate Cafeterias into Biophilic Collaboration Hubs',
    excerpt:
      'Lessons from renovating Jakson Green’s Noida dining floor into a restorative, multi-purpose workplace heart.',
    content: [
      'Corporate cafeterias are often treated as back-of-house afterthoughts—harsh fluorescent grids, echoing tiles, and rigid seating.',
      'During the renewal of Jakson Green’s headquarters in Noida, our brief was to turn an aging dining hall into an energizing space capable of hosting casual team huddles, town halls, and restorative lunch breaks.',
      'By introducing warm Scandinavian timber slats, circular acoustic pendant luminaires, zoned banquette seating, and biophilic greenery pockets, the revitalized space dramatically improved acoustic comfort and employee engagement.',
      'Thoughtful material durability—stain-resistant quartz counters, commercial-grade acoustic baffles, and cleanable matte laminates—ensures the space ages gracefully under heavy daily footfall.'
    ],
    category: 'Sustainability',
    coverImage: getImage('jakson_cafe_new_2', 'Jakson Green Renovated Cafeteria').src,
    author: 'Ms. Jagriti',
    authorRole: 'Director (Interior Designer)',
    readTime: '4 min read',
    publishedAt: '2026-10-10',
    featured: false,
  },
  {
    id: 'blog-six-stage-construction-discipline',
    slug: 'six-stage-civil-construction-discipline-survey-to-handover',
    title: 'From Total Station Survey to Turnkey Handover: The 6-Stage Construction Discipline',
    excerpt:
      'A transparent look at the field checkpoints that safeguard structural integrity, timeline adherence, and budget predictability.',
    content: [
      'Exceptional design only fulfills its promise when civil execution is governed by rigorous site engineering.',
      'Our six-stage construction protocol begins with digital total-station topographic validation and geotechnical investigation before a single foundation footing is excavated.',
      'Through substructure waterproofing, rebar cage lap-length inspections, brickwork plumb verification, facade weather-coating, and final MEP snagging, DESIGNIUM supervises every milestone on behalf of the client.',
      'By unifying design authorship and site supervision under one studio, owners avoid the classic blame cycle between consultants and contractors.'
    ],
    category: 'Construction',
    coverImage: getImage('construction_rebar', 'Structural Rebar Reinforcement').src,
    author: 'Mr. Manoj Raghav',
    authorRole: 'Co-Founder, Managing Director',
    readTime: '5 min read',
    publishedAt: '2026-09-28',
    featured: false,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-disciplines',
    category: 'Studio & Scope',
    question: 'What does DESIGNIUM mean by "Architecture, Interiors, Construction & BIM under one roof"?',
    answer:
      'Instead of hiring separate architectural consultants, interior stylists, BIM coordinators, and civil contractors who often clash on drawings and timelines, DESIGNIUM integrates all four disciplines under one Principal-led studio. One unified team handles concept design, 3D visualization, BIM clash-free working drawings, civil construction, and turnkey interior handover.',
  },
  {
    id: 'faq-locations',
    category: 'Service Regions',
    question: 'Do you work only in Delhi NCR or across India?',
    answer:
      'Our studio is headquartered in Delhi NCR (covering South Delhi, Gurugram, Noida, and Faridabad extensively), and we actively execute select commercial, retail, and institutional assignments across India—such as our flagship MMTC-PAMP retail boutique in Thane, Mumbai. Architectural, Interior, and BIM consultancy packages are delivered nationwide.',
  },
  {
    id: 'faq-turnkey-vs-design',
    category: 'Engagement Models',
    question: 'Can we hire DESIGNIUM only for Architecture / Interior Design, or only for Turnkey Execution?',
    answer:
      'Yes. We offer flexible engagement models: (1) Design & Working Drawing Consultancy (concept, 3D renders, GFC drawings & BOQs), (2) Standalone BIM Modeling & MEP Clash Coordination, or (3) Complete Design-Build Turnkey Execution where we manage materials, labor, site supervision, and final handover.',
  },
  {
    id: 'faq-calculator',
    category: 'Pricing & Budgets',
    question: 'How accurate is the Estimated Price Calculator on your website?',
    answer:
      'The calculator provides a realistic indicative budget range based on current Delhi NCR construction and interior fit-out market rates across Standard, Premium, and Ultra-Luxury finish specifications. Once you share your plot dimensions or floor plan during an initial consultation, we prepare an itemized Bill of Quantities (BOQ) tailored to your exact site conditions.',
  },
  {
    id: 'faq-timelines',
    category: 'Timelines',
    question: 'What are typical timelines for a luxury residence or corporate interior project?',
    answer:
      'Concept design and 3D visualization typically take 3–5 weeks depending on project scale. Turnkey corporate or luxury apartment interior fit-outs generally complete within 10–18 weeks, while ground-up residential or commercial civil construction ranges from 10–18 months with milestone tracking at every structural stage.',
  },
  {
    id: 'faq-bim',
    category: 'BIM Solutions',
    question: 'How does BIM coordination reduce construction cost and delays?',
    answer:
      'By building a clash-checked 3D digital model combining architecture, structure, HVAC, electrical, and plumbing prior to site work, we catch beam-duct collisions and conduit errors on screen rather than chiseling cured concrete on site. Model-linked BOQs also prevent unexpected material shortfalls and contractor variation claims.',
  },
  {
    id: 'faq-render-fidelity',
    category: 'Quality Assurance',
    question: 'Will the finished space actually look like the 3D renders?',
    answer:
      'Yes—execution fidelity is our signature benchmark. As shown in our MMTC-PAMP Boutique and Jakson Green comparisons, we specify real, locally procurable stones, veneers, acoustic panels, and lighting fixtures inside our 3D models and supervise millwork and site lighting personally so the completed build mirrors the approved render.',
  },
  {
    id: 'faq-start',
    category: 'Getting Started',
    question: 'How do we start a project with DESIGNIUM?',
    answer:
      'Click "Start a project" to submit your site location, approximate area, and requirements—or call/WhatsApp our studio directly. We schedule a discovery call or site visit with Principal Architect Ar. Kuldeep Raghav and our design directors to align on scope, schedule, and feasibility.',
  },
];

export const DEFAULT_CMS_DATA: CmsData = {
  imageOverrides: {},
  projectOverrides: {},
  projects: PROJECTS,
  pageMedia: [],
  team: DEFAULT_TEAM,
  reviews: DEFAULT_REVIEWS,
  blogs: DEFAULT_BLOGS,
  faqs: DEFAULT_FAQS,
  updatedAt: '2026-12-01T00:00:00.000Z',
};
