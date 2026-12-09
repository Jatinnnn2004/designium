import {
  CONSTRUCTION_TIMELINE,
  FITOUT_EXECUTION_ITEMS,
  PROJECTS,
  getImage,
  type ImageAsset,
  type ProjectItem,
} from '@/data/projects';
import { DEFAULT_TEAM } from '@/data/cms-defaults';
import type { CmsData, SitePageKey, TeamMemberData } from '@/types/cms';

export function isDynamicImageSrc(src?: string): boolean {
  if (!src) return false;
  return (
    src.startsWith('/api/') ||
    src.startsWith('/uploads/') ||
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:')
  );
}

export function resolveImageWithCms(
  cms: CmsData | null | undefined,
  key: string,
  alt: string,
  caption?: string
): ImageAsset {
  const base = getImage(key, alt, caption);
  const override = cms?.imageOverrides?.[key];
  if (!override || !override.src) {
    return base;
  }
  return {
    ...base,
    src: override.src,
    thumb: override.thumb || override.src,
    alt: override.alt || base.alt,
    caption: override.caption !== undefined ? override.caption : base.caption,
  };
}

export function mergeProjectsWithCms(cms: CmsData | null | undefined): ProjectItem[] {
  const baseList = Array.isArray(cms?.projects) ? cms.projects : PROJECTS;

  return baseList.map((project) => {
    const override = cms?.projectOverrides?.[project.id];
    const heroImage = override?.heroImage?.src
      ? {
          ...project.heroImage,
          ...override.heroImage,
          thumb: override.heroImage.thumb || override.heroImage.src,
        }
      : project.heroImage;

    const gallery =
      override?.gallery && override.gallery.length > 0
        ? override.gallery.map((img, i) => ({
            ...(project.gallery[i] || project.heroImage),
            ...img,
            thumb: img.thumb || img.src,
          }))
        : project.gallery;

    const sliderComparison = project.sliderComparison
      ? {
          ...project.sliderComparison,
          beforeImage: override?.beforeImage?.src
            ? {
                ...project.sliderComparison.beforeImage,
                ...override.beforeImage,
                thumb: override.beforeImage.thumb || override.beforeImage.src,
              }
            : project.sliderComparison.beforeImage,
          afterImage: override?.afterImage?.src
            ? {
                ...project.sliderComparison.afterImage,
                ...override.afterImage,
                thumb: override.afterImage.thumb || override.afterImage.src,
              }
            : project.sliderComparison.afterImage,
        }
      : undefined;

    return {
      ...project,
      heroImage,
      gallery,
      sliderComparison,
    };
  });
}

export function getTeamWithCms(cms: CmsData | null | undefined): TeamMemberData[] {
  if (!cms?.team || cms.team.length === 0) {
    return DEFAULT_TEAM;
  }
  return cms.team.map((member) => ({
    ...member,
    image: {
      ...member.image,
      thumb: member.image.thumb || member.image.src,
    },
  }));
}

export interface SiteImageSlot {
  key: string;
  label: string;
  page: SitePageKey;
  section: string;
  defaultAlt: string;
}

