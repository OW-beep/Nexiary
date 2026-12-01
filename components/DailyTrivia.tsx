"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { triviaItems, type TriviaItem } from "@/lib/trivia";

// 「今日の雑学」。日付（JST）で決定的に1件を選ぶので、同じ日は誰が見ても同じ内容。
// ついで読みの入口として、出典の記事へのリンクを添える。
export default function DailyTrivia() {
  const [item, setItem] = useState<TriviaItem | null>(null);

  useEffect(() => {
    const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    const dayIndex = Math.floor(
      Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate()) / 86400000
    );
    setItem(triviaItems[dayIndex % triviaItems.length]);
  }, []);

  return (
    <section className="catalog-card flex h-full flex-col p-6" aria-label="今日の雑学">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-lg text-ink">今日の雑学</h2>
        <span className="font-mono text-[11px] tracking-widest text-ink-soft">TRIVIA</span>
      </div>
      {item ? (
        <>
          <p className="mt-4 font-body text-sm leading-relaxed text-ink">{item.text}</p>
          <p className="mt-4 font-body text-sm">
            <Link href={item.href} className="text-stamp hover:underline">
              出典：{item.articleTitle} →
            </Link>
          </p>
        </>
      ) : (
        <p className="mt-4 font-body text-sm text-ink-soft">読み込み中…</p>
      )}
      <p className="mt-auto pt-4 font-body text-xs text-ink-soft">
        毎日0時（日本時間）に切り替わります。
      </p>
    </section>
  );
}
