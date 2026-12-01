"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

// 記事のシェアボタン。X・LINE・はてなブックマーク・Facebook・リンクコピー。
// 公式の重いウィジェットは使わず、共有用URLへのリンクだけにしている（表示が速い）。
export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const pageUrl = () => window.location.href;
  const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer,width=640,height=560");

  const shareX = () =>
    open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(pageUrl())}`,
    );
  const shareLine = () =>
    open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(pageUrl())}`);
  const shareHatena = () =>
    open(`https://b.hatena.ne.jp/entry/add?url=${encodeURIComponent(pageUrl())}&title=${encodeURIComponent(title)}`);
  const shareFacebook = () =>
    open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない
    }
  };

  const btn =
    "rounded-card border border-line px-3 py-1.5 font-body text-xs text-ink-soft transition-colors hover:border-stamp hover:text-stamp";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">Share</span>
      <button type="button" onClick={shareX} className={btn}>
        Xでシェア
      </button>
      <button type="button" onClick={shareLine} className={btn}>
        LINE
      </button>
      <button type="button" onClick={shareHatena} className={btn}>
        はてブ
      </button>
      <button type="button" onClick={shareFacebook} className={btn}>
        Facebook
      </button>
      <button type="button" onClick={copyLink} className={`${btn} inline-flex items-center gap-1`}>
        {copied ? <Check size={12} /> : <Link2 size={12} />}
        {copied ? "コピーしました" : "リンクをコピー"}
      </button>
    </div>
  );
}
