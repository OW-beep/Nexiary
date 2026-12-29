import type { Metadata } from "next";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "@/components/SearchClient";
import { categoryLabelOf } from "@/lib/site-config";
import { getAllPosts, getPopularPosts } from "@/lib/posts";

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
  const toItem = (p: ReturnType<typeof getAllPosts>[number]) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    description: p.frontmatter.description,
    category: p.frontmatter.category,
    categoryLabel: categoryLabelOf(p.frontmatter.category),
    date: p.frontmatter.date,
    tags: p.frontmatter.tags ?? [],
  });
  const items = getAllPosts().map(toItem);
  const fallbackItems = getPopularPosts(5).map(toItem);

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "検索" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">サイト内検索</h1>
      <div className="mt-8 max-w-xl">
        <SearchClient
          items={items}
          initialQuery={searchParams.q ?? ""}
          fallbackItems={fallbackItems}
        />
      </div>
      <div className="mt-6 flex max-w-xl flex-wrap items-center gap-2">
        <span className="font-body text-xs text-ink-soft">よく探されている言葉：</span>
        {/* 例示は全て実データでヒットすることを確認済み（AND検索前提）。
            旧例示の「firetv リモコンなくした」「ポケットwifi 月額なし」は0件だったため語尾を調整した。 */}
        {["コントローラー 親指 痛い", "スマートウォッチ c60", "firetv リモコン", "マウスソール", "加湿器", "ポケットwifi 月額"].map(
          (kw) => (
            <a
              key={kw}
              href={`/search?q=${encodeURIComponent(kw)}`}
              className="flex min-h-[40px] items-center rounded-card border border-line px-3 py-1.5 font-body text-sm text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
            >
              {kw}
            </a>
          ),
        )}
      </div>
    </Container>
  );
}
