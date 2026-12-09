import fs from 'fs';
import path from 'path';
import { DEFAULT_CMS_DATA } from '@/data/cms-defaults';
import { PROJECTS } from '@/data/projects';
import type { CmsData } from '@/types/cms';

const REPO_CMS_DATA_PATH = path.join(process.cwd(), 'src', 'data', 'cms-data.json');

export function getPersistentStorageRoot(): string | null {
  const envDir = process.env.CMS_STORAGE_DIR?.trim();
  if (!envDir) return null;
  return path.resolve(envDir);
}

export function getCmsDataPath(): string {
  const storageRoot = getPersistentStorageRoot();
  if (storageRoot) {
    return path.join(storageRoot, 'cms-data.json');
  }
  return REPO_CMS_DATA_PATH;
}

export function getUploadsRoot(): string {
  const storageRoot = getPersistentStorageRoot();
  if (storageRoot) {
    return path.join(storageRoot, 'uploads');
  }
  return path.join(process.cwd(), 'public', 'uploads');
}

function parseCmsJson(raw: string): CmsData {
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
}

export function readCmsData(): CmsData {
  const targetPath = getCmsDataPath();
  try {
    if (!fs.existsSync(targetPath)) {
      // Seed from committed repo cms-data.json if available (e.g. first run with CMS_STORAGE_DIR)
      let seedData = DEFAULT_CMS_DATA;
      if (targetPath !== REPO_CMS_DATA_PATH && fs.existsSync(REPO_CMS_DATA_PATH)) {
        try {
          seedData = parseCmsJson(fs.readFileSync(REPO_CMS_DATA_PATH, 'utf-8'));
        } catch {
          seedData = DEFAULT_CMS_DATA;
        }
      }
      writeCmsData(seedData);
      return seedData;
    }
    const raw = fs.readFileSync(targetPath, 'utf-8');
    return parseCmsJson(raw);
  } catch (err) {
    console.error('Failed to read cms-data.json, falling back to defaults:', err);
    return DEFAULT_CMS_DATA;
  }
}

export function writeCmsData(data: CmsData): CmsData {
  const targetPath = getCmsDataPath();
  const dir = path.dirname(targetPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const nextData: CmsData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(targetPath, JSON.stringify(nextData, null, 2), 'utf-8');
  return nextData;
}
