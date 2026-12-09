# DESIGNIUM — Architecture | Interior Design | Construction | BIM
### Premium Marketing Web Application & Digital Studio

A luxury, editorial-grade multi-page marketing platform built for **DESIGNIUM**, a Delhi NCR-based multidisciplinary firm delivering high-end Architecture, Interior Design, Civil Construction, and BIM Solutions.

---

## 1. Quick Start & Setup

### Prerequisites
* **Node.js**: v18.18+ (tested on Node v22.14.0)
* **npm**: v9+ (tested on npm 11.2.0)
* **Python** (for source asset and brand logo generation): Python 3.10+ with `pillow`, `pymupdf`, and `matplotlib`

### Installation & Local Run
```bash
# 1. Install project dependencies (including Zod validation engine)
npm install

# 2. Run local development server
npm run dev

# 3. Open browser at:
http://localhost:3000 (or http://localhost:3001 if port 3000 is occupied)

# 4. Production build validation
npm run build
npm run start
```

---

## 2. Environment Variables (`.env`)

Create a `.env.local` file from `.env.example`:

```bash
cp .env.example .env.local
```

| Variable | Description | Default / Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base canonical domain for SEO & OpenGraph | `https://designium.in` |
| `SMTP_HOST` | Hostname of SMTP mailer | `smtp.gmail.com` |
| `SMTP_PORT` | Port for SMTP mailer | `587` |
| `SMTP_USER` | SMTP username | `Connect@Designium.in` |
| `SMTP_PASS` | App password or SMTP secret | `[SECURE_PASSWORD]` |
| `SMTP_TO` | Target recipient for incoming client briefs | `Connect@Designium.in` |
| `ENQUIRY_WEBHOOK_URL` | Optional webhook endpoint (Google Sheets / CRM) | `https://script.google.com/...` |

> **Note on Enquiry Submissions**: If SMTP credentials are not configured, client form submissions and price calculator estimates are safely persisted to `src/data/enquiries.json` with unique timestamped UUIDs.

---

## 3. Site Architecture & Pages

1. **Permanent 301 Redirects (`next.config.ts`)**:
   * `/real-estate` -> `/construction` (Permanent 301)
   * `/consultancy` -> `/bim-solutions` (Permanent 301)

2. **Home (`/`)**:
   * **Hero Concept**: Cinematic full-viewport dusk residential elevation render with new hero tagline: *"Architecture • Interiors • Construction • BIM"*, headline, and dual CTAs (*Start a project* / *View our work*).
   * **Editorial Manifesto**: Grounded in the practice profile text, highlighting Ar. Kuldeep Raghav's leadership and technical versatility.
   * **Four Service Cards**:
     1. *Interior Design* (`/design`)
     2. *Exterior & Architecture* (`/design?filter=exterior`)
     3. *Construction* (`/construction`)
     4. *BIM Solutions* (`/bim-solutions`)
   * **Estimated Price Calculator (`#estimate`)**: Multi-step interactive estimator (7 steps + result screen + ungated lead capture form).
   * **Featured Projects**: Hover cards with metadata and full-screen lightbox modal.
   * **Render vs. Execution Slider**: MMTC-PAMP Gold Retail boutique in Thane.
   * **Verified Stats Counter**: 4 Core Disciplines, 2+ Yrs Principal Practice, 100% Turnkey Handover, 15+ Specialists.
   * **Client Marquee & Editorial Footer**.

3. **Construction (`/construction`)** *(Replaces `/real-estate`)*:
   * **Hero**: Residential elevation showcase with civil execution focus.
   * **Residential Buildings**: Builder floor day & dusk architectural perspectives with louver and fenestration detailing.
   * **Commercial Buildings**: City Tower corporate hub double-glazed facade beside under-construction site photos.
   * **Construction Progress Timeline**: 6-step visual sequence from Sector-105 survey to excavation, rebar, brickwork, finishing, and Handover (labelled *"Design render"*).
   * **Interior Fit-Out Execution**: Active on-site photography across Jakson Green corporate headquarters, Dibber International Preschool, and Shair House (Experion Windchants, Gurugram).
   * **Our Process**: 3-Stage framework (Planning & Working Drawings -> Design Management & Coordination -> Site Supervision & Execution).
   * **Quality, Time & Cost Management**: Three governance pillars ensuring zero-defect delivery.
   * **Site Surveying & Soil Leveling**: Digital Total Station investigation in Sector-105, Noida.
   * **Civil Execution Partner**: Raghav Infratech section marked `[CONFIRM RELATIONSHIP WITH CLIENT]`.

4. **BIM Solutions (`/bim-solutions`)** *(New route)*:
   * **Service Breakdown**: 3D BIM modelling, architectural/structural/MEP coordination, clash detection & resolution, quantity take-offs & BOQ, construction drawings, and as-built models. Marked `[CONFIRM SERVICES WITH CLIENT]`.
   * **Technical Showcase**: Coordinated MMTC-PAMP plan-view render and technical drawings from the practice archive.
   * **Practice Leadership**: "Led by Ar. Sintu Kumar" block (Senior Architect, BIM Expert) with verified profile photo and credentials from the PDF.
   * **Direct CTA**: Links to `/contact?service=BIM%20Solutions` pre-selecting BIM Solutions.

