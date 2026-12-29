"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// サイト全体のクリックを監視し、A8.netのアフィリエイトリンク（または
// rel="sponsored" が付いたリンク）がクリックされたら、GA4へ
// affiliate_click イベントを送信する。
// MDX内の生のバナー<a>タグ、AffiliateCard、FloatingAffiliateBarなど、
// どの形のリンクでも一括で拾えるよう、記事側の修正なしで動く設計にしている。
export default function AffiliateClickTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      const rel = target.getAttribute("rel") || "";
      const isAffiliate =
        href.includes("a8.net") ||
        href.includes("rakuten.co.jp") ||
        href.includes("hb.afl.rakuten.co.jp") ||
        href.includes("amazon.co.jp") ||
        href.includes("amzn.to") ||
        rel.includes("sponsored");
      if (!isAffiliate || !window.gtag) return;

      const provider = href.includes("amazon.co.jp") || href.includes("amzn.to")
        ? "amazon"
        : href.includes("rakuten.co.jp")
          ? "rakuten"
          : href.includes("a8.net")
            ? "a8"
            : "other";

      // 位置情報：data-placement が付いた祖先（カード／追従バー／末尾再掲／コーナー等）を優先し、
      // 無いものはバナー画像リンクか本文テキストリンクかで判別する。
      const placement =
        target.closest("[data-placement]")?.getAttribute("data-placement") ||
        (target.querySelector("img") ? "banner" : "body-link");

      window.gtag("event", "affiliate_click", {
        link_url: href,
        page_path: window.location.pathname,
        link_text: target.textContent?.trim().slice(0, 60) || "",
        provider,
        placement,
      });
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
