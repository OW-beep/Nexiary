import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { getAllEnglishPosts } from "@/lib/posts-en";

// lastModified は「実際に内容が変わった日」だけを返す。
// ビルドのたびに new Date() を入れると、全URLが毎回「更新された」ことになり、
// 検索エンジンが更新日を信用しなくなってクロールの優先度が下がるため。
function toDate(d: string) {
  return new Date(`${d}T00:00:00+09:00`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const modifiedOf = (p: (typeof posts)[number]) => p.frontmatter.updated ?? p.frontmatter.date;
  const latest = posts.reduce(
    (max, p) => (modifiedOf(p) > max ? modifiedOf(p) : max),
    posts[0] ? modifiedOf(posts[0]) : "2026-07-01"
  );

  // 静的ページ：noindexの /search は載せない（矛盾シグナルになる）。
  // indexableな /diagnosis・/shelf は載せる。
  // lastmodは、記事の増減で中身が変わる一覧系（トップ・記事一覧・サイトマップ）だけ
  // 最新記事日とし、規約等の固定ページは省略する（記事公開のたびに「更新」扱いにしない）。
  const dynamicStaticPages = ["", "/posts", "/category", "/site-map", "/log"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: toDate(latest),
  }));
  const fixedStaticPages = [
    "/diagnosis",
    "/shelf",
    "/about",
    "/guides",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/tools",
    "/tools/diffflow",
  ].map((path) => ({ url: `${siteConfig.url}${path}` }));

  const categoryPages = siteConfig.categories
    .filter((c) => posts.some((p) => p.frontmatter.category === c.slug))
    .map((c) => ({
      url: `${siteConfig.url}/category/${c.slug}`,
      lastModified: toDate(
        posts.filter((p) => p.frontmatter.category === c.slug).map(modifiedOf).sort().reverse()[0]
      ),
    }));

  const tagPages = getAllTags()
    .filter((tag) => posts.filter((p) => p.frontmatter.tags?.includes(tag)).length >= 3)
    .map((tag) => ({
      url: `${siteConfig.url}/tag/${encodeURIComponent(tag)}`,
      lastModified: toDate(
        posts
          .filter((p) => p.frontmatter.tags?.includes(tag))
          .map(modifiedOf)
          .sort()
          .reverse()[0]
      ),
    }));

  const postPages = posts.map((post) => ({
    url: `${siteConfig.url}/posts/${post.slug}`,
    lastModified: toDate(modifiedOf(post)),
  }));

  const englishPosts = getAllEnglishPosts();
  const englishPages = [
    {
      url: `${siteConfig.url}/en`,
      ...(englishPosts[0]
        ? { lastModified: toDate(englishPosts[0].frontmatter.updated ?? englishPosts[0].frontmatter.date) }
        : {}),
    },
    ...englishPosts.map((p) => ({
      url: `${siteConfig.url}/en/posts/${p.slug}`,
      lastModified: toDate(p.frontmatter.updated ?? p.frontmatter.date),
    })),
  ];

  return [
    ...dynamicStaticPages,
    ...fixedStaticPages,
    ...categoryPages,
    ...tagPages,
    ...postPages,
    ...englishPages,
  ];
}