export const SITE_IMAGE_SLOTS: SiteImageSlot[] = [
  {
    key: 'hero_dusk_residence',
    label: 'Home Hero & Dusk Showcase',
    page: 'home',
    section: 'Hero & Showcase',
    defaultAlt: 'DESIGNIUM Dusk Residential Elevation Architectural Render',
  },
  {
    key: 'gurugram_living_render',
    label: 'Design vs Site: Gurugram Living Render',
    page: 'design',
    section: 'Design vs Site Progress',
    defaultAlt: 'Living Room 3D Render',
  },
  {
    key: 'gurugram_dining_render',
    label: 'Design vs Site: Gurugram Dining Render',
    page: 'design',
    section: 'Design vs Site Progress',
    defaultAlt: 'Dining Suite 3D Render',
  },
  {
    key: 'gurugram_site_progress_3',
    label: 'Design vs Site: Gurugram Site Progress',
    page: 'design',
    section: 'Design vs Site Progress',
    defaultAlt: 'On-site masonry and electrical conduits',
  },
  {
    key: 'dibber_exterior_render',
    label: 'Design vs Site: Dibber Exterior Render',
    page: 'design',
    section: 'Design vs Site Progress',
    defaultAlt: 'Dibber exterior facade 3D render',
  },
  {
    key: 'dibber_reception_render',
    label: 'Design vs Site: Dibber Reception Render',
    page: 'design',
    section: 'Design vs Site Progress',
    defaultAlt: 'Dibber reception 3D render',
  },
  {
    key: 'elevation_facade_2_dusk',
    label: 'Construction Page Hero Elevation',
    page: 'construction',
    section: 'Construction Hero',
    defaultAlt: 'DESIGNIUM Contemporary Multi-Storey Residential Facade Architecture',
  },
  {
    key: 'elevation_dusk',
    label: 'Residential Elevation Card 1 (Dusk)',
    page: 'construction',
    section: 'Residential Elevations',
    defaultAlt: 'Residential elevation dusk view',
  },
  {
    key: 'elevation_day',
    label: 'Residential Elevation Card 2 (Daylight)',
    page: 'construction',
    section: 'Residential Elevations',
    defaultAlt: 'Residential elevation daylight study',
  },
  {
    key: 'elevation_modern_3',
    label: 'Residential Elevation Card 3 (Multi-Dwelling)',
    page: 'construction',
    section: 'Residential Elevations',
    defaultAlt: 'Contemporary multi-unit residential elevation',
  },
  {
    key: 'city_tower_facade',
    label: 'City Tower Commercial Main Render',
    page: 'construction',
    section: 'Commercial Construction',
    defaultAlt: 'City Tower Commercial Building Facade Render',
  },
  {
    key: 'city_tower_site_1',
    label: 'City Tower Site Progress 1',
    page: 'construction',
    section: 'Commercial Construction',
    defaultAlt: 'City Tower superstructure under construction',
  },
  {
    key: 'city_tower_site_3',
    label: 'City Tower Site Progress 2',
    page: 'construction',
    section: 'Commercial Construction',
    defaultAlt: 'Ground podium column casting and shuttering',
  },
  {
    key: 'survey_total_station_1',
    label: 'Timeline Stage 01 & Total Station Survey 1',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Digital Total Station Survey Sector-105 Noida',
  },
  {
    key: 'survey_total_station_2',
    label: 'Total Station Survey 2',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Survey leveling instruments and plot validation',
  },
  {
    key: 'construction_foundation',
    label: 'Timeline Stage 02 & Phase 03: Foundation',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Foundation Excavation & Shuttering',
  },
  {
    key: 'construction_rebar',
    label: 'Timeline Stage 03: Rebar Reinforcement',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Rebar Reinforcement & Column Cage Tying',
  },
  {
    key: 'construction_brickwork',
    label: 'Timeline Stage 04: Brick Masonry',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Multi-Storey Brickwork & Superstructure Framework',
  },
  {
    key: 'construction_facade_finishing',
    label: 'Timeline Stage 05: Facade Finishing',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Facade Construction & Finishing',
  },
  {
    key: 'construction_handover_render',
    label: 'Timeline Stage 06: Turnkey Handover',
    page: 'construction',
    section: 'Survey & 6-Stage Timeline',
    defaultAlt: 'Turnkey Handover Architectural Design Render',
  },
  {
    key: 'construction_hoarding',
    label: 'Site Hoarding / Execution Banner',
    page: 'construction',
    section: 'Commercial Construction',
    defaultAlt: 'Raghav Infratech Project Site Hoarding',
  },
  {
    key: 'jakson_built_1',
    label: 'Fit-Out: Jakson Built Lounge',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Jakson Green Completed Executive Lounge Execution',
  },
  {
    key: 'jakson_built_2',
    label: 'Fit-Out: Jakson Boardroom / Spine',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Jakson Green Corporate Boardroom Finished Fit-Out',
  },
  {
    key: 'jakson_construction_1',
    label: 'Fit-Out: Jakson Ceiling & Ducting',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Jakson site execution: ceiling framing and ducting',
  },
  {
    key: 'jakson_construction_2',
    label: 'Fit-Out: Jakson Cafeteria Site',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Jakson cafeteria under active flooring installation',
  },
  {
    key: 'dibber_site_1',
    label: 'Fit-Out & Design: Dibber Civil Construction',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Dibber site: boundary wall, structural frame, and exterior plaster',
  },
  {
    key: 'dibber_site_2',
    label: 'Fit-Out: Dibber Drywall Assembly',
    page: 'construction',
    section: 'Turnkey Fit-Outs',
    defaultAlt: 'Dibber interior partition framing and drywall assembly',
  },
  {
    key: 'phase_01_land',
    label: '12-Phase Construction: 01 Land & Site Prep',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Land Selection and Site Preparation',
  },
  {
    key: 'phase_02_planning',
    label: '12-Phase Construction: 02 Architectural Planning',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Architectural Floor Plans and Working Drawings',
  },
  {
    key: 'phase_04_plinth',
    label: '12-Phase Construction: 04 Plinth Work & DPC',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Plinth Beam and DPC Construction',
  },
  {
    key: 'phase_05_structure',
    label: '12-Phase Construction: 05 Structural Framework',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'RCC Columns, Beams and Slab Framework',
  },
  {
    key: 'phase_06_brickwork',
    label: '12-Phase Construction: 06 Brickwork & Masonry',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Brickwork and Partition Wall Construction',
  },
  {
    key: 'phase_07_mep',
    label: '12-Phase Construction: 07 Electrical & Plumbing',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Concealed Electrical Conduits and Plumbing Rough-in',
  },
  {
    key: 'phase_08_plastering',
    label: '12-Phase Construction: 08 Plastering & Waterproofing',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Internal External Plastering and Waterproofing',
  },
  {
    key: 'phase_09_flooring',
    label: '12-Phase Construction: 09 Flooring & Tiling',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Tile and Marble Flooring Installation',
  },
  {
    key: 'phase_10_doors',
    label: '12-Phase Construction: 10 Doors, Windows & Fittings',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Doors, Windows, Railings and Sanitary Fittings',
  },
  {
    key: 'phase_11_painting',
    label: '12-Phase Construction: 11 Painting & Finishing',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Putty, Painting, False Ceiling and Millwork',
  },
  {
    key: 'phase_12_handover',
    label: '12-Phase Construction: 12 Final Inspection & Handover',
    page: 'construction',
    section: '12-Phase Construction',
    defaultAlt: 'Completed Building Inspection and Final Handover',
  },
  {
    key: 'mmtc_plan_view',
    label: 'BIM Solutions 2D Plan View',
    page: 'bim',
    section: 'BIM Solutions',
    defaultAlt: 'MMTC-PAMP Coordinated Architectural Plan View and Spatial Flow',
  },
  {
    key: 'dibber_site_3',
    label: 'BIM Coordinated MEP Site Layout',
    page: 'bim',
    section: 'BIM Solutions',
    defaultAlt: 'Coordinated Ceiling Mechanical and Electrical Conduit Layout on Site',
  },
];

