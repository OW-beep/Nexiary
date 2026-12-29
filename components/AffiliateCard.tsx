import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ctaLabelFor } from "@/lib/article";

interface AffiliateCardProps {
  id?: string; // ページ内リンク（記事冒頭の「おすすめを先に見る」）用のアンカー
  name: string;
  description: string;
  href: string; // ASPの発行するアフィリエイトリンク（楽天等）
  amazonHref?: string; // Amazonアソシエイトのリンク（tag=nexiary-22を含むURL）
  image?: string; // 商品サムネイル画像（ASPが発行するトラッキング画像URLをそのまま渡す想定）
  cta?: string;
  amazonCta?: string;
  price?: string;
  badge?: string; // 例: "No.1" "編集部おすすめ"
  placement?: string; // 計測用：card（本文）/ end-card（末尾再掲）など
}

// 記事MDX内で <AffiliateCard name="..." href="..." image="..." amazonHref="..." /> の形で使用する想定。
// CTA文言は遷移先ドメインから自動判定する（楽天→「楽天市場で価格を見る／探す」等）。
// 「価格を確認する」のような行き先不明の汎用文言が指定されていても置き換える。
// ボタンは高さ48px以上を確保し、文字サイズは記事の文字サイズ切替（--nx-font-scale）に連動する。
export default function AffiliateCard({
  id,
  name,
  description,
  href,
  amazonHref,
  image,
  cta,
  amazonCta,
  price,
  badge,
  placement = "card",
}: AffiliateCardProps) {
  return (
    <div
      id={id}
      data-placement={placement}
      className="catalog-card not-prose my-6 flex scroll-mt-32 flex-col gap-4 p-5 sm:flex-row sm:items-center"
    >
      {image && (
        <Link
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="shrink-0 self-center overflow-hidden rounded-card border border-line bg-white"
        >
          {/* ASPのトラッキング画像URLをそのまま表示。next/imageの最適化を通さず生画像として扱う */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={name}
            width={112}
            height={112}
            loading="lazy"
            decoding="async"
            className="h-28 w-28 object-contain"
          />
        </Link>
      )}
      <div className="min-w-0 flex-1">
        {badge && <span className="index-tab mb-2">{badge}</span>}
        <p className="nx-text-lg font-display leading-snug text-ink">{name}</p>
        <p className="nx-text-sm mt-1 font-body text-ink-soft">{description}</p>
        {price && (
          <p className="nx-text-base mt-2 font-body font-semibold text-stamp">{price}</p>
        )}
      </div>
      <div className="flex shrink-0 flex-col gap-2">
        <Link
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="nx-text-sm flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-stamp px-5 py-3 font-body font-medium text-paper transition-opacity hover:opacity-90"
        >
          {ctaLabelFor(href, cta)}
          <ExternalLink size={14} strokeWidth={1.75} />
        </Link>
        {amazonHref && (
          <Link
            href={amazonHref}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="nx-text-sm flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-line px-5 py-3 font-body font-medium text-ink transition-colors hover:border-stamp hover:text-stamp"
          >
            {ctaLabelFor(amazonHref, amazonCta)}
            <ExternalLink size={14} strokeWidth={1.75} />
          </Link>
        )}
      </div>
    </div>
  );
}
