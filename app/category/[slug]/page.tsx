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

const CATEGORY_INTROS: Record<string, string> = {
  lifehack:
    "暮らしの小さな困りごとを解決する生活便利グッズの記事です。実際に買って使った体験談と、買わなくていいケースまで含めて、失敗しない選び方をまとめています。困りごとの種類別に読みたい方は、困りごと別ガイドもどうぞ。",
  gadget:
    "ガジェット・デジタル機器のレビューと選び方の記事です。スペックの羅列ではなく、実際に使って分かった使い勝手と、用途に合う・合わないの線引きを中心に書いています。",
  ranking:
    "複数製品を比べた比較・ランキング記事です。結論を先に示し、価格・性能・使いやすさの根拠を表で確認できる形にしています。",
  review:
    "実際に購入して使った製品のレビュー記事です。良かった点だけでなく、気になった点や向いていないケースもあわせて書いています。",
  howto:
    "使い方・交換手順・設定方法のガイド記事です。作業前に確認すべき型番やサイズ、失敗しやすいポイントを手順と一緒にまとめています。",
  webservice:
    "Webサービスの料金・機能・向き不向きを整理した記事です。公式情報を確認したうえで、無料で足りるケースと有料化する意味があるケースを分けています。",
  ai: "AIツール・AIサービスの使い方と料金の記事です。実際に試した範囲で、できることと注意点を整理しています。",
  game:
    "ゲーム環境・周辺機器の記事です。長時間プレイでの疲れや操作感など、実際に使って分かった点を中心にまとめています。",
};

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
      {CATEGORY_INTROS[category.slug] && (
        <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-ink-soft">
          {CATEGORY_INTROS[category.slug]}
        </p>
      )}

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
