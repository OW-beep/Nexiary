import type { Metadata } from "next";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "@/components/SearchClient";
import { siteConfig } from "@/lib/site-config";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "サイト内検索",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const items = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    description: p.frontmatter.description,
    category: p.frontmatter.category,
    categoryLabel:
      siteConfig.categories.find((c) => c.slug === p.frontmatter.category)?.label ??
      p.frontmatter.category,
    date: p.frontmatter.date,
    tags: p.frontmatter.tags ?? [],
  }));

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "検索" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">サイト内検索</h1>
      <div className="mt-8 max-w-xl">
        <SearchClient items={items} initialQuery={searchParams.q ?? ""} />
      </div>
      <div className="mt-6 flex max-w-xl flex-wrap items-center gap-2">
        <span className="font-body text-xs text-ink-soft">よく探されている言葉：</span>
        {["コントローラー 親指 痛い", "スマートウォッチ c60", "firetv リモコンなくした", "マウスソール", "加湿器", "ポケットwifi 月額なし"].map(
          (kw) => (
            <a
              key={kw}
              href={`/search?q=${encodeURIComponent(kw)}`}
              className="rounded-card border border-line px-2.5 py-1 font-body text-xs text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
            >
              {kw}
            </a>
          ),
        )}
      </div>
    </Container>
  );
}
