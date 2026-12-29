import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import { getAllPosts, paginate } from "@/lib/posts";

// ページごとに自己canonical＋ページ番号入りタイトルにする。
// 旧実装は ?page=2 でも canonical が1ページ目を指し、2ページ目以降が
// 正規化されてインデックス対象から外れていた。
export function generateMetadata({
  searchParams,
}: {
  searchParams: { page?: string };
}): Metadata {
  const page = Number(searchParams.page ?? "1") || 1;
  return {
    title: page > 1 ? `記事一覧（${page}ページ目）` : "記事一覧",
    description: "Nexiaryのすべての記事を新着順に掲載しています。",
    alternates: { canonical: page > 1 ? `/posts?page=${page}` : "/posts" },
  };
}

export default function PostsPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = Number(searchParams.page ?? "1") || 1;
  const { items, currentPage, totalPages, isOutOfRange } = paginate(getAllPosts(), page);
  if (isOutOfRange) notFound();

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "記事一覧" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">記事一覧</h1>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </ul>

      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/posts" />
    </Container>
  );
}
