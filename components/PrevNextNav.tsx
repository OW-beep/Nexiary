import Link from "next/link";
import type { Post } from "@/lib/types";

interface PrevNextNavProps {
  newer: Post | null;
  older: Post | null;
}

// 記事末尾の前後ナビ。同カテゴリの前後の記事へ誘導して回遊を促す。
export default function PrevNextNav({ newer, older }: PrevNextNavProps) {
  if (!newer && !older) return null;
  return (
    <nav className="mt-14 grid max-w-3xl gap-4 sm:grid-cols-2" aria-label="前後の記事">
      {older ? (
        <Link
          href={`/posts/${older.slug}`}
          className="group rounded-card border border-line p-4 transition-colors hover:border-stamp"
        >
          <span className="font-mono text-[11px] tracking-widest text-ink-soft">
            ← 前の記事（古い）
          </span>
          <span className="mt-2 block font-body text-sm leading-relaxed text-ink group-hover:text-stamp">
            {older.frontmatter.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {newer && (
        <Link
          href={`/posts/${newer.slug}`}
          className="group rounded-card border border-line p-4 text-right transition-colors hover:border-stamp"
        >
          <span className="font-mono text-[11px] tracking-widest text-ink-soft">
            次の記事（新しい） →
          </span>
          <span className="mt-2 block font-body text-sm leading-relaxed text-ink group-hover:text-stamp">
            {newer.frontmatter.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
