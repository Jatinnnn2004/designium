'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCms } from '@/components/CmsProvider';
import { PROJECTS, getImage, type ImageAsset, type ProjectItem } from '@/data/projects';
import { SITE_IMAGE_SLOTS } from '@/lib/cms-merge';
import ImageUploadControl from '@/components/admin/ImageUploadControl';
import type {
  BlogPost,
  CmsData,
  FaqItem,
  PageMediaItem,
  ReviewItem,
  SitePageKey,
  TeamMemberData,
} from '@/types/cms';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Film,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquareQuote,
  Phone,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  Users,
} from 'lucide-react';

type AdminTab = 'work' | 'page_media' | 'team' | 'reviews' | 'blog' | 'faq' | 'enquiries';

interface EnquiryLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget?: string;
  message: string;
  emailSent?: boolean;
  createdAt: string;
}
type WorkSubView = 'projects' | 'slots';
type PageFilter = 'all' | SitePageKey;

const PAGE_LABELS: Record<PageFilter, string> = {
  all: 'All Pages',
  home: 'Home Page',
  design: 'Design Page',
  construction: 'Construction Page',
  bim: 'BIM Solutions Page',
};

const PROJECT_CATEGORIES: ProjectItem['category'][] = [
  'Corporate',
  'Luxury Residential',
  'Retail',
  'Hospitality',
  'Fitness',
  'Educational',
  'Commercial Architecture',
  'Residential Facades',
];

