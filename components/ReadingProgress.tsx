"use client";

import { useEffect, useState } from "react";

// 記事の読了プログレスバー。「あと何分で終わるか」が見えると、途中で離れにくくなる。
export default function ReadingProgress({ totalMinutes }: { totalMinutes: number }) {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector("article");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const done = Math.min(Math.max(-rect.top / Math.max(total, 1), 0), 1);
      setRatio(done);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const remain = Math.max(0, Math.ceil(totalMinutes * (1 - ratio)));

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60]" aria-hidden="true">
      <div className="h-1 bg-line/40">
        <div
          className="h-full bg-stamp transition-[width] duration-150"
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </div>
      {ratio > 0.02 && ratio < 0.98 && (
        <div className="flex justify-end px-3 pt-1.5">
          <span className="rounded-full border border-line bg-paper-card/95 px-2.5 py-0.5 font-mono text-[11px] text-ink-soft shadow-sm">
            あと約{remain}分
          </span>
        </div>
      )}
    </div>
  );
}
