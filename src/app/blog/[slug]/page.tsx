'use client';

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCms } from '@/components/CmsProvider';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import ProjectCtaBand from '@/components/ProjectCtaBand';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User } from 'lucide-react';

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { blogs } = useCms();

  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <section className="pt-40 pb-32 bg-[#F7F4F1] min-h-[70vh] flex items-center">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <span className="editorial-kicker text-terracotta-readable">Designium Journal</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E1A0E]">Article Not Found</h1>
          <p className="text-sm text-bronze-readable font-light">
            The essay you are looking for may have been moved or updated.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E1A0E] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#8F3D2A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = blogs.filter((b) => b.id !== post.id).slice(0, 3);

  return (
    <>
      <article className="pt-32 pb-20 bg-[#F7F4F1] border-b border-[#2E1A0E]/8">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta-readable hover:text-[#2E1A0E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Designium Journal</span>
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3.5 py-1 rounded-full bg-[#E5DFDA] text-[#8F3D2A] font-semibold uppercase tracking-wider text-[11px]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-bronze-readable">
                <Calendar className="w-3.5 h-3.5 text-[#B8654F]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 text-bronze-readable">
                <Clock className="w-3.5 h-3.5 text-[#B8654F]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2E1A0E] leading-[1.1]">
              {post.title}
            </h1>

            <p className="text-base sm:text-xl text-[#2B2B2B]/80 font-light leading-relaxed">
              {post.excerpt}
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs">
              <div className="w-9 h-9 rounded-full bg-[#2E1A0E] text-[#DFC9BC] flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-[#2E1A0E]">{post.author}</p>
                <p className="text-bronze-readable">{post.authorRole}</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-[#E5DFDA] shadow-lg border border-[#2E1A0E]/10">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
              priority
              unoptimized={isDynamicImageSrc(post.coverImage)}
            />
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#2E1A0E]/10 shadow-2xs space-y-6 text-[#2B2B2B] text-base sm:text-lg leading-relaxed font-light">
            {post.content.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'font-serif text-xl sm:text-2xl text-[#2E1A0E] leading-snug font-normal' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-20 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
            <div className="flex items-end justify-between">
              <div>
                <span className="editorial-kicker text-terracotta-readable">Continue Reading</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#2E1A0E] mt-1">
                  More from the Journal
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta-readable hover:text-[#2E1A0E]"
              >
                <span>All Articles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#2E1A0E]/10 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#E5DFDA] overflow-hidden">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized={isDynamicImageSrc(item.coverImage)}
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-terracotta-readable">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl text-[#2E1A0E] group-hover:text-[#8F3D2A] transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-6 pb-5 text-xs text-bronze-readable flex items-center justify-between">
                    <span>{item.readTime}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-terracotta-readable" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectCtaBand
        title="Ready to discuss your project?"
        subtitle="Connect with DESIGNIUM's architects and execution leads for tailored guidance."
      />
    </>
  );
}
