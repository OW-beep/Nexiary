"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

const KEY = "nx_shelf";

// 「わたしの本棚」への保存ボタン。保存先は本人のブラウザ（localStorage）だけ。
export default function BookmarkButton({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      setSaved(list.includes(slug));
    } catch {
      // 読めない場合は未保存として扱う
    }
    setReady(true);
  }, [slug]);

  const toggle = () => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      const next = saved ? list.filter((s) => s !== slug) : [...list, slug];
      localStorage.setItem(KEY, JSON.stringify(next));
      setSaved(!saved);
    } catch {
      // 保存できない環境では何もしない
    }
  };

  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      className={`inline-flex items-center gap-1.5 rounded-card border px-3 py-1.5 font-body text-xs transition-colors ${
        saved
          ? "border-moss bg-moss-light text-moss"
          : "border-line text-ink-soft hover:border-moss hover:text-moss"
      }`}
    >
      {saved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
      {saved ? "本棚に入っています" : "本棚に入れる"}
    </button>
  );
}
