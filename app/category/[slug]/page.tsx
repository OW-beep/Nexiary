import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import { siteConfig } from "@/lib/site-config";
import { getPostsByCategory, paginate } from "@/lib/posts";

export function generateStaticParams() {
  return siteConfig.categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { page?: string };
}): Metadata {
  const category = siteConfig.categories.find((c) => c.slug === params.slug);
  if (!category) return {};
  const page = Number(searchParams.page ?? "1") || 1;
  return {
    title:
      page > 1
        ? `${category.label}の記事一覧（${page}ページ目）`
        : `${category.label}の記事一覧`,
    description: `${siteConfig.name}の「${category.label}」カテゴリの記事一覧です。実際に使ってみたレビュー、選び方、使い方のガイドを新着順にまとめています。`,
    // ページごとに自己canonical（旧実装は全ページ1ページ目を指していた）
    alternates: {
      canonical:
        page > 1 ? `/category/${category.slug}?page=${page}` : `/category/${category.slug}`,
    },
  };
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { page?: string };
}) {
  const category = siteConfig.categories.find((c) => c.slug === params.slug);
  if (!category) notFound();

  const page = Number(searchParams.page ?? "1") || 1;
  const { items, currentPage, totalPages, isOutOfRange } = paginate(
    getPostsByCategory(category.slug),
    page
  );
  if (isOutOfRange) notFound();

  return (
    <Container className="py-12">
      <Breadcrumbs
        items={[
          { label: "ホーム", href: "/" },
          { label: "カテゴリ一覧", href: "/category" },
          { label: category.label },
        ]}
      />
      <h1 className="mt-4 font-display text-3xl text-ink">{category.label}</h1>

      {items.length === 0 ? (
        <p className="mt-8 font-body text-sm text-ink-soft">
          このカテゴリの記事はまだありません。
        </p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        basePath={`/category/${category.slug}`}
      />
    </Container>
  );
}
