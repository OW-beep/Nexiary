import type { Metadata } from "next";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import ShelfClient from "@/components/ShelfClient";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "わたしの本棚｜あとで読みたい記事",
  description: "「本棚に入れる」で保存した記事の一覧です。保存はお使いのブラウザの中だけに残ります。",
  alternates: { canonical: "/shelf" },
  robots: { index: false, follow: true },
};

export default function ShelfPage() {
  const items = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    date: p.frontmatter.date,
    categoryLabel:
      siteConfig.categories.find((c) => c.slug === p.frontmatter.category)?.label ??
      p.frontmatter.category,
  }));

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "わたしの本棚" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">わたしの本棚</h1>
      <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-ink-soft">
        あとで読みたい記事を並べておく棚です。保存はお使いのブラウザの中だけに残り、
        アカウント登録などは要りません。
      </p>
      <div className="mt-8 max-w-3xl">
        <ShelfClient items={items} />
      </div>
    </Container>
  );
}
