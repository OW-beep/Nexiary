"use client";

import { useEffect } from "react";

const KEY = "nx_read";

// 記事を開いたら「読んだ記事」として記録するだけの小さな部品（表示なし）。
// 来館スタンプ（VisitStamps）がこの記録を読む。
export default function StampRecorder({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (!list.includes(slug)) {
        localStorage.setItem(KEY, JSON.stringify([...list, slug]));
      }
    } catch {
      // 記録できない環境では何もしない
    }
  }, [slug]);
  return null;
}
