"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface StrollPost {
  slug: string;
  title: string;
  categoryLabel: string;
}

// 記事を読み終えたあとの「館内散歩」。関連記事とは別に、
// 棚をぶらぶらする感覚でランダムに3枚引けるようにして、もう1本へつなげる。
export default function StrollNext({
  posts,
  currentSlug,
}: {
  posts: StrollPost[];
  currentSlug: string;
}) {
  const [picked, setPicked] = useState<StrollPost[]>([]);

  const draw = () => {
    const pool = posts.filter((p) => p.slug !== currentSlug);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setPicked(shuffled.slice(0, 3));
  };

  useEffect(draw, [posts, currentSlug]);

  if (picked.length === 0) return null;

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
        className="mt-4 rounded-card border border-line bg-paper px-4 py-2 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
      >
        🔀 別の棚を見る
      </button>
    </section>
  );
}
