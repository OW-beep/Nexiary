import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import AdSlot from "@/components/AdSlot";
import AffiliateCard from "@/components/AffiliateCard";
import YouTubeShort from "@/components/YouTubeShort";
import ShareButtons from "@/components/ShareButtons";
import BookmarkButton from "@/components/BookmarkButton";
import StampRecorder from "@/components/StampRecorder";
import PollCard from "@/components/PollCard";
import { readingMinutes } from "@/lib/reading-time";
import PrevNextNav from "@/components/PrevNextNav";
import PopularPosts from "@/components/PopularPosts";
import FloatingAffiliateBar from "@/components/FloatingAffiliateBar";
import ReadingPulse from "@/components/ReadingPulse";
import ReadingProgress from "@/components/ReadingProgress";
import ListenButton from "@/components/ListenButton";
import FontSizeToggle from "@/components/FontSizeToggle";
import StrollNext from "@/components/StrollNext";
import AudioGuide from "@/components/AudioGuide";
import FaqSection from "@/components/FaqSection";
import NexiaryScoreCard from "@/components/NexiaryScoreCard";
import AuthorBio from "@/components/AuthorBio";
import RankingList from "@/components/mdx/RankingList";
import RadarCompare from "@/components/mdx/RadarCompare";
import AncWaveDiagram from "@/components/mdx/AncWaveDiagram";
import SpecBarChart from "@/components/mdx/SpecBarChart";
import CostMatrix from "@/components/mdx/CostMatrix";
import PenTabletDiagram from "@/components/mdx/PenTabletDiagram";
import ResponseTimeDiagram from "@/components/mdx/ResponseTimeDiagram";
import BackupRuleDiagram from "@/components/mdx/BackupRuleDiagram";
import PostureDiagram from "@/components/mdx/PostureDiagram";
import FocusDipChart from "@/components/mdx/FocusDipChart";
import TwoColumnCompare from "@/components/mdx/TwoColumnCompare";
import ControllerGripDiagram from "@/components/mdx/ControllerGripDiagram";
import EarFitDiagram from "@/components/mdx/EarFitDiagram";
import RewardScheduleChart from "@/components/mdx/RewardScheduleChart";
import DomainStructureDiagram from "@/components/mdx/DomainStructureDiagram";
import MailForwardDiagram from "@/components/mdx/MailForwardDiagram";
import PageSpeedBounceDiagram from "@/components/mdx/PageSpeedBounceDiagram";
import SignalCongestionDiagram from "@/components/mdx/SignalCongestionDiagram";
import UpscaleDiagram from "@/components/mdx/UpscaleDiagram";
import RecordFlowDiagram from "@/components/mdx/RecordFlowDiagram";
import AntivirusWeightDiagram from "@/components/mdx/AntivirusWeightDiagram";
import BeaconNetworkDiagram from "@/components/mdx/BeaconNetworkDiagram";
import RefurbishFlowDiagram from "@/components/mdx/RefurbishFlowDiagram";
import FreezerSpaceDiagram from "@/components/mdx/FreezerSpaceDiagram";
import DataRecoveryDiagram from "@/components/mdx/DataRecoveryDiagram";
import ColorSwatchDiagram from "@/components/mdx/ColorSwatchDiagram";
import SittingTimeChart from "@/components/mdx/SittingTimeChart";
import LaserEngraveDiagram from "@/components/mdx/LaserEngraveDiagram";
import FlowStateChart from "@/components/mdx/FlowStateChart";
import SelfHostVsRentalDiagram from "@/components/mdx/SelfHostVsRentalDiagram";
import PhotocatalystDiagram from "@/components/mdx/PhotocatalystDiagram";
import VirtualizationDiagram from "@/components/mdx/VirtualizationDiagram";
import ReviewTrustDiagram from "@/components/mdx/ReviewTrustDiagram";
import EsimSetupFlowDiagram from "@/components/mdx/EsimSetupFlowDiagram";
import PcCollectionFlowDiagram from "@/components/mdx/PcCollectionFlowDiagram";
import TapeToDigitalDiagram from "@/components/mdx/TapeToDigitalDiagram";
import SpaceBookingFlowDiagram from "@/components/mdx/SpaceBookingFlowDiagram";
import SleepPressureDiagram from "@/components/mdx/SleepPressureDiagram";
import BatteryChargeCountDiagram from "@/components/mdx/BatteryChargeCountDiagram";
import DeviceSizeCompareDiagram from "@/components/mdx/DeviceSizeCompareDiagram";
import MonitorArmSetupDiagram from "@/components/mdx/MonitorArmSetupDiagram";
import CoolingPadEffectDiagram from "@/components/mdx/CoolingPadEffectDiagram";
import SmartPlugScheduleDiagram from "@/components/mdx/SmartPlugScheduleDiagram";
import DeskLightAngleDiagram from "@/components/mdx/DeskLightAngleDiagram";
import MultiDeviceChargeDiagram from "@/components/mdx/MultiDeviceChargeDiagram";
import RetroCartCompatGauge from "@/components/mdx/RetroCartCompatGauge";
import KeyboardLayoutDiffDiagram from "@/components/mdx/KeyboardLayoutDiffDiagram";
import PencilTipSwapDiagram from "@/components/mdx/PencilTipSwapDiagram";
import SingleCableSetupDiagram from "@/components/mdx/SingleCableSetupDiagram";
import CleaningToolUsesDiagram from "@/components/mdx/CleaningToolUsesDiagram";
import MouseSoleWearDiagram from "@/components/mdx/MouseSoleWearDiagram";
import DeskHeightSwitchDiagram from "@/components/mdx/DeskHeightSwitchDiagram";
import IntensityScaleDiagram from "@/components/mdx/IntensityScaleDiagram";
import HumidifyRangeDiagram from "@/components/mdx/HumidifyRangeDiagram";
import KnuckleStrapDiagram from "@/components/mdx/KnuckleStrapDiagram";
import MatCurlFlattenDiagram from "@/components/mdx/MatCurlFlattenDiagram";
import SlimWatchProfileDiagram from "@/components/mdx/SlimWatchProfileDiagram";
import CaffeineFormComparisonDiagram from "@/components/mdx/CaffeineFormComparisonDiagram";
import AlphaRiceCookTimeDiagram from "@/components/mdx/AlphaRiceCookTimeDiagram";
import MultiFunctionClusterDiagram from "@/components/mdx/MultiFunctionClusterDiagram";
import FaceCushionMaterialDiagram from "@/components/mdx/FaceCushionMaterialDiagram";
import VoiceCommandBubbles from "@/components/mdx/VoiceCommandBubbles";
import TVUpgradeDiagram from "@/components/mdx/TVUpgradeDiagram";
import MaintenanceCycleDiagram from "@/components/mdx/MaintenanceCycleDiagram";
import LanternGlowDiagram from "@/components/mdx/LanternGlowDiagram";
import SolarOutputWeatherDiagram from "@/components/mdx/SolarOutputWeatherDiagram";
import CondensationDiagram from "@/components/mdx/CondensationDiagram";
import StaticDischargeDiagram from "@/components/mdx/StaticDischargeDiagram";
import LintFormationDiagram from "@/components/mdx/LintFormationDiagram";
import MoldSmokeDiagram from "@/components/mdx/MoldSmokeDiagram";
import DisasterKitCategoryGrid from "@/components/mdx/DisasterKitCategoryGrid";
import { categoryLabelOf, siteConfig } from "@/lib/site-config";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  getPrevNextPosts,
  getStrollCandidates,
  getTagCounts,
  isFuturePost,
} from "@/lib/posts";
import {
  ctaLabelFor,
  experienceKindOf,
  extractAffiliateCards,
  extractToc,
  hasAffiliateLink,
  hasPrNotice,
  headingId,
  isAffiliateHref,
  isHealthTopic,
  parsePriceYen,
} from "@/lib/article";
import { getEnglishPostByJaSlug } from "@/lib/posts-en";

