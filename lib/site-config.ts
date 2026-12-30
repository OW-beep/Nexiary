export const siteConfig = {
  name: "Nexiary",
  tagline: "迷う・困るを、3分で解決する。",
  description:
    "買う前に迷う、使い方が分からない、地味に困る——暮らしの困りごとを解決する生活便利グッズから、ガジェット・Webサービス・AI・ゲームまで、その悩みを比較と手順で3分で解決するメディア「Nexiary」。実際に検索で読まれている悩みから逆算して記事を作っています。",
  // 独自ドメインに移行したら、Vercelの環境変数 NEXT_PUBLIC_SITE_URL にそのURLを入れるだけで
  // canonical/OGP/サイトマップ/構造化データのすべてに反映される（末尾スラッシュなし）。
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nexiary-phi.vercel.app").replace(/\/$/, ""),
  locale: "ja_JP",
  twitterHandle: "@Nexiary_",
  twitterUrl: "https://x.com/Nexiary_",
  // 運営者情報（E-E-A-T用）。既知事実のみを書く。ハンドルネームは未決定のため
  // 個人名は出さず「Nexiary運営者」とし、年代・分野・実績で実在感を担保する。
  author: {
    name: "Nexiary運営者",
    profile:
      "30〜40代の生活者目線で書いています。普段はIT・デジタル分野の仕事で、業務効率化やツール選び・比較検討に関わっています。暮らしの困りごとを解決するグッズは、実際に買って使ったうえで、良かった点も気になった点もそのまま書きます。Excel差分比較ツール「DiffFlow」の開発・運営と、生活の困りごとを扱うショート動画の制作も行っています。",
  },
  categories: [
    { slug: "ai", label: "AI" },
    { slug: "game", label: "ゲーム" },
    { slug: "gadget", label: "ガジェット" },
    { slug: "webservice", label: "Webサービス" },
    { slug: "lifehack", label: "生活便利グッズ" },
    { slug: "ranking", label: "比較・ランキング" },
    { slug: "review", label: "レビュー" },
    { slug: "howto", label: "使い方" },
  ] as const,
  // ヘッダー／ヒーローで前面に出すカテゴリの表示順。
  // categories配列の定義順（旧柱のAI・ゲーム先頭）とは切り離し、
  // 現在の柱である生活便利グッズ（lifehack）を先頭に置く。
  navCategorySlugs: ["lifehack", "ranking", "gadget", "howto"] as const,
  // サイト全体で浮かせる楽天アフィリエイトの導線。
  // hrefが空のうちは自動的に非表示（AdSense等と同じ「未設定なら出さない」方針）。
  rakuten: {
    enabled: true,
    label: "楽天で探す",
    description: "気になる発見を、楽天でチェック",
    href: process.env.NEXT_PUBLIC_RAKUTEN_URL ?? "",
  },
};

export type Category = (typeof siteConfig.categories)[number]["slug"];

// ヘッダー／ヒーロー表示用カテゴリ（navCategorySlugs順に解決済み）
export const navCategories = siteConfig.navCategorySlugs
  .map((slug) => siteConfig.categories.find((c) => c.slug === slug))
  .filter((c): c is (typeof siteConfig.categories)[number] => Boolean(c));

// frontmatterのカテゴリ値ゆれを正規カテゴリへ寄せる。
// 過去記事に定義外の "lifestyle"（4本）・"家電"（1本）があり、
// パンくず／BreadcrumbListが404のカテゴリURLを指していたため、読み込み時に吸収する。
// （記事MDX自体は書き換えず、表示・関連記事・サイトマップの全てで lifehack として扱う）
const CATEGORY_ALIASES: Record<string, Category> = {
  lifestyle: "lifehack",
  家電: "lifehack",
};

export function normalizeCategory(raw: string): Category {
  if (CATEGORY_ALIASES[raw]) return CATEGORY_ALIASES[raw];
  const found = siteConfig.categories.find((c) => c.slug === raw);
  return found ? found.slug : "lifehack";
}

export function categoryLabelOf(raw: string): string {
  const slug = normalizeCategory(raw);
  return siteConfig.categories.find((c) => c.slug === slug)?.label ?? slug;
}
