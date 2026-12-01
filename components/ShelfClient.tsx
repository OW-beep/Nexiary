"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export interface ShelfItem {
  slug: string;
  title: string;
  date: string;
  categoryLabel: string;
}

const KEY = "nx_shelf";

// 「わたしの本棚」：本棚に入れた記事の一覧。保存は本人のブラウザ内だけ。
export default function ShelfClient({ items }: { items: ShelfItem[] }) {
  const [savedSlugs, setSavedSlugs] = useState<string[] | null>(null);

  useEffect(() => {
    try {
      setSavedSlugs(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {
      setSavedSlugs([]);
    }
  }, []);

  const remove = (slug: string) => {
    setSavedSlugs((prev) => {
      const next = (prev ?? []).filter((s) => s !== slug);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // 保存できない環境では表示だけ更新する
      }
      return next;
    });
  };

  if (savedSlugs === null) {
    return <p className="font-body text-sm text-ink-soft">読み込み中…</p>;
  }

  const saved = items.filter((i) => savedSlugs.includes(i.slug));

  if (saved.length === 0) {
    return (
      <div className="catalog-card p-8 text-center">
        <p className="font-body text-sm leading-relaxed text-ink-soft">
          まだ本棚は空です。記事ページの「本棚に入れる」ボタンで、
          <br className="hidden sm:block" />
          あとで読みたい記事をここに並べられます。
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-card border border-line px-5 py-2.5 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
        >
          トップページで記事を探す
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-4">
      {saved.map((item) => (
        <li key={item.slug} className="catalog-card flex items-start justify-between gap-4 p-5">
          <div>
            <span className="index-tab">{item.categoryLabel}</span>
            <h2 className="mt-2 font-display text-lg leading-snug text-ink">
              <Link href={`/posts/${item.slug}`} className="hover:text-stamp">
                {item.title}
              </Link>
            </h2>
            <p className="mt-1 font-mono text-xs text-ink-soft/70">{item.date}</p>
          </div>
          <button
            type="button"
            onClick={() => remove(item.slug)}
            className="shrink-0 rounded-card border border-line px-3 py-1.5 font-body text-xs text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
          >
            外す
          </button>
        </li>
      ))}
    </ul>
  );
}
