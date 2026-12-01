"use client";

import { useState } from "react";

interface YouTubeShortProps {
  id: string;
  title: string;
}

// 記事内にYouTubeショートを差し込むための共通コンポーネント。
// 初期表示はサムネイル画像1枚のみ（YouTubeのCDNから配信され、Vercelの転送量は増えない）。
// クリックされた時点で初めて埋め込みプレーヤーを読み込むため、ページ表示は重くならない。
// 使い方: <YouTubeShort id="動画ID" title="動画タイトル" />
export default function YouTubeShort({ id, title }: YouTubeShortProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="not-prose my-8 flex flex-col items-center">
      <div className="relative aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-xl bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`${title}を再生する`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt={title}
              width={480}
              height={360}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 transition group-hover:bg-black/80">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-white" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-center font-body text-xs text-ink-soft">
        {title}（YouTubeショート）
      </figcaption>
    </figure>
  );
}
