'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { ImageAsset, ProjectItem } from '@/data/projects';
import type { BlogPost, CmsData, FaqItem, PageMediaItem, ReviewItem, TeamMemberData } from '@/types/cms';
import {
  getTeamWithCms,
  mergeFitoutItemsWithCms,
  mergeProjectsWithCms,
  mergeTimelineWithCms,
  resolveImageWithCms,
} from '@/lib/cms-merge';

interface CmsContextValue {
  cms: CmsData;
  projects: ProjectItem[];
  pageMedia: PageMediaItem[];
  team: TeamMemberData[];
  timeline: ReturnType<typeof mergeTimelineWithCms>;
  fitouts: ReturnType<typeof mergeFitoutItemsWithCms>;
  reviews: ReviewItem[];
  blogs: BlogPost[];
  faqs: FaqItem[];
  resolveImage: (key: string, alt: string, caption?: string) => ImageAsset;
  refreshCms: () => Promise<void>;
  setCmsDirect: (next: CmsData) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({
  initialData,
  children,
}: {
  initialData: CmsData;
  children: React.ReactNode;
}) {
  const [clientCms, setClientCms] = useState<CmsData | null>(null);

  const cms = useMemo(() => {
    if (!clientCms) return initialData;
    return clientCms.updatedAt >= initialData.updatedAt ? clientCms : initialData;
  }, [clientCms, initialData]);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as CmsData;
        setClientCms(data);
      }
    } catch (err) {
      console.error('Failed to refresh CMS data:', err);
    }
  }, []);

  const resolveImage = useCallback(
    (key: string, alt: string, caption?: string) => resolveImageWithCms(cms, key, alt, caption),
    [cms]
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      cms,
      projects: mergeProjectsWithCms(cms),
      pageMedia: cms.pageMedia || [],
      team: getTeamWithCms(cms),
      timeline: mergeTimelineWithCms(cms),
      fitouts: mergeFitoutItemsWithCms(cms),
      reviews: cms.reviews,
      blogs: cms.blogs,
      faqs: cms.faqs,
      resolveImage,
      refreshCms,
      setCmsDirect: setClientCms,
    }),
    [cms, resolveImage, refreshCms]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}
