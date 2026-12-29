import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import type { Post, PostFrontmatter } from "./types";
import { normalizeCategory } from "./site-config";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function readSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

function readPost(slug: string): Post {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const frontmatter = data as PostFrontmatter;
  // カテゴリ値ゆれ（lifestyle／家電）を正規カテゴリへ寄せる。
  // パンくず・カテゴリ一覧・関連記事・サイトマップの全てで一貫させるため読み込み時に吸収する。
  frontmatter.category = normalizeCategory(String(frontmatter.category ?? ""));
  return { slug, frontmatter, content };
}

/** 未来日付（日本時間の当日0時より先）かどうか。個別ページの直接URL表示防止にも使う。 */
export function isFuturePost(post: Post): boolean {
  return new Date(`${post.frontmatter.date}T00:00:00+09:00`).getTime() > Date.now();
}

// 本番公開用：draft記事とタイムゾーン考慮の未来日付を除外し、新着順に並べる
// 日付は「日本時間のその日の0時」を基準に判定する。
// （UTC基準のままだと、日本ではもう当日なのにVercelのビルド時刻（UTC）的にはまだ前日、
// 　という理由で一覧・トップページにだけ反映されない現象が起きるため）
// ファイル読み込み＋パースはモジュールレベルでメモ化する
// （記事ページごとに153本を読み直すとビルドが大幅に遅くなるため）。
// draft・未来日の判定は呼び出しごとに行うので、公開時刻を過ぎれば反映される。
let rawPostsCache: Post[] | null = null;
function readAllRawPosts(): Post[] {
  if (!rawPostsCache) rawPostsCache = readSlugs().map(readPost);
  return rawPostsCache;
}

export function getAllPosts(): Post[] {
  return readAllRawPosts()
    .filter((p) => !p.frontmatter.draft && !isFuturePost(p))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
    );
}

export function getPostBySlug(slug: string): Post | null {
  const slugs = readSlugs();
  if (!slugs.includes(slug)) return null;
  return readPost(slug);
}

export function getPostsByCategory(category: string): Post[] {
  const slug = normalizeCategory(category);
  return getAllPosts().filter((p) => p.frontmatter.category === slug);
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((p) => p.frontmatter.tags?.includes(tag));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  getAllPosts().forEach((p) => p.frontmatter.tags?.forEach((t) => tags.add(t)));
  return Array.from(tags);
}

/** タグごとの記事数。3記事未満のnoindexタグページへリンクしない判定に使う。 */
export const getTagCounts = cache((): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const p of getAllPosts()) {
    for (const t of p.frontmatter.tags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return counts;
});

// ---------------------------------------------------------------------------
// 関連記事（全体割当方式）
//
// 旧ロジック（同カテゴリ+10点・同点は新着順）は、最新記事が全記事の関連枠を
// 独占し、36本が一度も露出しない状態だった。そこで全記事分を一括計算し、
// 露出回数を数えながら割り当てることで「露出0」を構造的に無くす。
//
// score = Σ idf(共通タグ)×2（希少な一致を重く、太いタグは軽く）
//       + 同カテゴリ 1.5（横断を潰さない微加点）
//       + タイトル/説明の文字bigram類似度×10
//       + AffiliateCardあり 0.7 / NexiaryScoreあり 0.5（収益・信頼記事へ寄せる）
//       + 被リンク不足ボーナス（本文入次数0:+3 / 1:+1.5 / 2:+0.5）
//       - 露出済み回数×0.8（割当の均し）
// 除外: 本文で既にリンク済み／前後ナビと同一の記事（枠の重複をなくす）
// 枠は3本。うち1枠は「救済枠」として、被リンク不足（入次数0〜1）かつ
// 露出の少ない記事を優先的に入れる。
// ---------------------------------------------------------------------------

function bigrams(text: string): Set<string> {
  const normalized = text.replace(/[\s　・｜|【】「」（）()、。：:！!？?]/g, "");
  const set = new Set<string>();
  for (let i = 0; i + 1 < normalized.length; i++) set.add(normalized.slice(i, i + 2));
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const x of a) if (b.has(x)) intersection++;
  return intersection / (a.size + b.size - intersection);
}

/** 本文中の /posts/<slug> リンク先一覧 */
function bodyLinkedSlugs(content: string): Set<string> {
  const slugs = new Set<string>();
  for (const m of content.matchAll(/\/posts\/([a-z0-9-]+)/g)) slugs.add(m[1]);
  return slugs;
}

