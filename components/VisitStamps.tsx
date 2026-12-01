"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "nx_read";

function messageFor(count: number): string {
  if (count === 0) return "記事を読むと、ここにスタンプが押されていきます。";
  if (count < 5) return "ご来館ありがとうございます。気になる棚をのぞいてみてください。";
  if (count < 10) return "だいぶ館内を回っていただきました。";
  if (count < 30) return "常連さんですね。本棚もご活用ください。";
  return "大の常連さんです。いつもありがとうございます。";
}

// 来館スタンプ：読んだ記事の数だけスタンプが貯まる（本人のブラウザ内だけの記録）。
export default function VisitStamps() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      setCount(list.length);
    } catch {
      setCount(0);
    }
  }, []);

  const filled = count === null ? 0 : Math.min(count % 10 === 0 && count > 0 ? 10 : count % 10, 10);

  return (
    <section className="catalog-card flex h-full flex-col p-6" aria-label="来館スタンプ">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-ink">来館スタンプ</h2>
        <span className="index-tab">Reading Stamp</span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className={`flex aspect-square items-center justify-center rounded-full border font-display text-xs ${
              count !== null && i < filled
                ? "border-stamp bg-stamp/10 text-stamp"
                : "border-line text-ink-soft/40"
            }`}
          >
            {count !== null && i < filled ? "済" : "・"}
          </span>
        ))}
      </div>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-soft">
        {count === null ? "読み込み中…" : `これまでに読んだ記事：${count}本。${messageFor(count)}`}
      </p>
      <p className="mt-auto pt-4 font-body text-xs text-ink-soft">
        <Link href="/shelf" className="underline-offset-2 hover:text-stamp hover:underline">
          わたしの本棚を見る →
        </Link>
      </p>
    </section>
  );
}
