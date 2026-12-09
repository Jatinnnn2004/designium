import fs from 'fs';
import path from 'path';
import { DEFAULT_CMS_DATA } from '@/data/cms-defaults';
import { PROJECTS } from '@/data/projects';
import type { CmsData } from '@/types/cms';

const CMS_DATA_PATH = path.join(process.cwd(), 'src', 'data', 'cms-data.json');

export function readCmsData(): CmsData {
  try {
    if (!fs.existsSync(CMS_DATA_PATH)) {
      writeCmsData(DEFAULT_CMS_DATA);
      return DEFAULT_CMS_DATA;
    }
    const raw = fs.readFileSync(CMS_DATA_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CmsData>;
    return {
      imageOverrides: parsed.imageOverrides ?? DEFAULT_CMS_DATA.imageOverrides,
      projectOverrides: parsed.projectOverrides ?? DEFAULT_CMS_DATA.projectOverrides,
      projects: Array.isArray(parsed.projects) ? parsed.projects : PROJECTS,
      pageMedia: Array.isArray(parsed.pageMedia) ? parsed.pageMedia : [],
      team: Array.isArray(parsed.team) && parsed.team.length > 0 ? parsed.team : DEFAULT_CMS_DATA.team,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_CMS_DATA.reviews,
      blogs: Array.isArray(parsed.blogs) ? parsed.blogs : DEFAULT_CMS_DATA.blogs,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : DEFAULT_CMS_DATA.faqs,
      updatedAt: parsed.updatedAt || DEFAULT_CMS_DATA.updatedAt,
    };
  } catch (err) {
    console.error('Failed to read cms-data.json, falling back to defaults:', err);
    return DEFAULT_CMS_DATA;
  }
}

export function writeCmsData(data: CmsData): CmsData {
  const dir = path.dirname(CMS_DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const nextData: CmsData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(CMS_DATA_PATH, JSON.stringify(nextData, null, 2), 'utf-8');
  return nextData;
}