// 全体割当は重い計算のためモジュールレベルでメモ化する
// （React cacheはリクエスト単位で、SSGでは記事ページごとに再計算されてしまう）。
let relatedMapCache: { signature: string; map: Map<string, Post[]> } | null = null;

function computeRelatedMap(): Map<string, Post[]> {
  const signature = getAllPosts()
    .map((p) => `${p.slug}:${p.frontmatter.updated ?? p.frontmatter.date}:${p.content.length}`)
    .join("|");
  if (relatedMapCache?.signature === signature) return relatedMapCache.map;
  const map = buildRelatedMap();
  relatedMapCache = { signature, map };
  return map;
}

function buildRelatedMap(): Map<string, Post[]> {
  const posts = getAllPosts();
  const bySlug = new Map(posts.map((p) => [p.slug, p]));

  // タグIDF
  const tagDf = getTagCounts();
  const idf = (tag: string) =>
    Math.min(2.5, Math.log((posts.length + 1) / ((tagDf.get(tag) ?? 0) + 1)) + 0.1);

  // 本文被リンク数（入次数）
  const indegree = new Map<string, number>(posts.map((p) => [p.slug, 0]));
  const outlinks = new Map<string, Set<string>>();
  for (const p of posts) {
    const links = bodyLinkedSlugs(p.content);
    links.delete(p.slug);
    outlinks.set(p.slug, links);
    for (const target of links) {
      if (indegree.has(target)) indegree.set(target, (indegree.get(target) ?? 0) + 1);
    }
  }

  const grams = new Map(
    posts.map((p) => [p.slug, bigrams(`${p.frontmatter.title} ${p.frontmatter.description}`)])
  );

  const scoreOf = (from: Post, to: Post, exposure: Map<string, number>): number => {
    const fromTags = new Set(from.frontmatter.tags ?? []);
    let score = 0;
    for (const t of to.frontmatter.tags ?? []) {
      if (fromTags.has(t)) score += idf(t) * 2;
    }
    if (to.frontmatter.category === from.frontmatter.category) score += 1.5;
    score += jaccard(grams.get(from.slug)!, grams.get(to.slug)!) * 10;
    if (to.content.includes("<AffiliateCard")) score += 0.7;
    if (to.frontmatter.nexiaryScore) score += 0.5;
    const indeg = indegree.get(to.slug) ?? 0;
    score += indeg === 0 ? 3 : indeg === 1 ? 1.5 : indeg === 2 ? 0.5 : 0;
    score -= (exposure.get(to.slug) ?? 0) * 0.8;
    return score;
  };

  const exposure = new Map<string, number>(posts.map((p) => [p.slug, 0]));
  const result = new Map<string, Post[]>();

  // 古い記事から割り当てる（新着が露出を総取りしないように）。
  // 同日はslug順で決定的にする。
  const order = [...posts].sort(
    (a, b) => a.frontmatter.date.localeCompare(b.frontmatter.date) || a.slug.localeCompare(b.slug)
  );

  // 1パス目：全記事に本枠2本を割り当てる
  const candidatesOf = new Map<string, Post[]>();
  for (const post of order) {
    const { newer, older } = getPrevNextPosts(post);
    const excluded = new Set<string>([
      post.slug,
      ...(outlinks.get(post.slug) ?? []),
      ...(newer ? [newer.slug] : []),
      ...(older ? [older.slug] : []),
    ]);
    const candidates = posts.filter((p) => !excluded.has(p.slug));
    candidatesOf.set(post.slug, candidates);
    const picked = candidates
      .map((c) => ({ post: c, score: scoreOf(post, c, exposure) }))
      .sort(
        (a, b) =>
          b.score - a.score ||
          (exposure.get(a.post.slug) ?? 0) - (exposure.get(b.post.slug) ?? 0) ||
          a.post.slug.localeCompare(b.post.slug)
      )
      .slice(0, 2)
      .map((c) => c.post);
    for (const p of picked) exposure.set(p.slug, (exposure.get(p.slug) ?? 0) + 1);
    result.set(post.slug, picked);
  }

  // 2パス目：救済枠1本。本枠の露出状況を見てから割り当てることで、
  // 「露出0の記事」→「被リンク不足（入次数0〜1）の記事」の順に優先的に拾う。
  // 実データ（151本）で露出0が0本になることを確認済みの方式。
  for (const post of order) {
    const picked = result.get(post.slug)!;
    const rest = (candidatesOf.get(post.slug) ?? []).filter((c) => !picked.includes(c));
    const pool =
      rest.filter((c) => (exposure.get(c.slug) ?? 0) === 0).length > 0
        ? rest.filter((c) => (exposure.get(c.slug) ?? 0) === 0)
        : rest.filter((c) => (indegree.get(c.slug) ?? 0) <= 1).length > 0
          ? rest.filter((c) => (indegree.get(c.slug) ?? 0) <= 1)
          : rest;
    const third = pool
      .map((c) => ({ post: c, score: scoreOf(post, c, exposure) }))
      .sort(
        (a, b) =>
          (exposure.get(a.post.slug) ?? 0) - (exposure.get(b.post.slug) ?? 0) ||
          b.score - a.score ||
          a.post.slug.localeCompare(b.post.slug)
      )[0]?.post;
    if (third) {
      picked.push(third);
      exposure.set(third.slug, (exposure.get(third.slug) ?? 0) + 1);
    }
  }

  // 最終保証：それでも露出0の記事があれば、最も露出の多い枠と差し替える。
  // （記事数が少なく枠が足りない極端なケース以外では通常ここに来ない）
  for (const post of posts) {
    if ((exposure.get(post.slug) ?? 0) > 0) continue;
    let bestHost: string | null = null;
    let bestVictim: Post | null = null;
    for (const [hostSlug, related] of result) {
      if (hostSlug === post.slug || related.includes(post)) continue;
      const host = bySlug.get(hostSlug)!;
      if (outlinks.get(hostSlug)?.has(post.slug)) continue;
      for (const victim of related) {
        if ((exposure.get(victim.slug) ?? 0) <= 1) continue;
        if (
          !bestVictim ||
          scoreOf(host, post, exposure) > scoreOf(bySlug.get(bestHost!)!, post, exposure)
        ) {
          bestHost = hostSlug;
          bestVictim = victim;
        }
      }
    }
    if (bestHost && bestVictim) {
      const related = result.get(bestHost)!;
      related[related.indexOf(bestVictim)] = post;
      exposure.set(bestVictim.slug, (exposure.get(bestVictim.slug) ?? 1) - 1);
      exposure.set(post.slug, 1);
    }
  }

  return result;
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const related = computeRelatedMap().get(post.slug) ?? [];
  return related.slice(0, limit);
}

