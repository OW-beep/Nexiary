import Link from "next/link";
import { Search } from "lucide-react";
import Container from "./Container";
import { navCategories, siteConfig } from "@/lib/site-config";

// ヘッダーの主要カテゴリは柱（生活便利グッズ）先頭の明示リスト。
// 旧実装は categories.slice(0,4) でAI／ゲーム／ガジェット／Webサービスが出ており、
// 最大カテゴリの生活便利グッズがヘッダーに存在しなかった。
const primaryNav = navCategories;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper-card/95 backdrop-blur">
      {/* 目録カードの見出し行を模した最上部の細いバー（スマホでは記事冒頭を圧縮するため非表示） */}
      <div className="hidden border-b border-line/70 bg-ink py-1 text-center font-mono text-[11px] tracking-widest text-paper sm:block">
        DAILY DISCOVERY LOG — 毎日更新
      </div>
      <Container className="flex items-center justify-between py-3 sm:py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold text-ink">
            Nexiary
          </span>
          <span className="hidden font-mono text-xs text-ink-soft sm:inline">
            /nek-si-ary/
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="カテゴリ">
          {primaryNav.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="font-body text-sm text-ink-soft transition-colors hover:text-stamp"
            >
              {c.label}
            </Link>
          ))}
          <Link
            href="/category"
            className="font-body text-sm text-ink-soft transition-colors hover:text-stamp"
          >
            すべて
          </Link>
          <Link
            href="/diagnosis"
            className="font-body text-sm text-ink-soft transition-colors hover:text-stamp"
          >
            診断
          </Link>
          <Link
            href="/shelf"
            className="font-body text-sm text-ink-soft transition-colors hover:text-stamp"
          >
            本棚
          </Link>
        </nav>

        <Link
          href="/search"
          aria-label="サイト内検索"
          className="flex h-11 w-11 items-center justify-center rounded-card border border-line text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
        >
          <Search size={18} strokeWidth={1.75} />
        </Link>
      </Container>

      {/* モバイル用カテゴリバー：横スクロールで全カテゴリ＋診断へ届くようにする。
          旧実装はモバイルにナビ自体がなく、カテゴリへはフッター経由でしか行けなかった。 */}
      <nav
        className="flex gap-2 overflow-x-auto border-t border-line/70 px-4 py-2 md:hidden"
        aria-label="カテゴリ（モバイル）"
      >
        {[...primaryNav, ...siteConfig.categories.filter((c) => !primaryNav.some((n) => n.slug === c.slug))].map(
          (c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="flex min-h-[40px] shrink-0 items-center rounded-full border border-line bg-paper px-3.5 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
            >
              {c.label}
            </Link>
          )
        )}
        <Link
          href="/diagnosis"
          className="flex min-h-[40px] shrink-0 items-center rounded-full border border-stamp/40 bg-stamp/5 px-3.5 font-body text-sm text-stamp"
        >
          困りごと診断
        </Link>
        <Link
          href="/shelf"
          className="flex min-h-[40px] shrink-0 items-center rounded-full border border-line bg-paper px-3.5 font-body text-sm text-ink"
        >
          本棚
        </Link>
      </nav>
    </header>
  );
}
