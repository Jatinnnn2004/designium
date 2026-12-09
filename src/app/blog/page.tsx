'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import { ArrowUpRight, BookOpen, Calendar, Clock, Search, User } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Architecture',
  'Interior Design',
  'Construction',
  'BIM & Tech',
  'Sustainability',
] as const;

export default function BlogPage() {
  const { blogs } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const sortedBlogs = useMemo(
    () =>
      [...blogs].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      ),
    [blogs]
  );

  const featuredPost = useMemo(() => {
    if (selectedCategory !== 'All' || searchQuery.trim()) return null;
    return sortedBlogs.find((b) => b.featured) || sortedBlogs[0] || null;
  }, [sortedBlogs, selectedCategory, searchQuery]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedBlogs.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      if (featuredPost && post.id === featuredPost.id && selectedCategory === 'All' && !q) {
        return false;
      }
      return matchesCat && matchesSearch;
    });
  }, [sortedBlogs, selectedCategory, searchQuery, featuredPost]);

  return (
    <>
      {/* 1. Editorial Header */}
      <section className="pt-36 pb-16 lg:pb-20 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DFDA] text-[#8F3D2A] text-xs font-semibold tracking-widest uppercase">
              <BookOpen className="w-3.5 h-3.5 text-[#B8654F]" />
              <span>Designium Journal</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#2E1A0E] leading-[1.08]">
              Architecture, Execution &amp; Spatial Insights.
            </h1>

            <p className="text-base sm:text-lg text-[#2B2B2B]/80 font-light leading-relaxed">
              Field notes from our Delhi NCR studio covering facade engineering, turnkey interior craftsmanship, BIM clash coordination, and civil construction best practices.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-10 pt-8 border-t border-[#2E1A0E]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedCategory === category
                      ? 'bg-[#2E1A0E] text-white shadow-sm'
                      : 'bg-white text-[#2B2B2B] border border-[#2E1A0E]/10 hover:border-[#8F3D2A] hover:text-[#8F3D2A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-bronze-readable absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#2E1A0E]/15 text-sm text-[#2E1A0E] placeholder:text-bronze-readable/60 focus:outline-none focus:border-[#B8654F]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Article */}
      {featuredPost && (
        <section className="py-16 lg:py-20 bg-[#FAF8F5] border-b border-[#2E1A0E]/8">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-[#E5DFDA] overflow-hidden">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-700"
                  priority
                  unoptimized={isDynamicImageSrc(featuredPost.coverImage)}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2E1A0E]/85 backdrop-blur-md text-[#DFC9BC] text-[10px] font-semibold uppercase tracking-widest">
                  Featured Essay
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 lg:pl-0 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A] font-semibold uppercase tracking-wider text-[10px]">
                    {featuredPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-bronze-readable">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2E1A0E] group-hover:text-[#8F3D2A] transition-colors leading-tight">
                  {featuredPost.title}
                </h2>

                <p className="text-sm sm:text-base text-[#2B2B2B]/80 font-light leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-4 border-t border-[#2E1A0E]/10 flex items-center justify-between">
                  <div className="text-xs">
                    <p className="font-semibold text-[#2E1A0E]">{featuredPost.author}</p>
                    <p className="text-bronze-readable">{featuredPost.authorRole}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta-readable group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 3. Articles Grid */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center space-y-4 bg-white rounded-3xl border border-[#2E1A0E]/10">
              <p className="font-serif text-2xl text-[#2E1A0E]">No articles match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold uppercase tracking-wider text-terracotta-readable underline"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DFDA]">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized={isDynamicImageSrc(post.coverImage)}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-[#F7F4F1]/90 backdrop-blur-md text-[#8F3D2A] text-[10px] font-semibold uppercase tracking-wider border border-[#2E1A0E]/10">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-4 text-[11px] text-bronze-readable">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#B8654F]" />
                          {post.publishedAt}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#B8654F]" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-normal text-[#2E1A0E] group-hover:text-[#8F3D2A] transition-colors leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#2B2B2B]/80 font-light leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#2E1A0E]/8 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#2E1A0E] font-medium">
                      <User className="w-3.5 h-3.5 text-[#B8654F]" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-terracotta-readable group-hover:translate-x-1 transition-transform">
                      <span>Read</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectCtaBand
        title="Have an upcoming residential, corporate, or BIM brief?"
        subtitle="Discuss your site, design aspirations, or turnkey execution timeline directly with our studio leadership."
      />
    </>
  );
}
