import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getPostBySlug } from "@/lib/posts";

export const metadata: Metadata = {
  title: "困りごと別ガイド｜掃除・防災・収納・睡眠・デスク環境",
  description:
    "Nexiaryの記事を困りごと別に束ねたガイドです。掃除・水回り、防災・安全、収納・片付け、睡眠・冷え、デスク・在宅ワークの順に、読む順番つきで紹介します。",
  alternates: { canonical: "/guides" },
};

// 既存記事を困りごと別に束ね、読む順番（困りごとの確認→対策→維持）で並べる。
// 記事の追加・削除に追随できるよう、存在しないslugは自動で除外する。
const SECTIONS: { title: string; intro: string; slugs: string[] }[] = [
  {
    title: "掃除・水回りの困りごと",
    intro:
      "カビや臭い、排水口の詰まりは、汚れてから落とすより「汚れにくい状態を保つ」ほうが手間も費用も小さくなります。予防→日常の掃除→消耗品の交換の順に読むのがおすすめです。",
    slugs: [
      "bath-mold-prevention-guide",
      "flushable-toilet-brush-guide",
      "bos-deodorizing-bag-guide",
      "copper-drain-strainer-guide",
      "humidifier-cleaning-guide",
      "drain-pipe-cleaner-guide",
    ],
  },
  {
    title: "防災・住まいの安全",
    intro:
      "地震・停電への備えは、大きな買い物より先に、家具の転倒防止や夜間の明かりなど「今すぐ付けられるもの」から固めるのが現実的です。住まいの固定→停電対策→点検の順にどうぞ。",
    slugs: [
      "seismic-gel-mat-guide",
      "cabinet-earthquake-latch-guide",
      "glass-shatter-film-guide",
      "blackout-light-guide",
      "glow-tape-blackout-guide",
      "smoke-alarm-replacement-guide",
    ],
  },
  {
    title: "収納・片付け・衣類まわり",
    intro:
      "収納は「しまう場所を増やす」より、出し入れの手間を減らす道具選びで変わります。季節物の圧縮・保管から、日常の小さな散らかり対策へ進む順番です。",
    slugs: [
      "clothing-compression-bag-guide",
      "futon-dryer-guide",
      "boots-keeper-guide",
      "hanger-stopper-guide",
      "chair-leg-felt-cap-guide",
    ],
  },
  {
    title: "睡眠・冷え・体の不調",
    intro:
      "眠れない、冷える、といった困りごとは原因が一つとは限りません。音・温度・体の冷えのどれが主因かを見分けながら、負担の小さい対策から試してください。症状が続く場合は医療機関への相談もあわせて検討を。",
    slugs: [
      "moldex-earplug-sleep-guide",
      "haramaki-guide",
      "rechargeable-yutanpo-guide",
      "mouth-tape-sleep-guide",
      "neckband-sound-collector-guide",
    ],
  },
  {
    title: "デスク・在宅ワーク環境",
    intro:
      "長時間座る仕事では、椅子・机・小物の積み重ねが疲れ方を変えます。姿勢の土台→作業道具→細部の改善の順に読むと、買い替えの優先順位が付けやすくなります。",
    slugs: [
      "lumbar-support-cushion-guide",
      "flexispot-standing-desk-guide",
      "usb-desk-light-setup-guide",
      "transparent-desk-mat-review",
      "folding-bluetooth-keyboard-comparison",
    ],
  },
];

export default function GuidesPage() {
  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "困りごと別ガイド" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">困りごと別ガイド</h1>
      <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-ink-soft">
        Nexiaryの記事を、困りごとの種類ごとに束ねました。各テーマとも、まず困りごとの正体を確認し、次に対策を選び、最後に維持の仕方まで読める順番に並べています。気になるテーマからどうぞ。
      </p>

      {SECTIONS.map((section) => {
        const posts = section.slugs
          .map((slug) => getPostBySlug(slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p && !p.frontmatter.draft));
        if (posts.length === 0) return null;
        return (
          <section key={section.title} className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl text-ink">{section.title}</h2>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">{section.intro}</p>
            <ol className="mt-5 flex flex-col gap-4">
              {posts.map((post, i) => (
                <li key={post.slug} className="catalog-card p-5">
                  <span className="index-tab">STEP {i + 1}</span>
                  <h3 className="mt-2 font-display text-base leading-snug text-ink">
                    <Link href={`/posts/${post.slug}`} className="hover:text-stamp">
                      {post.frontmatter.title}
                    </Link>
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-ink-soft">
                    {post.frontmatter.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </Container>
  );
}