5. **Design (`/design`)**:
   * **Dual Filter Tabs**: `Interior Design` | `Exterior / Architecture`.
   * **Typology Filters**: Corporate, Luxury Residential, Retail, Hospitality, Fitness, Educational, Residential Facades.
   * **Interactive Comparison Sliders**: MMTC-PAMP retail store and Jakson Green cafeteria transformation.
   * **Full-screen Lightbox**: Arrow keys, touch swipe, Esc key dismissal, and thumbnail strip.

6. **About (`/about`)**:
   * **Studio Narrative & Green Building Ethos**.
   * **Core Leadership Team** (Extracted photos from PDF Page 4): Ar. Kuldeep Raghav, Mr. Manoj Raghav, Ms. Jagriti, Mr. Sandeep Vajpayee, Ar. Sintu Kumar, Mr. Lal Mohd.
   * **Allied Consultants**: Structural (Sanrachna Solution LLP), Surveying (Dhruv Consultant), Technical (Envoler Innovations).

7. **Contact (`/contact`)**:
   * **Service Dropdown**: Interior Design | Exterior & Architecture | Construction | BIM Solutions | Other.
   * **Pre-selection**: Automatically selects appropriate discipline from query parameter (e.g. `?service=BIM Solutions`).
   * **Direct Channels**: Studio phone lines (+91 83838 48430, +91 95555 50050), direct email (`Connect@Designium.in`), and floating WhatsApp concierge.

---

## 4. Real Brand Logo Implementation

In accordance with requirement 6, the circular placeholder icon has been completely removed and replaced with the authentic DESIGNIUM identity extracted directly from the practice profile PDF at 600 DPI:

1. **Logo Geometry**: Stylized double-arc "D" mark with the "esignium" wordmark.
2. **Variants Produced (`/public/images/brand/`)**:
   * `logo-light.webp` / `logo-light.png`: Light/off-white variant for use over the dark hero.
   * `logo-dark.webp` / `logo-dark.png`: Dark chocolate variant for the scrolled/solid header and light pages.
   * `logo-d-mark-light.webp` / `logo-d-mark-dark.webp`: Isolated D mark for mobile header, favicons, and loading intro.
   * `logo-d-mark.svg` / `logo.svg`: Ultra-clean vector SVG implementations.
   * `favicon.ico` & `apple-touch-icon.png`: Derived from the authentic D mark.
3. **Animated Loading Intro (`src/components/LoadingIntro.tsx`)**:
   * Renders on initial session mount.
   * Animates the authentic double-arc D drawing in with stroke keyframes.
   * Respects `@media (prefers-reduced-motion: reduce)`.

---

## 5. Estimated Price Calculator (`src/data/pricing.js`)

The price calculator (`src/components/PriceCalculator.tsx`) provides an indicative budget estimation range (-15% to +15%) in Indian currency formatting (Lakhs / Crores).

### Configuration (`src/data/pricing.js`)
All commercial rates, coefficients, and multipliers live in **one single file**: `src/data/pricing.js`.

> [!WARNING]
> **ACTION REQUIRED FOR CLIENT CONFIRMATION**:
> All numbers currently inside `src/data/pricing.js` are provisional **PLACEHOLDER benchmarks** formulated for Delhi NCR market rates. They **MUST NOT** be presented to clients as binding commercial quotes until explicitly approved by Ar. Kuldeep Raghav.

```javascript
// Sample rates from src/data/pricing.js (PLACEHOLDER - CONFIRM WITH CLIENT)
baseRatesPerSqFt: {
  interior_design: { standard: 1400, premium: 2400, luxury: 3900 },
  exterior_architecture: { standard: 85, premium: 165, luxury: 290 },
  construction: { standard: 1850, premium: 2750, luxury: 4200 },
  bim_solutions: { standard: 35, premium: 65, luxury: 110 }
}
```

---

## 6. Action Items & Placeholders Awaiting Client Confirmation

The following elements are marked with clear client action flags throughout the codebase:

1. **Calculator Rates & Multipliers (`src/data/pricing.js`)**:
   * Base rates per sq ft for Interior Design, Exterior & Architecture, Construction, and BIM Solutions.
   * Multipliers for property types (residential, corporate, retail, fitness).
   * Scope multipliers (design only vs turnkey execution vs BIM coordination).
   * Location factor (Delhi NCR vs outstation India).
2. **BIM Solutions Scope (`/bim-solutions`)**:
   * Service descriptions for 3D BIM modelling, MEP clash detection, BOQ takeoff, and as-built models marked `[CONFIRM SERVICES WITH CLIENT]`.
3. **Raghav Infratech Partnership (`/construction`)**:
   * Corporate relationship and equipment sharing agreement marked `[CONFIRM RELATIONSHIP WITH CLIENT]`.
4. **Physical Studio Address (`src/data/projects.ts` & `/contact`)**:
   * Full registered postal address for Delhi NCR studio marked `[CONFIRM EXACT POSTAL ADDRESS WITH CLIENT]`.
5. **Social Media Handles (`src/components/Footer.tsx` & `/contact`)**:
   * Official Instagram, LinkedIn, Facebook, and YouTube links marked `[CONFIRM SOCIAL HANDLES WITH CLIENT]`.
6. **Client Logos (`src/components/Footer.tsx`)**:
   * Client marquee currently uses authentic typographical wordmarks for Jakson, Dibber, and MMTC-PAMP. Formal client logo assets pending written trademark release.
