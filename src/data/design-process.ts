export interface DesignStep {
  step: string;
  stage: 'Stage I' | 'Stage II' | 'Stage III';
  stageLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface DesignScopePillar {
  id: string;
  stageBadge: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const DESIGN_WORKFLOW_STEPS: DesignStep[] = [
  {
    step: '01',
    stage: 'Stage I',
    stageLabel: 'Concept & Planning',
    title: 'Site Investigation & Design Brief',
    summary:
      'Every architectural and interior commission begins with thorough on-site investigation, dimensional verification, and collaborative client discovery.',
    deliverables: [
      'Site Investigation & Survey',
      'Spatial Feasibility Audit',
      'Operational & Lifestyle Brief',
      'Master Zoning Strategy'
    ]
  },
  {
    step: '02',
    stage: 'Stage I',
    stageLabel: 'Concept & Planning',
    title: 'Preliminary Concepts & Space Planning',
    summary:
      'Conceptual layouts, circulation diagrams, facade expressions, and initial 3D spatial renders that align aesthetics with functional clarity.',
    deliverables: [
      'Master & Space Planning',
      'Preliminary Concept Schemes',
      'Furniture & Fixture Zoning',
      '3D Spatial Visualizations'
    ]
  },
  {
    step: '03',
    stage: 'Stage II',
    stageLabel: 'Design Management',
    title: 'Materials, Lighting & Interior Styling',
    summary:
      'Selection of durable green building materials, bespoke joinery veneers, lighting illumination layers, brand graphics, and landscape elements.',
    deliverables: [
      'Material, Fitting & Fixture Curation',
      'Lighting & Illumination Systems',
      'Graphics, Logos & Spatial Signage',
      'Landscaping & Horticulture'
    ]
  },
  {
    step: '04',
    stage: 'Stage II',
    stageLabel: 'Design Management',
    title: 'Multidisciplinary Engineering & Working Drawings',
    summary:
      'Coordinated working drawings uniting architectural interiors with HVAC, acoustics, kitchen & laundry engineering, sanitary, power, and fire safety.',
    deliverables: [
      'Final Working & GFC Drawings',
      'HVAC, Electrical & Sanitary Integration',
      'Kitchen, Laundry & Acoustic Engineering',
      'Fire Alarm & Communication Systems'
    ]
  },
  {
    step: '05',
    stage: 'Stage II',
    stageLabel: 'Design Management',
    title: 'Specifications, BOQ & Tendering',
    summary:
      'Preparation of comprehensive bid documentation, realistic cost estimates, project timelines, and transparent comparative evaluation of contractor bids.',
    deliverables: [
      'Technical Specifications & BOQs',
      'Bid Documents & Tender Packs',
      'Comparative Analysis of Bids',
      'Cost Estimates & Project Schedules'
    ]
  },
  {
    step: '06',
    stage: 'Stage III',
    stageLabel: 'Supervision & Handover',
    title: 'Multi-Agency Coordination & Site Supervision',
    summary:
      'Owner-side project management coordinating specialist vendors, inspecting on-site quality, tracking critical schedules, and certifying contractor bills.',
    deliverables: [
      'Coordination of Specialized Agencies',
      'Work Inspection & Quality Approvals',
      'Time & Budget Overrun Control',
      'Certification for Contractor Payments'
    ]
  }
];

export const DESIGN_SCOPE_PILLARS: DesignScopePillar[] = [
  {
    id: 'interior-architecture',
    stageBadge: 'Architecture & Interiors',
    title: 'Interior Design, Finishes & Experience',
    subtitle:
      'End-to-end spatial styling crafted to enrich everyday work, retail, hospitality, and residential living.',
    items: [
      'Interior Designs & Space Planning',
      'Preliminary Concepts & Architectural Planning',
      'Selection of Materials, Fittings & Fixtures',
      'Lighting Systems & Architectural Illumination',
      'Graphics, Logos & Publicity Materials',
      'Landscaping & Horticulture Integration',
      'Facilities Planning & User Circulation'
    ]
  },
  {
    id: 'specialized-systems',
    stageBadge: 'Specialized Engineering',
    title: 'Technical Fit-Out & Building Services',
    subtitle:
      'Single-roof engineering coordination eliminating clashes between interiors and complex building utilities.',
    items: [
      'Kitchen Engineering & Installation',
      'Laundry Engineering & Installation',
      'Acoustics, Public Address & Audio Systems',
      'Heating, Ventilation, Air-Conditioning & Refrigeration',
      'Water Supply, Treatment, Sanitary & Sewage Works',
      'Power Generation, Transmission & Distribution',
      'Elevators, Escalators, Hoists, Telephone & Fire Protection'
    ]
  },
  {
    id: 'project-governance',
    stageBadge: 'Tendering & Supervision',
    title: 'Documentation, Procurement & Execution Control',
    subtitle:
      'Structured owner representation protecting build quality, timelines, and budget discipline from tender to handover.',
    items: [
      'Preparation of Final Working Drawings & Specifications',
      'Bid Documents & Comparative Analysis of Bids',
      'Cost Estimates, Budgeting & Project Time Schedules',
      'Administration of Contracts & Multi-Agency Coordination',
      'Time Schedule Monitoring & Critical Milestone Tracking',
      'On-Site Quality Inspection & Work Approvals',
      'Verification & Certification for Contractor Payments'
    ]
  }
];

export const DESIGN_DELIVERY_STAGES = [
  {
    stage: 'STAGE I',
    title: 'Concept, Planning & Documentation',
    description:
      'Conceptualizing, architectural planning, structural alignment, statutory documentation, tenders, and final working drawings.'
  },
  {
    stage: 'STAGE II',
    title: 'Design Management & Services Coordination',
    description:
      'Multidisciplinary engineering design management and seamless coordination across interiors, MEP, specialized fit-outs, and process documentation.'
  },
  {
    stage: 'STAGE III',
    title: 'Owner-Side Supervision & Control',
    description:
      'Complete supervision and quality, time, and cost control on behalf of the owner—delivering repeat-client trust with zero cost overruns.'
  }
];
