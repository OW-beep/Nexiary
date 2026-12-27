import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import AdSlot from "@/components/AdSlot";
import AffiliateCard from "@/components/AffiliateCard";
import MangaEmbed from "@/components/MangaEmbed";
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
import { siteConfig } from "@/lib/site-config";
import { getAllPosts, getPostBySlug, getRelatedPosts, getPrevNextPosts } from "@/lib/posts";
import { getEnglishPostByJaSlug } from "@/lib/posts-en";

const mdxComponents = {
  AffiliateCard,
  MangaEmbed,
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

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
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
            },
          }
        : {}),
    },
    openGraph: {
      type: "article",
      url: `/posts/${post.slug}`,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated ?? post.frontmatter.date,
      images: post.frontmatter.cover ? [post.frontmatter.cover] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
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
  if (!post || post.frontmatter.draft) notFound();

  const categoryLabel =
    siteConfig.categories.find((c) => c.slug === post.frontmatter.category)?.label ??
    post.frontmatter.category;
  const related = getRelatedPosts(post);
  const strollPosts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    categoryLabel:
      siteConfig.categories.find((c) => c.slug === p.frontmatter.category)?.label ??
      p.frontmatter.category,
  }));
  const { newer: newerPost, older: olderPost } = getPrevNextPosts(post);

  // 検索から来た読者は「結論の1台」まで長い記事を読み進めないことが多い。
  // 記事内で最初に出てくるアフィリエイトカードにアンカー(#pick)を付け、冒頭からジャンプできるようにする。
  const hasPick = post.content.includes("<AffiliateCard");
  const articleSource = hasPick
    ? post.content.replace("<AffiliateCard", '<AffiliateCard id="pick"')
    : post.content;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated ?? post.frontmatter.date,
    mainEntityOfPage: `${siteConfig.url}/posts/${post.slug}`,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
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
        item: `${siteConfig.url}/category/${post.frontmatter.category}`,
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
  const reviewJsonLd = post.frontmatter.nexiaryScore
    ? {
        "@context": "https://schema.org",
        "@type": "Review",
        itemReviewed: {
          "@type": "Product",
          name: post.frontmatter.reviewProduct ?? post.frontmatter.title,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: post.frontmatter.nexiaryScore.total,
          bestRating: 100,
          worstRating: 0,
        },
        author: { "@type": "Organization", name: siteConfig.name },
        datePublished: post.frontmatter.date,
      }
    : null;

  return (
    <Container className="py-12">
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
          { label: categoryLabel, href: `/category/${post.frontmatter.category}` },
          { label: post.frontmatter.title },
        ]}
      />

      <article className={`mt-6 max-w-3xl ${post.frontmatter.floatingAd ? "pb-20" : ""}`}>
        <span className="index-tab">{categoryLabel}</span>
        <h1 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
          {post.frontmatter.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-soft">
          <time dateTime={post.frontmatter.date}>{post.frontmatter.date}</time>
          {post.frontmatter.updated && post.frontmatter.updated !== post.frontmatter.date && (
            <span>
              更新: <time dateTime={post.frontmatter.updated}>{post.frontmatter.updated}</time>
            </span>
          )}
          <div className="flex gap-2">
            {post.frontmatter.tags?.map((t) => (
              <a key={t} href={`/tag/${encodeURIComponent(t)}`} className="hover:text-stamp">
                #{t}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <ReadingPulse slug={post.slug} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-line/70 py-3">
          <span className="font-mono text-xs text-ink-soft">
            約{readingMinutes(post.content)}分で読めます
          </span>
          <BookmarkButton slug={post.slug} />
          <ListenButton />
          <FontSizeToggle />
          <ShareButtons title={post.frontmatter.title} />
        </div>

        {AUDIO_GUIDES[post.slug] && (
          <div className="mt-4">
            <AudioGuide
              src={AUDIO_GUIDES[post.slug]}
              label="おすすめポイントを聞く"
            />
          </div>
        )}

        {getEnglishPostByJaSlug(post.slug) && (
          <p className="mt-3 font-body text-sm">
            <Link
              href={`/en/posts/${getEnglishPostByJaSlug(post.slug)!.slug}`}
              className="text-stamp hover:underline"
            >
              Read in English →
            </Link>
          </p>
        )}

        {hasPick && (
          <a
            href="#pick"
            className="mt-4 inline-flex items-center gap-1.5 rounded-card border border-stamp/40 bg-stamp/5 px-3.5 py-2 font-body text-xs text-stamp transition-colors hover:bg-stamp/10 sm:text-sm"
          >
            紹介している商品を先に見る ↓
          </a>
        )}

        {post.frontmatter.nexiaryScore && (
          <NexiaryScoreCard score={post.frontmatter.nexiaryScore} />
        )}

        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP ?? ""} />

        <div className="prose prose-neutral mt-8 max-w-none prose-headings:font-display prose-headings:text-ink prose-a:text-stamp prose-img:rounded-card">
          <MDXRemote
            source={articleSource}
            components={mdxComponents}
            options={{
              // content/posts配下は自分で書いた記事のみを置く前提（第三者の投稿は受け付けない）。
              // RankingList等のコンポーネントにJS式（配列props）を渡すためblockJS:falseにしつつ、
              // blockDangerousJS（デフォルトtrue）でeval/require等の危険なグローバルは引き続きブロックする。
              blockJS: false,
            }}
          />
        </div>

        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? ""} />
        <AuthorBio />
        <div className="mt-8 border-t border-line/70 pt-5">
          <ShareButtons title={post.frontmatter.title} />
        </div>
      </article>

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

      {post.frontmatter.faq && <FaqSection items={post.frontmatter.faq} />}

      <StrollNext posts={strollPosts} currentSlug={post.slug} />

      <PrevNextNav newer={newerPost} older={olderPost} />

      <div className="mt-14 max-w-3xl">
        <PopularPosts />
      </div>

      {post.frontmatter.floatingAd && <FloatingAffiliateBar {...post.frontmatter.floatingAd} />}
    </Container>
  );
}
