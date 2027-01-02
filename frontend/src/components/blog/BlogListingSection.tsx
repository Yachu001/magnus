"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import BlogCard from "./BlogCard";

export default function BlogListingSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="bg-[#ffffff] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1240px]">
        {/* Featured Article Banner */}
        {activeCategory === "All" && !searchQuery && (
          <article className="group mb-14 grid overflow-hidden rounded-[28px] border border-[#0077b6]/20 bg-[#000033] text-white shadow-[0_24px_60px_rgba(0,0,51,0.16)] lg:grid-cols-12">
            <div className="relative min-h-[260px] overflow-hidden lg:col-span-6">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-[#00bfff] px-3 py-1 font-bold uppercase tracking-wider text-[#000033]">
                  Featured
                </span>
                <span className="inline-flex items-center gap-1 text-white/75">
                  <Clock className="h-3.5 w-3.5 text-[#00bfff]" aria-hidden="true" />
                  {featuredPost.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-clash)] text-2xl font-semibold leading-tight text-white sm:text-3xl">
                {featuredPost.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {featuredPost.excerpt}
              </p>

              <div className="mt-6">
                <Link
                  href={`/blogs/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0077b6] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#00bfff] hover:text-[#000033]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Filter Pills & Search Bar */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-[#000033] text-[#00bfff] shadow-sm"
                      : "border border-slate-200 bg-white text-[#000033] hover:border-[#0077b6] hover:text-[#0077b6]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0077b6]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#000033] outline-none transition focus:border-[#00bfff] focus:ring-2 focus:ring-[#00bfff]/25"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#0077b6]/40 bg-[#0077b6]/5 px-6 py-16 text-center">
            <p className="text-base font-semibold text-[#000033]">
              No articles matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-full bg-[#000033] px-5 py-2 text-xs font-semibold text-[#00bfff] hover:bg-[#0077b6] hover:text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}