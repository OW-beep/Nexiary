"use client";

import { useEffect, useState } from "react";

const KEY = "nx_font_size";
const SIZES = [
  { label: "小", value: "0.95rem" },
  { label: "中", value: "1.05rem" },
  { label: "大", value: "1.2rem" },
] as const;

// 本文の文字サイズ切り替え。設定はブラウザに保存され、次回も引き継がれる。
export default function FontSizeToggle() {
  const [index, setIndex] = useState(1);

  const apply = (i: number) => {
    const prose = document.querySelector(".prose") as HTMLElement | null;
    if (prose) prose.style.fontSize = SIZES[i].value;
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const saved = raw === null ? NaN : Number(raw);
      if (Number.isInteger(saved) && saved >= 0 && saved < SIZES.length) {
        setIndex(saved);
        apply(saved);
        return;
      }
    } catch {}
    apply(1);
  }, []);

  const choose = (i: number) => {
    setIndex(i);
    apply(i);
    try {
      localStorage.setItem(KEY, String(i));
    } catch {}
  };

  return (
    <span className="inline-flex items-center gap-1" role="group" aria-label="文字の大きさ">
      <span className="mr-0.5 font-mono text-[11px] text-ink-soft">文字</span>
      {SIZES.map((s, i) => (
        <button
          key={s.label}
          type="button"
          onClick={() => choose(i)}
          aria-pressed={index === i}
          className={`rounded-card border px-2 py-1 font-body text-xs transition-colors ${
            index === i
              ? "border-stamp bg-stamp/10 text-stamp"
              : "border-line bg-paper text-ink-soft hover:border-stamp hover:text-stamp"
          }`}
        >
          {s.label}
        </button>
      ))}
    </span>
  );
}
