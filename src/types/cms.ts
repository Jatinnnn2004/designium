import type { ImageAsset, ProjectItem } from '@/data/projects';

export type SitePageKey = 'home' | 'design' | 'construction' | 'bim';

export interface ImageOverride {
  src: string;
  thumb?: string;
  alt?: string;
  caption?: string;
}

export interface ProjectOverride {
  heroImage?: ImageAsset;
  gallery?: ImageAsset[];
  beforeImage?: ImageAsset;
  afterImage?: ImageAsset;
}

export interface PageMediaItem {
  id: string;
  page: SitePageKey;
  mediaType: 'image' | 'video';
  url: string;
  title: string;
  caption: string;
  location?: string;
  category?: ProjectItem['category'];
  discipline?: 'Interior' | 'Exterior' | 'Both';
  createdAt: string;
}

export interface TeamMemberData {
  id: string;
  name: string;
  role: string;
  image: ImageAsset;
  bio: string;
  credentials: string[];
}

export interface ReviewItem {
  id: string;
  clientName: string;
  clientRole: string;
  projectTitle: string;
  location: string;
  rating: number;
  quote: string;
  avatarImage: string;
  projectImage: string;
  verified: boolean;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: 'Architecture' | 'Interior Design' | 'Construction' | 'BIM & Tech' | 'Sustainability';
  coverImage: string;
  author: string;
  authorRole: string;
  readTime: string;
  publishedAt: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CmsData {
  imageOverrides: Record<string, ImageOverride>;
  projectOverrides: Record<string, ProjectOverride>;
  projects: ProjectItem[];
  pageMedia: PageMediaItem[];
  team: TeamMemberData[];
  reviews: ReviewItem[];
  blogs: BlogPost[];
  faqs: FaqItem[];
  updatedAt: string;
}
