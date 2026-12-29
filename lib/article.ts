// 記事MDX本文から導線・注記判定に必要な情報を取り出すユーティリティ。
// リンクURL・価格は本文に既にあるものだけを再利用し、新規に生成しない。

export interface AffiliateCardData {
  name: string;
  description: string;
  href: string;
  amazonHref?: string;
  image?: string;
  cta?: string;
  amazonCta?: string;
  price?: string;
  badge?: string;
  /** 本文中の出現位置（0〜1）。末尾再掲の要否判定に使う */
  position: number;
}

const CARD_RE = /<AffiliateCard\b([\s\S]*?)\/>/g;
const ATTR_RE = /(\w+)="([^"]*)"/g;

/** MDX本文中の全AffiliateCardのpropsを出現順に抽出する */
export function extractAffiliateCards(content: string): AffiliateCardData[] {
  const cards: AffiliateCardData[] = [];
  for (const match of content.matchAll(CARD_RE)) {
    const attrs: Record<string, string> = {};
    for (const a of match[1].matchAll(ATTR_RE)) attrs[a[1]] = a[2];
    if (!attrs.name || !attrs.href) continue;
    cards.push({
      name: attrs.name,
      description: attrs.description ?? "",
      href: attrs.href,
      amazonHref: attrs.amazonHref,
      image: attrs.image,
      cta: attrs.cta,
      amazonCta: attrs.amazonCta,
      price: attrs.price,
      badge: attrs.badge,
      position: content.length ? (match.index ?? 0) / content.length : 0,
    });
  }
  return cards;
}

export type AffiliateProvider = "rakuten" | "amazon" | "a8" | "other";

export function affiliateProviderOf(href: string): AffiliateProvider {
  if (href.includes("amazon.co.jp") || href.includes("amzn.to")) return "amazon";
  if (href.includes("rakuten.co.jp")) return "rakuten";
  if (href.includes("a8.net")) return "a8";
  return "other";
}

export function isAffiliateHref(href: string): boolean {
  return affiliateProviderOf(href) !== "other";
}

/** 検索結果ページへ着地するリンクかどうか（CTA文言を「探す」に合わせるため） */
export function isSearchLanding(href: string): boolean {
  const decoded = (() => {
    try {
      return decodeURIComponent(href);
    } catch {
      return href;
    }
  })();
  return (
    decoded.includes("search.rakuten.co.jp") ||
    decoded.includes("amazon.co.jp/s?") ||
    decoded.includes("amazon.co.jp/s/")
  );
}

// 遷移先が分からない汎用文言。これらが指定されていたらドメイン判定文言へ置き換える。
const GENERIC_CTAS = new Set(["価格を確認する", "詳細を見る", "公式サイトで確認する"]);

/**
 * CTA文言を遷移先ドメインから決める。
 * 製品名入りなど具体的な指定文言はそのまま尊重し、汎用文言・未指定のときだけ自動生成する。
 */
export function ctaLabelFor(href: string, specified?: string): string {
  if (specified && !GENERIC_CTAS.has(specified.trim())) return specified;
  const search = isSearchLanding(href);
  switch (affiliateProviderOf(href)) {
    case "rakuten":
      return search ? "楽天市場で探す" : "楽天市場で価格を見る";
    case "amazon":
      return search ? "Amazonで探す" : "Amazonで価格を見る";
    case "a8":
      return "公式サイトで詳細を見る";
    default:
      return specified ?? "詳細を見る";
  }
}

/** 本文にアフィリエイトリンク（カード／A8バナー／テキストリンク）が含まれるか */
export function hasAffiliateLink(content: string): boolean {
  return (
    content.includes("<AffiliateCard") ||
    content.includes("a8.net") ||
    content.includes("rakuten.co.jp") ||
    content.includes("amazon.co.jp") ||
    content.includes("amzn.to")
  );
}

/** 本文にPR（広告）表記が既に書かれているか */
export function hasPrNotice(content: string): boolean {
  return /アフィリエイト広告を含みます|広告を含みます|PRを含みます|【PR】/.test(content);
}

// 実体験の明示マーカー。スコア／「実際に使ってみて」節に加え、本文の一人称の使用記述も拾う。
const EXPERIENCE_MARKERS = [
  "実際に使ってみて",
  "実際に使ってみました",
  "実際に使ってみた",
  "実際に購入",
  "買って使って",
  "購入して使って",
  "愛用して",
  "使っています",
  "使ってみたら",
  "試してみました",
  "試してみた",
];

const NOT_TRIED_MARKERS = [
  "実際に試していない",
  "実際に試していません",
  "実体験レビューではありません",
  "使ったことはありません",
];

export type ExperienceKind = "experienced" | "guide" | "declared-not-tried";

/**
 * 体験談の有無を判定する。
 * - スコアあり／体験マーカーあり → experienced
 * - 本文で未体験を明記済み → declared-not-tried（自動注記と重複させない）
 * - それ以外 → guide（冒頭にガイド注記を自動表示）
 */
export function experienceKindOf(content: string, hasScore: boolean): ExperienceKind {
  if (NOT_TRIED_MARKERS.some((m) => content.includes(m))) return "declared-not-tried";
  if (hasScore || EXPERIENCE_MARKERS.some((m) => content.includes(m))) return "experienced";
  return "guide";
}

// 健康系トピックの判定語。タイトル・説明・タグに対して照合する（本文全体だと誤爆するため）。
const HEALTH_KEYWORDS = [
  "睡眠",
  "寝つき",
  "腰痛",
  "肩こり",
  "首こり",
  "姿勢",
  "カビ",
  "サプリ",
  "カフェイン",
  "健康",
  "痛み",
  "痛い",
  "疲れ",
  "冷え",
  "むくみ",
  "花粉",
  "アレルギー",
  "乾燥肌",
  "目の疲れ",
  "耳鳴り",
  "血圧",
  "受診",
  "病院",
  "医療",
];

export function isHealthTopic(title: string, description: string, tags: string[] = []): boolean {
  const haystack = `${title} ${description} ${tags.join(" ")}`;
  return HEALTH_KEYWORDS.some((k) => haystack.includes(k));
}

/** 見出しテキストからアンカーIDを作る（目次とh2描画で同じ規則を使う） */
export function headingId(text: string): string {
  const slug = text
    .trim()
    .toLowerCase()
    .replace(/[\s　]+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "section";
}

export interface TocItem {
  id: string;
  text: string;
}

/** MDX本文のH2（## ）から目次を抽出する。コードブロック内は除外。 */
export function extractToc(content: string): TocItem[] {
  const items: TocItem[] = [];
  const seen = new Map<string, number>();
  let inCode = false;
  for (const line of content.split("\n")) {
    if (line.startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    // Markdownの強調・リンク記法を落として表示テキストにする
    const text = m[1]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    if (!text) continue;
    const base = headingId(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    items.push({ id: count === 0 ? base : `${base}-${count + 1}`, text });
  }
  return items;
}

/** price文字列（例: "3,380円（税込）※2026/7/29時点"）から金額だけを取り出す。取れなければnull */
export function parsePriceYen(price?: string): number | null {
  if (!price) return null;
  const m = price.replace(/,/g, "").match(/(\d+)\s*円/);
  return m ? Number(m[1]) : null;
}