const PROJECT_DISCIPLINES: ProjectItem['discipline'][] = [
  'Interior',
  'Exterior',
  'Both',
  'Construction',
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const router = useRouter();
  const { cms, projects, setCmsDirect } = useCms();

  const [draftState, setDraftState] = useState<CmsData | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('work');
  const [workSubView, setWorkSubView] = useState<WorkSubView>('projects');
  const [projectPageFilter, setProjectPageFilter] = useState<'all' | 'featured' | 'design' | 'construction'>('all');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState<'All' | ProjectItem['category']>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || PROJECTS[0]?.id || '');

  // Page-by-page + Category filter for Existing Page Slots & Uploaded Page Photos/Videos
  const [slotPageFilter, setSlotPageFilter] = useState<PageFilter>('all');
  const [mediaPageFilter, setMediaPageFilter] = useState<PageFilter>('design');
  const [mediaCategoryFilter, setMediaCategoryFilter] = useState<'All' | ProjectItem['category']>('All');
  const [mediaDisciplineFilter, setMediaDisciplineFilter] = useState<'All' | 'Interior' | 'Exterior'>('All');

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const draft = hasUnsavedChanges && draftState ? draftState : cms;
  const draftProjects = useMemo(
    () => (Array.isArray(draft.projects) ? draft.projects : PROJECTS),
    [draft.projects]
  );
  const draftPageMedia = useMemo(
    () => (Array.isArray(draft.pageMedia) ? draft.pageMedia : []),
    [draft.pageMedia]
  );

  // Optional password gate
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryLead[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/contact', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      }
    } catch {
      // Ignore network hiccup on enquiries fetch
    } finally {
      setLoadingEnquiries(false);
    }
  };

  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    fetch('/api/contact', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      })
      .catch(() => {
        // Ignore network hiccup on initial enquiries fetch
      });
    return () => {
      active = false;
    };
  }, [authenticated]);

  const handleDeleteEnquiry = async (id: string) => {
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      }
    } catch {
      // Ignore delete failure
    }
  };

  const persistCms = async (nextData: CmsData, message = 'Changes saved to live site') => {
    setSaving(true);
    setErrorMessage(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextData),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Failed to save changes');
      }
      setDraftState(result.data);
      setCmsDirect(result.data);
      setHasUnsavedChanges(false);
      setSaveMessage(message);
      router.refresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleResetSection = async (section: keyof CmsData | 'all', label: string) => {
    setSaving(true);
    setErrorMessage(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetSection: section }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Reset failed');
      }
      setDraftState(result.data);
      setCmsDirect(result.data);
      setHasUnsavedChanges(false);
      setSaveMessage(`${label} reset to defaults`);
      router.refresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setSaving(false);
    }
  };

  const updateDraft = (updater: (prev: CmsData) => CmsData) => {
    setDraftState((prev) => updater(prev ?? cms));
    setHasUnsavedChanges(true);
    setSaveMessage(null);
  };

  // Filtered projects for sidebar
  const filteredProjects = useMemo(() => {
    return draftProjects.filter((p) => {
      if (projectCategoryFilter !== 'All' && p.category !== projectCategoryFilter) {
        return false;
      }
      if (projectPageFilter === 'featured') return p.featured;
      if (projectPageFilter === 'design') {
        return p.discipline === 'Interior' || p.discipline === 'Exterior' || p.discipline === 'Both';
      }
      if (projectPageFilter === 'construction') {
        return (
          p.discipline === 'Construction' ||
          p.discipline === 'Exterior' ||
          p.discipline === 'Both' ||
          p.id === 'city-tower' ||
          p.id === 'residential-elevations'
        );
      }
      return true;
    });
  }, [draftProjects, projectPageFilter, projectCategoryFilter]);

  const activeProject = useMemo(() => {
    return (
      draftProjects.find((p) => p.id === selectedProjectId) ||
      filteredProjects[0] ||
      draftProjects[0] ||
      null
    );
  }, [draftProjects, filteredProjects, selectedProjectId]);

  const updateActiveProject = (updater: (proj: ProjectItem) => ProjectItem) => {
    if (!activeProject) return;
    updateDraft((prev) => ({
      ...prev,
      projects: (prev.projects || PROJECTS).map((p) =>
        p.id === activeProject.id ? updater(p) : p
      ),
    }));
  };

  const handleAddProject = () => {
    const id = `project-${Date.now()}`;
    const defaultAsset = getImage('hero_dusk_residence', 'New Designium Project');
    const initialCategory: ProjectItem['category'] =
      projectCategoryFilter !== 'All' ? projectCategoryFilter : 'Luxury Residential';
    const initialDiscipline: ProjectItem['discipline'] =
      projectPageFilter === 'construction' ? 'Construction' : 'Interior';
    const newProject: ProjectItem = {
      id,
      slug: id,
      title: `New ${initialCategory} Project`,
      clientSubtitle: 'Client / Typology Subtitle',
      location: 'Delhi NCR',
      category: initialCategory,
      discipline: initialDiscipline,
      description: 'Describe the architectural vision, spatial planning, materials, and execution details.',
      scope: ['Architecture & Consultancy', 'Interior Design', 'Turnkey Execution'],
      featured: projectPageFilter === 'featured',
      heroImage: { ...defaultAsset, alt: 'New Architectural Project' },
      gallery: [{ ...defaultAsset, alt: 'Project Highlight 1', caption: 'Project Highlight 1' }],
    };

    updateDraft((prev) => ({
      ...prev,
      projects: [newProject, ...(prev.projects || PROJECTS)],
    }));
    setSelectedProjectId(id);
  };

  const handleDeleteProject = (projectId: string) => {
    const remaining = draftProjects.filter((p) => p.id !== projectId);
    updateDraft((prev) => ({
      ...prev,
      projects: remaining,
    }));
    setSelectedProjectId(remaining[0]?.id || '');
  };

  const handleAddPageMedia = (targetPage: SitePageKey, mediaType: 'image' | 'video' = 'image') => {
    const resolvedCategory: ProjectItem['category'] | undefined =
      targetPage === 'design'
        ? mediaCategoryFilter !== 'All'
          ? mediaCategoryFilter
          : 'Fitness'
        : undefined;
    const resolvedDiscipline: PageMediaItem['discipline'] | undefined =
      targetPage === 'design'
        ? mediaDisciplineFilter !== 'All'
          ? mediaDisciplineFilter
          : 'Interior'
        : undefined;

    const newItem: PageMediaItem = {
      id: `media-${Date.now()}`,
      page: targetPage,
      mediaType,
      url: '',
      title:
        targetPage === 'construction'
          ? 'On-Site Construction Update'
          : targetPage === 'design'
            ? `${resolvedCategory || 'Interior'} Design Showcase`
            : 'Studio Showcase Media',
      caption: 'Upload a real photo or video file using the button above.',
      location: 'Delhi NCR',
      category: resolvedCategory,
      discipline: resolvedDiscipline,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    updateDraft((prev) => ({
      ...prev,
      pageMedia: [newItem, ...(prev.pageMedia || [])],
    }));
  };

  const filteredSlots = useMemo(() => {
    if (slotPageFilter === 'all') return SITE_IMAGE_SLOTS;
    return SITE_IMAGE_SLOTS.filter((s) => s.page === slotPageFilter);
  }, [slotPageFilter]);

  const filteredPageMedia = useMemo(() => {
    return draftPageMedia.filter((m) => {
      if (mediaPageFilter !== 'all' && m.page !== mediaPageFilter) return false;
      if (mediaPageFilter === 'design' && mediaCategoryFilter !== 'All' && m.category !== mediaCategoryFilter) {
        return false;
      }
      if (
        mediaPageFilter === 'design' &&
        mediaDisciplineFilter !== 'All' &&
        m.discipline &&
        m.discipline !== 'Both' &&
        m.discipline !== mediaDisciplineFilter
      ) {
        return false;
      }
      return true;
    });
  }, [draftPageMedia, mediaPageFilter, mediaCategoryFilter, mediaDisciplineFilter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: passwordInput }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPasswordInput('');
    } else {
      const data = await res.json();
      setAuthError(data.error || 'Authentication failed');
    }
  };

  if (!authenticated) {
    return (
      <section className="pt-40 pb-32 min-h-screen bg-[#F7F4F1] flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#2E1A0E]/12 shadow-lg space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#E5DFDA] text-[#8F3D2A] flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <span className="editorial-kicker text-terracotta-readable">Protected CMS</span>
            <h1 className="font-serif text-3xl text-[#2E1A0E] mt-1">Studio Admin Access</h1>
            <p className="text-xs text-bronze-readable mt-1">
              Enter the studio passcode configured in your environment to manage images, videos, projects, and content.
            </p>
          </div>
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Studio passcode"
            required
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/15 text-sm focus:outline-none focus:border-[#B8654F]"
          />
          {authError && <p className="text-xs text-red-700 font-medium">{authError}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#2E1A0E] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#8F3D2A] transition-colors"
          >
            Unlock Studio Admin
          </button>
        </form>
      </section>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#F7F4F1]">
      {/* Non-clipping Control Header */}
      <div className="bg-[#FAF8F5] border-b border-[#2E1A0E]/10 shadow-2xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8F3D2A]" />
              <span className="editorial-kicker text-terracotta-readable">Designium Studio CMS</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#2E1A0E]">
              Projects, Page Media (Photos &amp; Videos), Team &amp; Content Admin
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {saveMessage && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{saveMessage}</span>
              </span>
            )}
            {errorMessage && (
              <span className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-full">
                {errorMessage}
              </span>
            )}
            {hasUnsavedChanges && (
              <span className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                Unsaved edits — click Save
              </span>
            )}

            <button
              type="button"
              disabled={saving}
              onClick={() => void persistCms(draft)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#B8654F] hover:bg-[#8F3D2A] transition-colors shadow-sm disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-[#2E1A0E]/20 text-[#2E1A0E] hover:border-[#2E1A0E] transition-colors bg-white"
            >
              <span>View Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-4 flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'work', label: 'Projects & Page Images', icon: FolderKanban, count: draftProjects.length },
              { id: 'page_media', label: 'Upload Photos / Videos to Pages', icon: Film, count: draftPageMedia.length },
              { id: 'team', label: 'Team Photos & Bios', icon: Users, count: draft.team.length },
              { id: 'reviews', label: 'Rolling Reviews & Photos', icon: MessageSquareQuote, count: draft.reviews.length },
              { id: 'blog', label: 'Blog Journal', icon: BookOpen, count: draft.blogs.length },
              { id: 'faq', label: 'Home F&Q', icon: HelpCircle, count: draft.faqs.length },
              { id: 'enquiries', label: 'Client Enquiries', icon: Inbox, count: enquiries.length },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  active
                    ? 'bg-[#2E1A0E] text-white shadow-sm'
                    : 'bg-white text-[#2B2B2B] border border-[#2E1A0E]/10 hover:border-[#8F3D2A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#E5DFDA] text-[#2E1A0E]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 space-y-8">
        {/* ============================================================== */}
        {/* TAB 1: PROJECTS (ADD/EDIT/REMOVE) & EXISTING PAGE IMAGES       */}
        {/* ============================================================== */}
        {activeTab === 'work' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-[#2E1A0E]/10">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWorkSubView('projects')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                    workSubView === 'projects'
                      ? 'bg-[#8F3D2A] text-white'
                      : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10'
                  }`}
                >
                  Manage Whole Projects ({draftProjects.length})
                </button>
                <button
                  type="button"
                  onClick={() => setWorkSubView('slots')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                    workSubView === 'slots'
                      ? 'bg-[#8F3D2A] text-white'
                      : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10'
                  }`}
                >
                  Page-Wise Existing Images ({SITE_IMAGE_SLOTS.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  void handleResetSection(
                    workSubView === 'projects' ? 'projects' : 'imageOverrides',
                    workSubView === 'projects' ? 'All projects' : 'Page images'
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-bronze-readable hover:text-[#8F3D2A]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Defaults</span>
              </button>
            </div>

            {workSubView === 'projects' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Project Selector Sidebar with Add + Page Filter */}
                <div className="lg:col-span-4 space-y-4 bg-white p-5 rounded-3xl border border-[#2E1A0E]/10">
                  <div className="flex items-center justify-between gap-2">
                    <p className="editorial-kicker text-terracotta-readable">Projects</p>
                    <button
                      type="button"
                      onClick={handleAddProject}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  {/* Filter projects by target page */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'featured', label: 'Home Featured' },
                      { id: 'design', label: 'Design Page' },
                      { id: 'construction', label: 'Construction Page' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setProjectPageFilter(f.id as typeof projectPageFilter)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                          projectPageFilter === f.id
                            ? 'bg-[#8F3D2A] text-white'
                            : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Filter projects by category */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                      Filter by Category
                    </label>
                    <select
                      value={projectCategoryFilter}
                      onChange={(e) =>
                        setProjectCategoryFilter(e.target.value as 'All' | ProjectItem['category'])
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs font-medium text-[#2E1A0E]"
                    >
                      <option value="All">All Categories ({draftProjects.length})</option>
                      {PROJECT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat} ({draftProjects.filter((p) => p.category === cat).length})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
                    {filteredProjects.length === 0 ? (
                      <p className="text-xs text-bronze-readable py-4 text-center">
                        No projects in this filter. Click &ldquo;+ Add Project&rdquo; to create one.
                      </p>
                    ) : (
                      filteredProjects.map((proj) => {
                        const isSelected = activeProject?.id === proj.id;
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => setSelectedProjectId(proj.id)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#2E1A0E] text-white border-[#2E1A0E]'
                                : 'bg-[#FAF8F5] text-[#2E1A0E] border-[#2E1A0E]/10 hover:border-[#8F3D2A]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-serif text-lg leading-tight truncate">{proj.title}</p>
                              <p
                                className={`text-[11px] truncate ${
                                  isSelected ? 'text-[#DFC9BC]' : 'text-bronze-readable'
                                }`}
                              >
                                {proj.discipline} • {proj.category} • {proj.location}
                              </p>
                            </div>
                            {proj.featured && (
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider shrink-0 ${
                                  isSelected ? 'bg-[#B8654F] text-white' : 'bg-[#DFC9BC] text-[#2E1A0E]'
                                }`}
                              >
                                Home
                              </span>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Whole Project Editor */}
                <div className="lg:col-span-8 space-y-6">
                  {!activeProject ? (
                    <div className="bg-white p-12 rounded-3xl border border-[#2E1A0E]/10 text-center space-y-4">
                      <p className="font-serif text-2xl text-[#2E1A0E]">No projects remaining.</p>
                      <button
                        type="button"
                        onClick={handleAddProject}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E1A0E] text-white text-xs font-semibold uppercase tracking-wider"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Create New Project</span>
                      </button>
                    </div>
                  ) : (
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#2E1A0E]/10 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2E1A0E]/10 pb-4">
                        <div>
                          <span className="editorial-kicker text-terracotta-readable">
                            {activeProject.discipline} • {activeProject.category}
                          </span>
                          <h2 className="font-serif text-3xl text-[#2E1A0E]">{activeProject.title}</h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(activeProject.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-50 text-red-700 hover:bg-red-100 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove Whole Project</span>
                        </button>
                      </div>

                      {/* Project Metadata Editor */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF8F5] p-5 rounded-2xl border border-[#2E1A0E]/8">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                            Project Title
                          </label>
                          <input
                            type="text"
                            value={activeProject.title}
                            onChange={(e) => {
                              const title = e.target.value;
                              updateActiveProject((p) => ({ ...p, title }));
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-sm font-medium text-[#2E1A0E]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                            Client / Subtitle
                          </label>
                          <input
                            type="text"
                            value={activeProject.clientSubtitle || ''}
                            onChange={(e) => {
                              const clientSubtitle = e.target.value;
                              updateActiveProject((p) => ({ ...p, clientSubtitle }));
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                            Location
                          </label>
                          <input
                            type="text"
                            value={activeProject.location}
                            onChange={(e) => {
                              const location = e.target.value;
                              updateActiveProject((p) => ({ ...p, location }));
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                              Category
                            </label>
                            <select
                              value={activeProject.category}
                              onChange={(e) =>
                                updateActiveProject((p) => ({
                                  ...p,
                                  category: e.target.value as ProjectItem['category'],
                                }))
                              }
                              className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                            >
                              {PROJECT_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                              Page / Discipline
                            </label>
                            <select
                              value={activeProject.discipline}
                              onChange={(e) =>
                                updateActiveProject((p) => ({
                                  ...p,
                                  discipline: e.target.value as ProjectItem['discipline'],
                                }))
                              }
                              className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                            >
                              {PROJECT_DISCIPLINES.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                            Description
                          </label>
                          <textarea
                            rows={2}
                            value={activeProject.description}
                            onChange={(e) => {
                              const description = e.target.value;
                              updateActiveProject((p) => ({ ...p, description }));
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                            Scope Tags (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={activeProject.scope.join(', ')}
                            onChange={(e) => {
                              const scope = e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean);
                              updateActiveProject((p) => ({ ...p, scope }));
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                          />
                        </div>

                        <div className="flex items-end pb-1">
                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#2E1A0E] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={activeProject.featured}
                              onChange={(e) =>
                                updateActiveProject((p) => ({ ...p, featured: e.target.checked }))
                              }
                              className="accent-[#8F3D2A] w-4 h-4"
                            />
                            <span>Feature this project on Home Page</span>
                          </label>
                        </div>
                      </div>

                      {/* Hero Cover Image */}
                      <ImageUploadControl
                        label="Project Cover / Hero Image"
                        currentSrc={activeProject.heroImage.src}
                        folder="work"
                        onChange={(url) =>
                          updateActiveProject((p) => ({
                            ...p,
                            heroImage: { ...p.heroImage, src: url, thumb: url },
                          }))
                        }
                      />

                      {/* Before / After Slider Images if applicable */}
                      {activeProject.sliderComparison && (
                        <div className="pt-6 border-t border-[#2E1A0E]/10 space-y-4">
                          <h3 className="font-serif text-2xl text-[#2E1A0E]">
                            Before &amp; After Slider Images
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <ImageUploadControl
                              label={`Before (${activeProject.sliderComparison.beforeLabel})`}
                              currentSrc={activeProject.sliderComparison.beforeImage.src}
                              folder="work"
                              onChange={(url) =>
                                updateActiveProject((p) =>
                                  p.sliderComparison
                                    ? {
                                        ...p,
                                        sliderComparison: {
                                          ...p.sliderComparison,
                                          beforeImage: {
                                            ...p.sliderComparison.beforeImage,
                                            src: url,
                                            thumb: url,
                                          },
                                        },
                                      }
                                    : p
                                )
                              }
                            />
                            <ImageUploadControl
                              label={`After (${activeProject.sliderComparison.afterLabel})`}
                              currentSrc={activeProject.sliderComparison.afterImage.src}
                              folder="work"
                              onChange={(url) =>
                                updateActiveProject((p) =>
                                  p.sliderComparison
                                    ? {
                                        ...p,
                                        sliderComparison: {
                                          ...p.sliderComparison,
                                          afterImage: {
                                            ...p.sliderComparison.afterImage,
                                            src: url,
                                            thumb: url,
                                          },
                                        },
                                      }
                                    : p
                                )
                              }
                            />
                          </div>
                        </div>
                      )}

                      {/* Every Gallery Image */}
                      <div className="pt-6 border-t border-[#2E1A0E]/10 space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <h3 className="font-serif text-2xl text-[#2E1A0E]">
                              Project Gallery Photos ({activeProject.gallery.length})
                            </h3>
                            <p className="text-xs text-bronze-readable">
                              Replace, edit captions, remove, or add new photos to this project&apos;s gallery.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              const newImg: ImageAsset = {
                                ...activeProject.heroImage,
                                alt: `${activeProject.title} Gallery Image`,
                                caption: 'Added via Studio Admin',
                              };
                              updateActiveProject((p) => ({
                                ...p,
                                gallery: [...p.gallery, newImg],
                              }));
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Photo</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {activeProject.gallery.map((img, gIdx) => (
                            <div
                              key={`${activeProject.id}-gal-${gIdx}`}
                              className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#2E1A0E]/10 space-y-3"
                            >
                              <ImageUploadControl
                                label={`Gallery Photo #${gIdx + 1}`}
                                currentSrc={img.src}
                                folder="work"
                                onChange={(url) =>
                                  updateActiveProject((p) => ({
                                    ...p,
                                    gallery: p.gallery.map((item, idx) =>
                                      idx === gIdx ? { ...item, src: url, thumb: url } : item
                                    ),
                                  }))
                                }
                                onRemove={
                                  activeProject.gallery.length > 1
                                    ? () =>
                                        updateActiveProject((p) => ({
                                          ...p,
                                          gallery: p.gallery.filter((_, idx) => idx !== gIdx),
                                        }))
                                    : undefined
                                }
                              />

                              <input
                                type="text"
                                value={img.alt || ''}
                                onChange={(e) =>
                                  updateActiveProject((p) => ({
                                    ...p,
                                    gallery: p.gallery.map((item, idx) =>
                                      idx === gIdx
                                        ? { ...item, alt: e.target.value, caption: e.target.value }
                                        : item
                                    ),
                                  }))
                                }
                                placeholder="Image caption / alt text"
                                className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#2E1A0E]/12 text-xs text-[#2B2B2B] focus:outline-none focus:border-[#B8654F]"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Clean Page-Wise Filter for Existing Page Image Slots */
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-3xl border border-[#2E1A0E]/10 space-y-3">
                  <p className="editorial-kicker text-terracotta-readable">
                    Filter by Website Page
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {(['all', 'home', 'design', 'construction', 'bim'] as PageFilter[]).map((pageKey) => {
                      const count =
                        pageKey === 'all'
                          ? SITE_IMAGE_SLOTS.length
                          : SITE_IMAGE_SLOTS.filter((s) => s.page === pageKey).length;
                      return (
                        <button
                          key={pageKey}
                          type="button"
                          onClick={() => setSlotPageFilter(pageKey)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                            slotPageFilter === pageKey
                              ? 'bg-[#2E1A0E] text-white shadow-xs'
                              : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10 hover:border-[#8F3D2A]'
                          }`}
                        >
                          {PAGE_LABELS[pageKey]} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSlots.map((slot) => {
                    const defaultImg = getImage(slot.key, slot.defaultAlt);
                    const override = draft.imageOverrides?.[slot.key];
                    const currentSrc = override?.src || defaultImg.src;

                    return (
                      <div
                        key={slot.key}
                        className="bg-white p-5 rounded-3xl border border-[#2E1A0E]/10 shadow-2xs space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A]">
                            {PAGE_LABELS[slot.page]} • {slot.section}
                          </span>
                        </div>

                        <ImageUploadControl
                          label={slot.label}
                          currentSrc={currentSrc}
                          folder={
                            slot.page === 'construction'
                              ? 'construction'
                              : slot.page === 'design'
                                ? 'design'
                                : 'work'
                          }
                          onChange={(url) => {
                            updateDraft((prev) => ({
                              ...prev,
                              imageOverrides: {
                                ...prev.imageOverrides,
                                [slot.key]: {
                                  src: url,
                                  thumb: url,
                                  alt: override?.alt || slot.defaultAlt,
                                },
                              },
                            }));
                          }}
                          onReset={
                            override
                              ? () => {
                                  updateDraft((prev) => {
                                    const next = { ...prev.imageOverrides };
                                    delete next[slot.key];
                                    return { ...prev, imageOverrides: next };
                                  });
                                }
                              : undefined
                          }
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: UPLOAD PHOTOS & VIDEOS DIRECTLY TO SPECIFIC PAGES       */}
        {/* ============================================================== */}
        {activeTab === 'page_media' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <span className="editorial-kicker text-terracotta-readable">
                    Direct Page Media Showcase
                  </span>
                  <h2 className="font-serif text-3xl text-[#2E1A0E] mt-1">
                    Upload Photos or Videos to Construction, Design &amp; Other Pages
                  </h2>
                  <p className="text-xs text-bronze-readable mt-1">
                    Select a target page below and upload real site photos or walkthrough videos (MP4, WebM, MOV, JPG, PNG, WebP). They appear automatically in a dedicated showcase gallery on that page.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleAddPageMedia(
                        mediaPageFilter === 'all' ? 'construction' : mediaPageFilter,
                        'image'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>+ Add Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddPageMedia(
                        mediaPageFilter === 'all' ? 'construction' : mediaPageFilter,
                        'video'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#B8654F] text-white hover:bg-[#8F3D2A] transition-colors"
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>+ Add Video</span>
                  </button>
                </div>
              </div>

              {/* Page Filter Pills */}
              <div className="pt-3 border-t border-[#2E1A0E]/10 flex flex-wrap items-center gap-2">
                {(['design', 'construction', 'home', 'bim', 'all'] as PageFilter[]).map((pageKey) => {
                  const count =
                    pageKey === 'all'
                      ? draftPageMedia.length
                      : draftPageMedia.filter((m) => m.page === pageKey).length;
                  return (
                    <button
                      key={pageKey}
                      type="button"
                      onClick={() => setMediaPageFilter(pageKey)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                        mediaPageFilter === pageKey
                          ? 'bg-[#2E1A0E] text-white'
                          : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10 hover:border-[#8F3D2A]'
                      }`}
                    >
                      {PAGE_LABELS[pageKey]} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Design Page Category & Discipline Filter */}
              {mediaPageFilter === 'design' && (
                <div className="pt-3 border-t border-[#2E1A0E]/8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-bronze-readable mr-1">
                      Discipline:
                    </span>
                    {(
                      [
                        { id: 'All', label: 'All Disciplines' },
                        { id: 'Interior', label: 'Interior Design' },
                        { id: 'Exterior', label: 'Architecture & Consultancy' },
                      ] as const
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setMediaDisciplineFilter(d.id)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                          mediaDisciplineFilter === d.id
                            ? 'bg-[#8F3D2A] text-white'
                            : 'bg-[#FAF8F5] text-[#2E1A0E] border border-[#2E1A0E]/10'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-bronze-readable mr-1">
                      Category:
                    </span>
                    {(['All', ...PROJECT_CATEGORIES] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMediaCategoryFilter(cat)}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          mediaCategoryFilter === cat
                            ? 'bg-[#2E1A0E] text-white'
                            : 'bg-[#FAF8F5] text-[#2B2B2B] border border-[#2E1A0E]/10 hover:border-[#8F3D2A]'
                        }`}
                      >
                        {cat === 'All' ? 'All Categories' : cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {filteredPageMedia.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-[#2E1A0E]/10 text-center space-y-4">
                <p className="font-serif text-2xl text-[#2E1A0E]">
                  No custom photos or videos added to {PAGE_LABELS[mediaPageFilter]} yet.
                </p>
                <p className="text-xs text-bronze-readable max-w-md mx-auto">
                  Click &ldquo;+ Add Photo&rdquo; or &ldquo;+ Add Video&rdquo; above to upload construction site walkthroughs, design renders, or progress reels directly onto this page.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPageMedia.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-[#2E1A0E]/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-[10px] font-semibold uppercase tracking-wider">
                          {PAGE_LABELS[item.page]}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#2E1A0E]/10 text-[10px] font-semibold uppercase tracking-wider text-[#2E1A0E]">
                          {item.mediaType}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            pageMedia: (prev.pageMedia || []).filter((m) => m.id !== item.id),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <ImageUploadControl
                      label="Photo or Video File"
                      currentSrc={item.url}
                      folder={
                        item.page === 'construction'
                          ? 'construction'
                          : item.page === 'design'
                            ? 'design'
                            : 'work'
                      }
                      allowVideo
                      onChange={(url, detectedType) =>
                        updateDraft((prev) => ({
                          ...prev,
                          pageMedia: (prev.pageMedia || []).map((m) =>
                            m.id === item.id
                              ? { ...m, url, mediaType: detectedType || m.mediaType }
                              : m
                          ),
                        }))
                      }
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                          Target Page
                        </label>
                        <select
                          value={item.page}
                          onChange={(e) =>
                            updateDraft((prev) => ({
                              ...prev,
                              pageMedia: (prev.pageMedia || []).map((m) =>
                                m.id === item.id ? { ...m, page: e.target.value as SitePageKey } : m
                              ),
                            }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                        >
                          <option value="construction">Construction Page</option>
                          <option value="design">Design Page</option>
                          <option value="home">Home Page</option>
                          <option value="bim">BIM Solutions Page</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                          Location (Optional)
                        </label>
                        <input
                          type="text"
                          value={item.location || ''}
                          onChange={(e) =>
                            updateDraft((prev) => ({
                              ...prev,
                              pageMedia: (prev.pageMedia || []).map((m) =>
                                m.id === item.id ? { ...m, location: e.target.value } : m
                              ),
                            }))
                          }
                          placeholder="e.g. Noida Sector-105"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                        />
                      </div>

                      {item.page === 'design' && (
                        <>
                          <div>
                            <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                              Design Category
                            </label>
                            <select
                              value={item.category || 'Fitness'}
                              onChange={(e) =>
                                updateDraft((prev) => ({
                                  ...prev,
                                  pageMedia: (prev.pageMedia || []).map((m) =>
                                    m.id === item.id
                                      ? { ...m, category: e.target.value as ProjectItem['category'] }
                                      : m
                                  ),
                                }))
                              }
                              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                            >
                              {PROJECT_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                              Discipline
                            </label>
                            <select
                              value={item.discipline || 'Interior'}
                              onChange={(e) =>
                                updateDraft((prev) => ({
                                  ...prev,
                                  pageMedia: (prev.pageMedia || []).map((m) =>
                                    m.id === item.id
                                      ? {
                                          ...m,
                                          discipline: e.target.value as PageMediaItem['discipline'],
                                        }
                                      : m
                                  ),
                                }))
                              }
                              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                            >
                              <option value="Interior">Interior Design</option>
                              <option value="Exterior">Architecture &amp; Consultancy</option>
                              <option value="Both">Both</option>
                            </select>
                          </div>
                        </>
                      )}
                    </div>

                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          pageMedia: (prev.pageMedia || []).map((m) =>
                            m.id === item.id ? { ...m, title: e.target.value } : m
                          ),
                        }))
                      }
                      placeholder="Media Title"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm font-medium text-[#2E1A0E]"
                    />

                    <textarea
                      rows={2}
                      value={item.caption}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          pageMedia: (prev.pageMedia || []).map((m) =>
                            m.id === item.id ? { ...m, caption: e.target.value } : m
                          ),
                        }))
                      }
                      placeholder="Caption or site progress description..."
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: TEAM IMAGES & PROFILES                                  */}
        {/* ============================================================== */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#2E1A0E]/10">
              <div>
                <h2 className="font-serif text-3xl text-[#2E1A0E]">
                  Core Leadership &amp; Team Portraits
                </h2>
                <p className="text-xs text-bronze-readable">
                  Update portrait photos and details shown on the About &amp; BIM Solutions pages.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newMember: TeamMemberData = {
                      id: `team-${Date.now()}`,
                      name: 'New Team Member',
                      role: 'Architect / Specialist',
                      image: {
                        src: getImage('team_kuldeep_raghav', 'Team Member').src,
                        thumb: getImage('team_kuldeep_raghav', 'Team Member').thumb,
                        width: 600,
                        height: 750,
                        thumb_width: 600,
                        thumb_height: 750,
                        alt: 'Designium Team Member',
                      },
                      bio: 'Architectural and project coordination specialist at DESIGNIUM.',
                      credentials: ['Architecture & Spatial Planning'],
                    };
                    updateDraft((prev) => ({
                      ...prev,
                      team: [...prev.team, newMember],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Team Member</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleResetSection('team', 'Team members')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Team</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {draft.team.map((member, idx) => (
                <div
                  key={member.id || idx}
                  className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-terracotta-readable">
                      Member #{idx + 1}
                    </span>
                    {draft.team.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            team: prev.team.filter((_, i) => i !== idx),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <ImageUploadControl
                    label="Portrait Photo"
                    currentSrc={member.image.src}
                    folder="team"
                    aspectClass="aspect-[4/5]"
                    onChange={(url) => {
                      updateDraft((prev) => ({
                        ...prev,
                        team: prev.team.map((m, i) =>
                          i === idx
                            ? {
                                ...m,
                                image: {
                                  ...m.image,
                                  src: url,
                                  thumb: url,
                                  alt: `${m.name} - ${m.role}`,
                                },
                              }
                            : m
                        ),
                      }));
                    }}
                  />

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => {
                          const name = e.target.value;
                          updateDraft((prev) => ({
                            ...prev,
                            team: prev.team.map((m, i) => (i === idx ? { ...m, name } : m)),
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm font-medium text-[#2E1A0E] focus:outline-none focus:border-[#B8654F]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                        Role / Designation
                      </label>
                      <input
                        type="text"
                        value={member.role}
                        onChange={(e) => {
                          const role = e.target.value;
                          updateDraft((prev) => ({
                            ...prev,
                            team: prev.team.map((m, i) => (i === idx ? { ...m, role } : m)),
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B] focus:outline-none focus:border-[#B8654F]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-bronze-readable block mb-1">
                        Biography
                      </label>
                      <textarea
                        rows={3}
                        value={member.bio}
                        onChange={(e) => {
                          const bio = e.target.value;
                          updateDraft((prev) => ({
                            ...prev,
                            team: prev.team.map((m, i) => (i === idx ? { ...m, bio } : m)),
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B] focus:outline-none focus:border-[#B8654F]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: ROLLING REVIEWS & REAL PHOTO UPLOADS                    */}
        {/* ============================================================== */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#2E1A0E]/10">
              <div>
                <h2 className="font-serif text-3xl text-[#2E1A0E]">
                  Rolling Reviews &amp; Real Photo Uploads
                </h2>
                <p className="text-xs text-bronze-readable">
                  Upload real client portraits and real project photos for each card in the Home Page rolling review strip.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newReview: ReviewItem = {
                      id: `rev-${Date.now()}`,
                      clientName: 'Client Name',
                      clientRole: 'Homeowner / Director',
                      projectTitle: 'Residential or Corporate Project',
                      location: 'Delhi NCR',
                      rating: 5,
                      quote: 'Share verified client feedback on DESIGNIUM design and turnkey execution.',
                      avatarImage: '',
                      projectImage: '',
                      verified: true,
                      createdAt: new Date().toISOString().slice(0, 10),
                    };
                    updateDraft((prev) => ({
                      ...prev,
                      reviews: [newReview, ...prev.reviews],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Review</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleResetSection('reviews', 'Reviews')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Reviews</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {draft.reviews.map((review, idx) => (
                <div
                  key={review.id}
                  className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 shadow-sm space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-[#2E1A0E]/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-readable">
                        Review #{idx + 1}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              updateDraft((prev) => ({
                                ...prev,
                                reviews: prev.reviews.map((r, i) =>
                                  i === idx ? { ...r, rating: star } : r
                                ),
                              }))
                            }
                            aria-label={`Set ${star} stars`}
                          >
                            <Star
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? 'fill-[#B8654F] text-[#B8654F]'
                                  : 'text-[#E5DFDA]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ImageUploadControl
                      label="Real Project / Site Photo"
                      currentSrc={review.projectImage}
                      folder="reviews"
                      onChange={(url) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, projectImage: url } : r
                          ),
                        }))
                      }
                      onRemove={
                        review.projectImage
                          ? () =>
                              updateDraft((prev) => ({
                                ...prev,
                                reviews: prev.reviews.map((r, i) =>
                                  i === idx ? { ...r, projectImage: '' } : r
                                ),
                              }))
                          : undefined
                      }
                    />

                    <ImageUploadControl
                      label="Client Portrait / Avatar"
                      currentSrc={review.avatarImage}
                      folder="reviews"
                      aspectClass="aspect-[16/10]"
                      onChange={(url) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, avatarImage: url } : r
                          ),
                        }))
                      }
                      onRemove={
                        review.avatarImage
                          ? () =>
                              updateDraft((prev) => ({
                                ...prev,
                                reviews: prev.reviews.map((r, i) =>
                                  i === idx ? { ...r, avatarImage: '' } : r
                                ),
                              }))
                          : undefined
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={review.clientName}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, clientName: e.target.value } : r
                          ),
                        }))
                      }
                      placeholder="Client Name"
                      className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                    />
                    <input
                      type="text"
                      value={review.clientRole}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, clientRole: e.target.value } : r
                          ),
                        }))
                      }
                      placeholder="Role / Company"
                      className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                    />
                    <input
                      type="text"
                      value={review.projectTitle}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, projectTitle: e.target.value } : r
                          ),
                        }))
                      }
                      placeholder="Project Title"
                      className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                    />
                    <input
                      type="text"
                      value={review.location}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, location: e.target.value } : r
                          ),
                        }))
                      }
                      placeholder="Location (e.g. Gurugram)"
                      className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2E1A0E]"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={review.quote}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        reviews: prev.reviews.map((r, i) =>
                          i === idx ? { ...r, quote: e.target.value } : r
                        ),
                      }))
                    }
                    placeholder="Client testimonial quote..."
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2B2B2B]"
                  />

                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2E1A0E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={review.verified}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.map((r, i) =>
                            i === idx ? { ...r, verified: e.target.checked } : r
                          ),
                        }))
                      }
                      className="accent-[#8F3D2A]"
                    />
                    <span>Show Verified Client badge</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 5: BLOG JOURNAL MANAGER                                    */}
        {/* ============================================================== */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#2E1A0E]/10">
              <div>
                <h2 className="font-serif text-3xl text-[#2E1A0E]">Blog &amp; Journal Articles</h2>
                <p className="text-xs text-bronze-readable">
                  Publish architectural essays, project case studies, and upload cover images for `/blog`.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = `blog-${Date.now()}`;
                    const newPost: BlogPost = {
                      id,
                      slug: `studio-note-${Date.now()}`,
                      title: 'New Studio Architecture Essay',
                      excerpt: 'Summary of architectural insights and execution lessons from Delhi NCR.',
                      content: [
                        'Write your opening lead paragraph here.',
                        'Add additional paragraphs separated by blank lines.',
                      ],
                      category: 'Architecture',
                      coverImage: getImage('hero_dusk_residence', 'Blog Cover').src,
                      author: 'Ar. Kuldeep Raghav',
                      authorRole: 'Principal Architect & Founder',
                      readTime: '4 min read',
                      publishedAt: new Date().toISOString().slice(0, 10),
                      featured: false,
                    };
                    updateDraft((prev) => ({
                      ...prev,
                      blogs: [newPost, ...prev.blogs],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Blog Post</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleResetSection('blogs', 'Blog posts')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Blog</span>
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {draft.blogs.map((post, idx) => (
                <div
                  key={post.id}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-[#2E1A0E]/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-4 space-y-3">
                    <ImageUploadControl
                      label="Article Cover Image"
                      currentSrc={post.coverImage}
                      folder="blog"
                      onChange={(url) =>
                        updateDraft((prev) => ({
                          ...prev,
                          blogs: prev.blogs.map((b, i) =>
                            i === idx ? { ...b, coverImage: url } : b
                          ),
                        }))
                      }
                    />
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta-readable hover:text-[#2E1A0E]"
                    >
                      <span>Preview Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-readable">
                        Article #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.filter((_, i) => i !== idx),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Post</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => {
                          const title = e.target.value;
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.map((b, i) =>
                              i === idx ? { ...b, title, slug: b.slug || slugify(title) } : b
                            ),
                          }));
                        }}
                        placeholder="Article Title"
                        className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-base font-medium text-[#2E1A0E]"
                      />

                      <input
                        type="text"
                        value={post.slug}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.map((b, i) =>
                              i === idx ? { ...b, slug: slugify(e.target.value) } : b
                            ),
                          }))
                        }
                        placeholder="url-slug"
                        className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                      />

                      <select
                        value={post.category}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.map((b, i) =>
                              i === idx
                                ? { ...b, category: e.target.value as BlogPost['category'] }
                                : b
                            ),
                          }))
                        }
                        className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2E1A0E]"
                      >
                        <option value="Architecture">Architecture</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Construction">Construction</option>
                        <option value="BIM & Tech">BIM &amp; Tech</option>
                        <option value="Sustainability">Sustainability</option>
                      </select>

                      <input
                        type="text"
                        value={post.author}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.map((b, i) =>
                              i === idx ? { ...b, author: e.target.value } : b
                            ),
                          }))
                        }
                        placeholder="Author"
                        className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs"
                      />

                      <input
                        type="text"
                        value={post.readTime}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            blogs: prev.blogs.map((b, i) =>
                              i === idx ? { ...b, readTime: e.target.value } : b
                            ),
                          }))
                        }
                        placeholder="5 min read"
                        className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={post.excerpt}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          blogs: prev.blogs.map((b, i) =>
                            i === idx ? { ...b, excerpt: e.target.value } : b
                          ),
                        }))
                      }
                      placeholder="Short excerpt..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                    />

                    <textarea
                      rows={5}
                      value={post.content.join('\n\n')}
                      onChange={(e) => {
                        const paragraphs = e.target.value
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean);
                        updateDraft((prev) => ({
                          ...prev,
                          blogs: prev.blogs.map((b, i) =>
                            i === idx ? { ...b, content: paragraphs } : b
                          ),
                        }));
                      }}
                      placeholder="Full article body (separate paragraphs with a blank line)..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-xs text-[#2B2B2B]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 6: HOME FAQ MANAGER                                        */}
        {/* ============================================================== */}
        {activeTab === 'faq' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#2E1A0E]/10">
              <div>
                <h2 className="font-serif text-3xl text-[#2E1A0E]">Home Page F&amp;Q Manager</h2>
                <p className="text-xs text-bronze-readable">
                  Edit, add, or remove Frequently Asked Questions displayed on the Home page.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newFaq: FaqItem = {
                      id: `faq-${Date.now()}`,
                      category: 'Studio & Process',
                      question: 'New frequently asked question?',
                      answer: 'Provide a clear, detailed answer for prospective clients.',
                    };
                    updateDraft((prev) => ({
                      ...prev,
                      faqs: [...prev.faqs, newFaq],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E1A0E] text-white hover:bg-[#8F3D2A] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add F&amp;Q</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleResetSection('faqs', 'F&Qs')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset F&amp;Qs</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {draft.faqs.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-4">
                    <input
                      type="text"
                      value={faq.category}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f, i) =>
                            i === idx ? { ...f, category: e.target.value } : f
                          ),
                        }))
                      }
                      placeholder="Category"
                      className="px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-[11px] font-semibold uppercase tracking-wider focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({
                          ...prev,
                          faqs: prev.faqs.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        faqs: prev.faqs.map((f, i) =>
                          i === idx ? { ...f, question: e.target.value } : f
                        ),
                      }))
                    }
                    placeholder="Question"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-base font-medium text-[#2E1A0E]"
                  />

                  <textarea
                    rows={3}
                    value={faq.answer}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        faqs: prev.faqs.map((f, i) =>
                          i === idx ? { ...f, answer: e.target.value } : f
                        ),
                      }))
                    }
                    placeholder="Answer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-sm text-[#2B2B2B]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 7: CLIENT ENQUIRIES & ESTIMATOR LEADS                      */}
        {/* ============================================================== */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#2E1A0E]/10">
              <div>
                <h2 className="font-serif text-2xl font-normal text-[#2E1A0E]">
                  Contact Form &amp; Price Estimator Leads ({enquiries.length})
                </h2>
                <p className="text-xs text-bronze-readable mt-1">
                  Every form and calculator submission is stored permanently on the server here (and forwarded via email when SMTP is configured).
                </p>
              </div>
              <button
                type="button"
                onClick={() => void fetchEnquiries()}
                disabled={loadingEnquiries}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC] disabled:opacity-50"
              >
                <RotateCcw className={`w-3.5 h-3.5 ${loadingEnquiries ? 'animate-spin' : ''}`} />
                <span>Refresh Leads</span>
              </button>
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-[#2E1A0E]/10 text-center space-y-2">
                <p className="font-serif text-2xl text-[#2E1A0E]">No Enquiries Yet</p>
                <p className="text-xs text-bronze-readable">
                  Submissions from /contact and the Home Price Estimator will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-white p-6 rounded-3xl border border-[#2E1A0E]/10 shadow-2xs space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-xl font-normal text-[#2E1A0E]">
                            {lead.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-[10px] font-semibold uppercase tracking-wider">
                            {lead.service}
                          </span>
                          {lead.budget && lead.budget !== 'Undisclosed' && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#2E1A0E] text-white text-[10px] font-semibold tracking-wider">
                              {lead.budget}
                            </span>
                          )}
                          {lead.emailSent && (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold uppercase tracking-wider">
                              Email Sent
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-bronze-readable">
                          {new Date(lead.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleDeleteEnquiry(lead.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#2B2B2B]">
                      <a
                        href={`tel:${lead.phone}`}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/8 hover:border-[#8F3D2A]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#8F3D2A]" />
                        <span>{lead.phone}</span>
                      </a>
                      <a
                        href={`mailto:${lead.email}`}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/8 hover:border-[#8F3D2A]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#8F3D2A]" />
                        <span className="truncate">{lead.email}</span>
                      </a>
                      <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/8">
                        <MapPin className="w-3.5 h-3.5 text-[#8F3D2A] shrink-0" />
                        <span className="truncate">{lead.location}</span>
                      </div>
                    </div>

                    <p className="text-sm text-[#2B2B2B] bg-[#FAF8F5] p-4 rounded-2xl border border-[#2E1A0E]/8 whitespace-pre-wrap leading-relaxed">
                      {lead.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
