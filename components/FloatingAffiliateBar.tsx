"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ExternalLink } from "lucide-react";
import { ctaLabelFor } from "@/lib/article";

interface FloatingAffiliateBarProps {
  name: string;
  description?: string;
  href: string;
  cta?: string;
}

// 記事を一定量スクロールしたタイミングで、画面下からスライドインするアフィリエイトバー。
// 閉じるとそのページ滞在中は再表示しない。
// CTA文言は遷移先ドメインから自動判定（「詳細を見る」の行き先不明を解消）。
// 非表示時は visibility:hidden でフォーカス対象からも外す。
export default function FloatingAffiliateBar({
  name,
  description,
  href,
  cta,
}: FloatingAffiliateBarProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shown = visible && !dismissed;

  return (
    <div
      data-placement="floating"
      className={`fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 transition-transform duration-500 ease-out ${
        shown ? "translate-y-0" : "invisible translate-y-[150%]"
      }`}
      aria-hidden={!shown}
    >
      <div className="catalog-card flex w-full max-w-lg items-center gap-3 border-ink/10 bg-paper-card p-3 shadow-lg sm:gap-4 sm:p-4">
        <div className="min-w-0 flex-1">
          <p className="nx-text-sm line-clamp-2 font-display text-ink">{name}</p>
          {description && (
            <p className="nx-text-xs line-clamp-2 font-body text-ink-soft">{description}</p>
          )}
        </div>
        <Link
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          tabIndex={shown ? undefined : -1}
          className="nx-text-sm flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-card bg-ink px-4 py-3 font-body text-paper transition-opacity hover:opacity-90"
        >
          {ctaLabelFor(href, cta)}
          <ExternalLink size={13} strokeWidth={1.75} />
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="閉じる"
          tabIndex={shown ? undefined : -1}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card text-ink-soft hover:text-ink"
        >
          <X size={18} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
