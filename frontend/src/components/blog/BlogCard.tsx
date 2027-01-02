import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#000033]/10 bg-[#ffffff] shadow-[0_6px_24px_rgba(0,0,51,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077b6]/40 hover:shadow-[0_18px_40px_rgba(0,119,182,0.14)]">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#000033]"
      >
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#000033]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#00bfff] backdrop-blur-sm">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span>{post.publishedAt}</span>
          <span className="h-1 w-1 rounded-full bg-[#00bfff]" />
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#0077b6]" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-clash)] text-xl font-semibold leading-snug text-[#000033] transition-colors group-hover:text-[#0077b6]">
          <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="text-xs">
            <p className="font-semibold text-[#000033]">{post.author}</p>
            <p className="text-slate-500">{post.authorRole}</p>
          </div>

          <Link
            href={`/blogs/${post.slug}`}
            aria-label={`Read ${post.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#000033] text-[#ffffff] transition-colors duration-300 group-hover:bg-[#00bfff] group-hover:text-[#000033]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}