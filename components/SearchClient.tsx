"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { navCategories, siteConfig } from "@/lib/site-config";

interface SearchItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  date: string;
  tags: string[];
}

// 検索用の正規化：大文字小文字・空白・ハイフン・中黒のゆれを吸収する
// （例: "firetv" と "Fire TV"、"ポケットwifi" と "ポケットWiFi" を一致させる）
function normalize(text: string): string {
  return text.toLowerCase().replace(/[\s　\-・]/g, "");
}

export default function SearchClient({
  items,
  initialQuery = "",
  fallbackItems = [],
}: {
  items: SearchItem[];
  initialQuery?: string;
  /** 0件時に誘導する記事（人気記事など） */
  fallbackItems?: SearchItem[];
}) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    // 空白で分割して全語AND一致（旧実装はクエリ全体を1文字列として部分一致するため、
    // 「コントローラー 親指 痛い」のような複数語がほぼ0件になっていた）
    const tokens = query
      .split(/[\s　]+/)
      .map(normalize)
      .filter(Boolean);
    if (tokens.length === 0) return [];
    return items
      .map((item) => {
        const title = normalize(item.title);
        const haystack = normalize(
          [item.title, item.description, item.categoryLabel, ...item.tags].join(" ")
        );
        if (!tokens.every((t) => haystack.includes(t))) return null;
        // タイトルに当たった語が多い順に並べる
        const score = tokens.filter((t) => title.includes(t)).length;
        return { item, score };
      })
      .filter((r): r is { item: SearchItem; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.item);
  }, [query, items]);

  const searched = query.trim().length > 0;

  return (
    <div>
      <div className="flex items-center gap-2 rounded-card border border-line bg-paper-card px-4 py-3">
        <Search size={16} className="text-ink-soft" strokeWidth={1.75} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="キーワードを入力（例：湯たんぽ、防臭袋、ルーター）"
          className="w-full bg-transparent font-body text-base text-ink outline-none placeholder:text-ink-soft/60"
          autoFocus
        />
      </div>
      <p className="mt-2 font-body text-xs text-ink-soft">
        スペースで区切ると、すべての言葉を含む記事を探します。
      </p>

      {searched && (
        <p className="mt-4 font-mono text-xs text-ink-soft">{results.length}件ヒット</p>
      )}

      {searched && results.length === 0 && (
        <div className="catalog-card mt-4 p-5">
          <p className="font-body text-sm leading-relaxed text-ink">
            「{query.trim()}」に当たる記事は見つかりませんでした。言葉を短くするか、別の言い方で探してみてください。
          </p>
          <p className="mt-4 font-body text-xs text-ink-soft">カテゴリから探す</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[...navCategories, ...siteConfig.categories.filter((c) => !navCategories.some((n) => n.slug === c.slug))].map(
              (c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="flex min-h-[40px] items-center rounded-full border border-line bg-paper px-3.5 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
                >
                  {c.label}
                </Link>
              )
            )}
          </div>
          {fallbackItems.length > 0 && (
            <>
              <p className="mt-5 font-body text-xs text-ink-soft">よく読まれている記事</p>
              <ul className="mt-2 flex flex-col gap-2">
                {fallbackItems.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/posts/${item.slug}`}
                      className="font-body text-sm text-stamp hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      <ul className="mt-4 flex flex-col gap-3">
        {results.map((item) => (
          <li key={item.slug} className="catalog-card p-4">
            <Link href={`/posts/${item.slug}`} className="flex flex-col gap-1">
              <span className="index-tab w-fit">{item.categoryLabel}</span>
              <span className="font-display text-base text-ink hover:text-stamp">
                {item.title}
              </span>
              <span className="line-clamp-1 font-body text-sm text-ink-soft">
                {item.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
