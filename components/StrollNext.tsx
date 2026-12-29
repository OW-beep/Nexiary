"use client";

import { useState } from "react";
import Link from "next/link";

export interface StrollPost {
  slug: string;
  title: string;
  categoryLabel: string;
}

// 記事を読み終えたあとの「館内散歩」。
// 候補はサーバー側で12本に絞って渡し（全記事リストの埋め込みを廃止）、
// 初期表示の3本はSSRで描画する（旧実装はuseEffect抽選で初期HTMLにリンクがなかった）。
// 「別の棚を見る」で候補プール内から引き直せる。
export default function StrollNext({ posts }: { posts: StrollPost[] }) {
  const [picked, setPicked] = useState<StrollPost[]>(() => posts.slice(0, 3));

  if (posts.length === 0) return null;

  const draw = () => {
    const shuffled = [...posts].sort(() => Math.random() - 0.5);
    setPicked(shuffled.slice(0, 3));
  };

  return (
    <section className="mt-14 max-w-3xl" aria-label="館内散歩">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-xl text-ink">館内散歩</h2>
        <span className="index-tab">Stroll</span>
      </div>
      <p className="mt-2 font-body text-sm text-ink-soft">
        読み終えたら、別の棚もどうぞ。気になるカードを引いてみてください。
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {picked.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/posts/${p.slug}`}
              className="catalog-card flex h-full flex-col p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="index-tab">{p.categoryLabel}</span>
              <span className="mt-3 font-body text-sm leading-relaxed text-ink">{p.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={draw}
        className="mt-4 min-h-[44px] rounded-card border border-line bg-paper px-4 py-2 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
      >
        🔀 別の棚を見る
      </button>
    </section>
  );
}
