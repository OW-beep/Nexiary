import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { readingMinutes } from "@/lib/reading-time";
import type { Post } from "@/lib/types";

export default function PostCard({ post }: { post: Post }) {
  const categoryLabel =
    siteConfig.categories.find((c) => c.slug === post.frontmatter.category)?.label ??
    post.frontmatter.category;
  const ageMs = Date.now() - new Date(post.frontmatter.date).getTime();
  const isNew = ageMs >= 0 && ageMs < 14 * 24 * 60 * 60 * 1000;

  return (
    <li className="catalog-card p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-2">
        <span className="index-tab">{categoryLabel}</span>
        {isNew && (
          <span className="rounded-sm bg-stamp px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white">
            NEW
          </span>
        )}
      </div>
      <h3 className="mt-3 font-display text-lg leading-snug text-ink">
        <Link href={`/posts/${post.slug}`} className="hover:text-stamp">
          {post.frontmatter.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 font-body text-sm text-ink-soft">
        {post.frontmatter.description}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-mono text-xs text-ink-soft/70">
          {post.frontmatter.updated && post.frontmatter.updated > post.frontmatter.date
            ? `更新 ${post.frontmatter.updated}`
            : post.frontmatter.date}
          <span className="ml-2">約{readingMinutes(post.content)}分</span>
        </p>
        {post.frontmatter.tags?.[0] && (
          <Link
            href={`/tag/${encodeURIComponent(post.frontmatter.tags[0])}`}
            className="font-mono text-xs text-moss hover:underline"
          >
            #{post.frontmatter.tags[0]}
          </Link>
        )}
      </div>
    </li>
  );
}
