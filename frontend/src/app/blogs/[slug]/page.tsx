import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://magnusinnovative.com/blogs/${post.slug}`,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <article className="bg-[#ffffff]">
      {/* Dark Navy Article Header */}
      <header className="bg-[#000033] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00bfff] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Blogs</span>
          </Link>

          <span className="mt-6 block w-fit rounded-full bg-[#0077b6]/30 px-3.5 py-1 text-xs font-semibold text-[#00bfff]">
            {post.category}
          </span>

          <h1 className="mt-4 font-[family-name:var(--font-clash)] text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-white/75 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#00bfff]" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#00bfff]" aria-hidden="true" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#00bfff]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Cover Image & Body */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="overflow-hidden rounded-2xl bg-[#000033] shadow-lg">
          <img
            src={post.coverImage}
            alt={post.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-slate-700 sm:text-lg">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl bg-[#000033] p-8 text-white sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-clash)] text-2xl font-semibold">
              Want to learn this hands-on?
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Talk to our team about upcoming chip-level engineering batches.
            </p>
          </div>
          <Link
            href="/mobile-phone-repair-course"
            className="mt-5 inline-flex shrink-0 items-center justify-center rounded-full bg-[#00bfff] px-6 py-3 text-sm font-bold text-[#000033] transition hover:bg-white sm:mt-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </article>
  );
}