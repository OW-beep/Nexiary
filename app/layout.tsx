import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AffiliateClickTracker from "@/components/AffiliateClickTracker";
import RakutenCorner from "@/components/RakutenCorner";
import { siteConfig } from "@/lib/site-config";

// display: 見出し用セリフ。Google Fontsの取得に失敗してビルドが落ちることがあったため、
// next/fontは使わず globals.css の --font-display（システムのセリフ体）を使う。
// body: 本文用サンセリフ
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});
// mono: 日付・カテゴリタグなど「カタログ番号」的表示用
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  themeColor: "#20263B",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}｜暮らしの困りごと・生活便利グッズのレビューと使い方ガイド`,
    template: `%s｜${siteConfig.name}`,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.twitterHandle,
    creator: siteConfig.twitterHandle,
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  verification: {
    google: "KYZp6leIoJkmXQipodIUtUhXTopgEfgqFiQ7eJZuRZA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteConfig.url}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon`,
      sameAs: [siteConfig.twitterUrl],
      founder: {
        "@type": "Person",
        name: siteConfig.author.name,
        url: `${siteConfig.url}/about`,
        sameAs: [siteConfig.twitterUrl],
      },
    },
  ];

  return (
    <html lang="ja" className={`${body.variable} ${mono.variable}`}>
      {/* AdSense所有権確認用: next/script(afterInteractive)だとhead内に
          scriptタグが出ずクローラーが見つけられないため、素のscriptタグを
          head内に直接出力する。JSXの<script async>は async="" と出力されるため、
          AdSense提示コードそのままの文字列になるようinnerHTMLで出す */}
      <head
        dangerouslySetInnerHTML={{
          __html: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-4630812027939211"}" crossorigin="anonymous"></script>`,
        }}
      />
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AffiliateClickTracker />
        <RakutenCorner />
      </body>
    </html>
  );
}