// 前後記事：同カテゴリの新着順リストでの前後を返す（回遊用）。
// 同カテゴリに他の記事がない場合は全記事リストでの前後にフォールバックする。
export function getPrevNextPosts(post: Post): { newer: Post | null; older: Post | null } {
  const sameCategory = getAllPosts().filter(
    (p) => p.frontmatter.category === post.frontmatter.category
  );
  const list = sameCategory.length > 1 ? sameCategory : getAllPosts();
  const idx = list.findIndex((p) => p.slug === post.slug);
  if (idx === -1) return { newer: null, older: null };
  return {
    newer: idx > 0 ? list[idx - 1] : null,
    older: idx < list.length - 1 ? list[idx + 1] : null,
  };
}

// 人気記事：frontmatterのpopular（1が最上位）で手動指定。
// アクセス解析（GA4等）と連携する場合は、ここをAPI/JSON集計結果に差し替える
export function getPopularPosts(limit = 5): Post[] {
  const all = getAllPosts();
  const ranked = all.filter((p) => typeof p.frontmatter.popular === "number");
  const rest = all.filter((p) => typeof p.frontmatter.popular !== "number");
  ranked.sort((a, b) => (a.frontmatter.popular ?? 0) - (b.frontmatter.popular ?? 0));
  return [...ranked, ...rest].slice(0, limit);
}

// 館内散歩の候補をサーバー側で絞る。
// 全記事リストをクライアントへ渡さず、slugハッシュで決定的に回転させた12本だけを渡す。
// 初期表示の3本はSSRで描画されるため、クローラーにもリンクが見える。
export function getStrollCandidates(currentSlug: string, poolSize = 12): Post[] {
  const posts = getAllPosts().filter((p) => p.slug !== currentSlug);
  if (posts.length <= poolSize) return posts;
  let hash = 0;
  for (const ch of currentSlug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const start = hash % posts.length;
  const pool: Post[] = [];
  for (let i = 0; i < poolSize; i++) pool.push(posts[(start + i) % posts.length]);
  return pool;
}

// 一覧の1ページ件数。9件だと記事一覧が17ページの直列になり古い記事が深く沈むため18件に。
export const POSTS_PER_PAGE = 18;

export function paginate<T>(items: T[], page: number, perPage = POSTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    // 範囲外ページ（?page=999等）を200で丸めず、呼び出し側で404にできるようにする
    isOutOfRange: page < 1 || page > totalPages,
  };
}