export function mergeTimelineWithCms(cms: CmsData | null | undefined) {
  const keys = [
    'survey_total_station_1',
    'construction_foundation',
    'construction_rebar',
    'construction_brickwork',
    'construction_facade_finishing',
    'construction_handover_render',
  ];
  return CONSTRUCTION_TIMELINE.map((step, idx) => {
    const key = keys[idx];
    return {
      ...step,
      image: key ? resolveImageWithCms(cms, key, step.image.alt, step.image.caption) : step.image,
    };
  });
}

export function mergeFitoutItemsWithCms(cms: CmsData | null | undefined) {
  const imageKeysByItem: Record<string, string[]> = {
    'jakson-fitout': ['jakson_built_1', 'jakson_built_2', 'jakson_construction_1', 'jakson_construction_2'],
    'dibber-fitout': ['dibber_site_1', 'dibber_site_2', 'dibber_site_3'],
    'shair-house-fitout': ['gurugram_site_progress_3'],
  };

  return FITOUT_EXECUTION_ITEMS.map((item) => {
    const keys = imageKeysByItem[item.id] || [];
    return {
      ...item,
      images: item.images.map((img, idx) => {
        const key = keys[idx];
        return key ? resolveImageWithCms(cms, key, img.alt, img.caption) : img;
      }),
    };
  });
}