const mdxComponents = {
  AffiliateCard,
  YouTubeShort,
  PollCard,
  RankingList,
  RadarCompare,
  AncWaveDiagram,
  SpecBarChart,
  CostMatrix,
  PenTabletDiagram,
  ResponseTimeDiagram,
  BackupRuleDiagram,
  PostureDiagram,
  FocusDipChart,
  TwoColumnCompare,
  ControllerGripDiagram,
  EarFitDiagram,
  RewardScheduleChart,
  DomainStructureDiagram,
  MailForwardDiagram,
  PageSpeedBounceDiagram,
  SignalCongestionDiagram,
  UpscaleDiagram,
  RecordFlowDiagram,
  AntivirusWeightDiagram,
  BeaconNetworkDiagram,
  RefurbishFlowDiagram,
  FreezerSpaceDiagram,
  DataRecoveryDiagram,
  ColorSwatchDiagram,
  SittingTimeChart,
  LaserEngraveDiagram,
  FlowStateChart,
  SelfHostVsRentalDiagram,
  PhotocatalystDiagram,
  VirtualizationDiagram,
  ReviewTrustDiagram,
  EsimSetupFlowDiagram,
  PcCollectionFlowDiagram,
  TapeToDigitalDiagram,
  SpaceBookingFlowDiagram,
  SleepPressureDiagram,
  BatteryChargeCountDiagram,
  DeviceSizeCompareDiagram,
  MonitorArmSetupDiagram,
  CoolingPadEffectDiagram,
  SmartPlugScheduleDiagram,
  DeskLightAngleDiagram,
  MultiDeviceChargeDiagram,
  RetroCartCompatGauge,
  KeyboardLayoutDiffDiagram,
  PencilTipSwapDiagram,
  SingleCableSetupDiagram,
  MultiFunctionClusterDiagram,
  FaceCushionMaterialDiagram,
  VoiceCommandBubbles,
  TVUpgradeDiagram,
  MaintenanceCycleDiagram,
  LanternGlowDiagram,
  SolarOutputWeatherDiagram,
  CondensationDiagram,
  StaticDischargeDiagram,
  LintFormationDiagram,
  MoldSmokeDiagram,
  DisasterKitCategoryGrid,
  CleaningToolUsesDiagram,
  MouseSoleWearDiagram,
  DeskHeightSwitchDiagram,
  IntensityScaleDiagram,
  HumidifyRangeDiagram,
  KnuckleStrapDiagram,
  MatCurlFlattenDiagram,
  SlimWatchProfileDiagram,
  CaffeineFormComparisonDiagram,
  AlphaRiceCookTimeDiagram,
};

// MDX内の生<img>（A8バナー等174枚）にlazy loadingを一律付与し、
// 外部リンクにはrel/targetと計測用placementを補う。h2には目次用アンカーIDを付ける。
// ASP計測画像はnext/image最適化を通すと計測が壊れる可能性があるため生<img>維持が正しい。
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: React.ReactNode } }).props.children);
  }
  return "";
}

function makeMdxComponents() {
  const seen = new Map<string, number>();
  return {
    ...mdxComponents,
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const base = headingId(textOf(children));
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count + 1}`;
      return (
        <h2 id={id} className="scroll-mt-36" {...props}>
          {children}
        </h2>
      );
    },
    img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img loading="lazy" decoding="async" alt={props.alt ?? ""} {...props} />
    ),
    a: ({ href = "", children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
      const isExternal = /^https?:\/\//.test(href);
      if (!isExternal) {
        return (
          <a href={href} {...props}>
            {children}
          </a>
        );
      }
      const affiliate = isAffiliateHref(href);
      const hasImage =
        Array.isArray(children) || (children && typeof children === "object")
          ? textOf(children) === "" && Boolean(children)
          : false;
      return (
        <a
          href={href}
          target="_blank"
          rel={affiliate ? "nofollow sponsored noopener noreferrer" : "noopener noreferrer"}
          data-placement={affiliate ? (hasImage ? "banner" : "body-link") : undefined}
          {...props}
        >
          {children}
        </a>
      );
    },
  };
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// 未知slug・未来日記事をオンデマンド生成で公開しない
// （旧実装は未来日記事が直接URLで表示できてしまった）
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post || post.frontmatter.draft || isFuturePost(post)) return {};
  return {
    // 検索結果ではタイトルが約30字で切れるため、末尾に「｜Nexiary」を足さず、検索語を含む記事タイトルをそのまま使う
    title: { absolute: post.frontmatter.title },
    description: post.frontmatter.description,
    alternates: {
      canonical: `/posts/${post.slug}`,
      // 英語版がある記事は、相互にhreflangを張る（検索エンジンに言語違いの同内容ページと伝える）
      ...(getEnglishPostByJaSlug(post.slug)
        ? {
            languages: {
              ja: `/posts/${post.slug}`,
              en: `/en/posts/${getEnglishPostByJaSlug(post.slug)!.slug}`,
              "x-default": `/posts/${post.slug}`,
            },
          }
        : {}),
    },
    openGraph: {
      type: "article",
      url: `/posts/${post.slug}`,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated ?? post.frontmatter.date,
      images: [post.frontmatter.cover ?? "/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: [post.frontmatter.cover ?? "/opengraph-image"],
    },
  };
}


const AUDIO_GUIDES: Record<string, string> = {
  "bos-deodorizing-bag-guide": "/audio/bos-guide.mp3",
  "flushable-toilet-brush-guide": "/audio/toilet-brush-guide.mp3",
  "futon-dryer-guide": "/audio/futon-dryer-guide.mp3",
};

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  // draft・未来日記事は直接URLでも表示しない
  if (!post || post.frontmatter.draft || isFuturePost(post)) notFound();

  const categorySlug = post.frontmatter.category;
  const categoryLabel = categoryLabelOf(categorySlug);
  const related = getRelatedPosts(post);
  const tagCounts = getTagCounts();
  // 館内散歩はサーバーで12本に絞り、初期3本をSSR描画する（全記事リスト埋め込み廃止）
  const strollPosts = getStrollCandidates(post.slug).map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    categoryLabel: categoryLabelOf(p.frontmatter.category),
  }));
  const { newer: newerPost, older: olderPost } = getPrevNextPosts(post);
  const englishPost = getEnglishPostByJaSlug(post.slug);

  // 本文中のAffiliateCardを抽出し、追従バー・冒頭ボタン・末尾CTA・構造化データで再利用する
  // （リンクURL・価格は既存のものだけを使い、新規生成しない）
  const cards = extractAffiliateCards(post.content);
  const firstCard = cards[0];
  const lastCard = cards[cards.length - 1];
  const hasPick = cards.length > 0;

  // 追従バー：frontmatterにない記事（51本）は最初のカードから自動生成する
  const floatingAd =
    post.frontmatter.floatingAd ??
    (firstCard
      ? {
          name: firstCard.name,
          description: firstCard.price
            ? `${firstCard.price}｜${firstCard.description}`
            : firstCard.description,
          href: firstCard.href,
          cta: firstCard.cta,
        }
      : undefined);

  // 末尾CTA再掲：最後のカードが本文の後半（85%以降）に既にある場合は重複させない
  const showEndCard = Boolean(lastCard && lastCard.position < 0.85);

  // PR表記：本文にない記事はテンプレートで冒頭に自動挿入し、ある記事は重複させない。
  // 既存の手書きPR行は小さく薄い（text-xs italic）ため、読みやすい大きさへ置き換える。
  const showPrNotice = hasAffiliateLink(post.content) && !hasPrNotice(post.content);
  let articleSource = post.content.replace(
    /not-prose text-xs italic text-ink-soft\/70/g,
    "not-prose text-sm text-ink-soft"
  );
  // 最初のカードにアンカー(#pick)を付け、冒頭からジャンプできるようにする
  if (hasPick) {
    articleSource = articleSource.replace("<AffiliateCard", '<AffiliateCard id="pick"');
  }

  // E-E-A-T：体験談の有無を判定し、ガイド記事には冒頭注記を自動表示する
  const experience = experienceKindOf(post.content, Boolean(post.frontmatter.nexiaryScore));
  const health = isHealthTopic(
    post.frontmatter.title,
    post.frontmatter.description,
    post.frontmatter.tags ?? []
  );
  const toc = extractToc(post.content);

  const authorJsonLd = {
    "@type": "Person",
    name: siteConfig.author.name,
    url: `${siteConfig.url}/about`,
    sameAs: [siteConfig.twitterUrl],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: post.frontmatter.cover ?? `${siteConfig.url}/opengraph-image`,
    inLanguage: "ja",
    articleSection: categoryLabel,
    keywords: (post.frontmatter.tags ?? []).join(", "),
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated ?? post.frontmatter.date,
    mainEntityOfPage: `${siteConfig.url}/posts/${post.slug}`,
    author: authorJsonLd,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon` },
      sameAs: [siteConfig.twitterUrl],
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryLabel,
        item: `${siteConfig.url}/category/${categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.frontmatter.title,
        item: `${siteConfig.url}/posts/${post.slug}`,
      },
    ],
  };

  const faqJsonLd = post.frontmatter.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.frontmatter.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  // Nexiary Score（frontmatter）が設定されている記事はReviewの構造化データも出す。
  // ratingValueはNexiary Scoreの合計をそのまま100点満点で使う（星5段階への変換はしない）。
  // 画像・価格はカードに既にある場合だけ追加する（価格の捏造・陳腐化を避けるため）。
  const reviewPrice = parsePriceYen(firstCard?.price);
  const reviewJsonLd = post.frontmatter.nexiaryScore
    ? {
        "@context": "https://schema.org",
        "@type": "Review",
        itemReviewed: {
          "@type": "Product",
          name: post.frontmatter.reviewProduct ?? firstCard?.name ?? post.frontmatter.title,
          ...(firstCard?.image ? { image: firstCard.image } : {}),
          // GSCの商品スニペット要件（offers/review/aggregateRatingのいずれか必須）対応。
          // 価格が取れない記事でもエラーにならないよう、実スコアをaggregateRatingとして常時付ける。
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: post.frontmatter.nexiaryScore.total,
            bestRating: 100,
            worstRating: 0,
            ratingCount: 1,
          },
          ...(reviewPrice && firstCard
            ? {
                offers: {
                  "@type": "Offer",
                  price: reviewPrice,
                  priceCurrency: "JPY",
                  availability: "https://schema.org/InStock",
                  url: firstCard.href,
                },
              }
            : {}),
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: post.frontmatter.nexiaryScore.total,
          bestRating: 100,
          worstRating: 0,
        },
        reviewBody: post.frontmatter.description,
        author: authorJsonLd,
        datePublished: post.frontmatter.date,
      }
    : null;

  return (
    <Container className="py-6 sm:py-12">
      <ReadingProgress totalMinutes={readingMinutes(post.content)} />
      <StampRecorder slug={post.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {reviewJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
        />
      )}
      <Breadcrumbs
        items={[
          { label: "ホーム", href: "/" },
          { label: categoryLabel, href: `/category/${categorySlug}` },
          // スマホではタイトル全文でパンくずが2行化するため、末尾は省略表示にする
          { label: "この記事" },
        ]}
      />

      <article className={`mt-4 max-w-3xl sm:mt-6 ${floatingAd ? "pb-24" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/category/${categorySlug}`} className="index-tab hover:opacity-80">
            {categoryLabel}
          </Link>
          {experience === "experienced" && <span className="index-tab">実体験レビュー</span>}
          {experience === "guide" && <span className="index-tab">ガイド</span>}
        </div>
        <h1 className="mt-3 font-display text-2xl leading-tight text-ink sm:text-4xl">
          {post.frontmatter.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-ink-soft">
          <time dateTime={post.frontmatter.date}>{post.frontmatter.date}</time>
          {post.frontmatter.updated && post.frontmatter.updated !== post.frontmatter.date && (
            <span>
              更新: <time dateTime={post.frontmatter.updated}>{post.frontmatter.updated}</time>
            </span>
          )}
          <span>約{readingMinutes(post.content)}分で読めます</span>
          <ReadingPulse slug={post.slug} />
          <div className="flex flex-wrap gap-2">
            {post.frontmatter.tags?.map((t) =>
              // 3記事未満のタグはnoindexの行き止まりになるためリンクしない（表示のみ）
              (tagCounts.get(t) ?? 0) >= 3 ? (
                <a key={t} href={`/tag/${encodeURIComponent(t)}`} className="hover:text-stamp">
                  #{t}
                </a>
              ) : (
                <span key={t}>#{t}</span>
              )
            )}
          </div>
        </div>

        {showPrNotice && (
          <p className="mt-3 font-body text-sm text-ink-soft">
            ※本記事にはアフィリエイト広告を含みます。
          </p>
        )}

        {/* ツールバーは「聞く・文字サイズ」だけに絞る。
            シェア・本棚は読み終えた人の操作なので記事末尾へ移し、冒頭の積み上げを圧縮する。 */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-line/70 py-3">
          <ListenButton />
          <FontSizeToggle />
          {englishPost && (
            <Link
              href={`/en/posts/${englishPost.slug}`}
              className="font-body text-sm text-stamp hover:underline"
            >
              Read in English →
            </Link>
          )}
        </div>

        {AUDIO_GUIDES[post.slug] && (
          <div className="mt-4">
            <AudioGuide src={AUDIO_GUIDES[post.slug]} label="おすすめポイントを聞く" />
          </div>
        )}

        {hasPick && firstCard && (
          <a
            href="#pick"
            data-placement="hero-button"
            className="mt-4 flex min-h-[52px] items-center justify-between gap-3 rounded-card border border-stamp/40 bg-stamp/5 px-4 py-3 font-body text-sm text-stamp transition-colors hover:bg-stamp/10"
          >
            <span className="min-w-0">
              <span className="block truncate font-semibold">{firstCard.name}</span>
              <span className="block text-xs">
                {firstCard.price ? `${firstCard.price}｜` : ""}
                {ctaLabelFor(firstCard.href, firstCard.cta)} ↓
              </span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-base">
              ↓
            </span>
          </a>
        )}

        {post.frontmatter.nexiaryScore && (
          <NexiaryScoreCard score={post.frontmatter.nexiaryScore} />
        )}

        {toc.length >= 3 && (
          <details className="catalog-card mt-4 p-4">
            <summary className="flex min-h-[44px] cursor-pointer items-center font-display text-base text-ink">
              目次
            </summary>
            <ol className="mt-2 flex flex-col">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-[40px] items-center font-body text-sm text-ink-soft hover:text-stamp"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}

        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP ?? ""} />

        <div className="prose prose-neutral mt-6 max-w-none prose-headings:font-display prose-headings:text-ink prose-a:text-stamp prose-img:rounded-card sm:mt-8">
          <MDXRemote
            source={articleSource}
            components={makeMdxComponents()}
            options={{
              // content/posts配下は自分で書いた記事のみを置く前提（第三者の投稿は受け付けない）。
              // RankingList等のコンポーネントにJS式（配列props）を渡すためblockJS:falseにしつつ、
              // blockDangerousJS（デフォルトtrue）でeval/require等の危険なグローバルは引き続きブロックする。
              blockJS: false,
            }}
          />
        </div>

        {/* 読み終えた地点の購入CTA：最後のカードを末尾に再掲する */}
        {showEndCard && lastCard && (
          <section aria-label="紹介した商品" className="mt-10">
            <h2 className="font-display text-xl text-ink">紹介した商品はこちら</h2>
            <AffiliateCard {...lastCard} placement="end-card" />
          </section>
        )}

        {health && (
          <p className="mt-8 rounded-card border border-line bg-paper-card px-4 py-3 font-body text-sm leading-relaxed text-ink-soft">
            ※健康に関する内容は一般的な情報の紹介であり、診断や治療を目的としたものではありません。症状が気になる場合や、痛み・不調が続く場合は、医療機関にご相談ください。
          </p>
        )}

        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? ""} />
      </article>

      {/* 末尾の並び：FAQ（本文の続き）→著者→シェア/本棚→関連→散歩→前後→人気 */}
      {post.frontmatter.faq && <FaqSection items={post.frontmatter.faq} />}

      <div className="max-w-3xl">
        <AuthorBio />
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line/70 pt-5">
          <ShareButtons title={post.frontmatter.title} />
          <BookmarkButton slug={post.slug} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-xl text-ink">関連記事</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </ul>
        </section>
      )}

      <StrollNext posts={strollPosts} />

      <PrevNextNav newer={newerPost} older={olderPost} />

      <div className="mt-14 max-w-3xl">
        <PopularPosts />
      </div>

      {floatingAd && <FloatingAffiliateBar {...floatingAd} />}
    </Container>
  );
}
