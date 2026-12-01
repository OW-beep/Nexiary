"use client";

import { useState } from "react";
import Link from "next/link";

interface Outcome {
  slug: string;
  label: string;
  blurb: string;
  tags: string[];
}

const outcomes: Outcome[] = [
  {
    slug: "window-condensation-tape-guide",
    label: "結露吸水テープ",
    blurb: "朝の窓のびしょびしょは、貼るだけで吸ってくれるテープという答えがあります。",
    tags: ["water", "season"],
  },
  {
    slug: "static-electricity-keychain-guide",
    label: "静電気除去キーホルダー",
    blurb: "ドアノブの「バチッ」は、触る前にタッチして放電しておくと防げます。",
    tags: ["season", "out", "desk"],
  },
  {
    slug: "desktop-usb-humidifier-review",
    label: "卓上加湿器",
    blurb: "部屋全体でなく、デスク周りだけを加湿する考え方と選び方です。",
    tags: ["season", "desk", "living"],
  },
  {
    slug: "bath-mold-prevention-guide",
    label: "お風呂の防カビくん煙剤",
    blurb: "黒カビは「落とす」より「生やさない」。煙で防ぐ予防の発想です。",
    tags: ["dirt", "water"],
  },
  {
    slug: "washing-machine-tub-cleaner-guide",
    label: "洗濯槽クリーナー",
    blurb: "洗濯物の黒いカスは、洗濯槽の裏のカビが原因のことが多いです。",
    tags: ["dirt", "water", "living"],
  },
  {
    slug: "mirror-scale-remover-guide",
    label: "鏡のダイヤモンドウロコ取り",
    blurb: "お風呂の鏡の白いウロコは、水だけでこすり落とせます。",
    tags: ["dirt", "water"],
  },
  {
    slug: "gaming-controller-guide",
    label: "コントローラーの選び方",
    blurb: "親指や手首の痛みは、持ち方とコントローラー選びで軽くなります。",
    tags: ["body", "desk", "living"],
  },
  {
    slug: "controller-stick-drift-fix-guide",
    label: "スティックドリフトの直し方",
    blurb: "勝手に動くスティックは、買い替えの前に試せることがあります。",
    tags: ["device", "desk", "living"],
  },
  {
    slug: "fire-tv-remote-lost-guide",
    label: "Fire TVリモコンをなくしたとき",
    blurb: "リモコンがなくても、スマホが代わりになります。買い替えの判断基準も。",
    tags: ["device", "living"],
  },
  {
    slug: "photo-backup-organize-guide",
    label: "写真の整理とバックアップ",
    blurb: "1万枚超えの写真は「消す」より「分ける」。探せる状態にする入門です。",
    tags: ["device", "out", "desk"],
  },
  {
    slug: "electric-lint-remover-guide",
    label: "電動毛玉取り",
    blurb: "ニットの毛玉は、なでるだけで取る電動タイプが手軽です。",
    tags: ["season", "living", "out"],
  },
  {
    slug: "glasses-antifog-guide",
    label: "メガネのくもり止めジェル",
    blurb: "マスクで曇るメガネは、出がけに塗り込むだけで変わります。",
    tags: ["season", "out"],
  },
];

const questions: { title: string; options: { label: string; tag: string }[] }[] = [
  {
    title: "どこで困っていますか？",
    options: [
      { label: "デスクまわり", tag: "desk" },
      { label: "水まわり・キッチン", tag: "water" },
      { label: "リビング・寝室", tag: "living" },
      { label: "外出先・身の回り", tag: "out" },
    ],
  },
  {
    title: "いちばん近い困りごとは？",
    options: [
      { label: "汚れ・カビ", tag: "dirt" },
      { label: "体の疲れ・痛み", tag: "body" },
      { label: "物の不具合・探し物", tag: "device" },
      { label: "乾燥・静電気など季節のもの", tag: "season" },
    ],
  },
  {
    title: "どう解決したいですか？",
    options: [
      { label: "まずは安く試したい", tag: "cheap" },
      { label: "しっかり解決したい", tag: "solid" },
    ],
  },
];

// 3つの質問に答えると、おすすめの記事を1本（と近いもの2本）出す診断。
export default function TroubleDiagnosis() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const choose = (tag: string) => {
    setAnswers((prev) => [...prev, tag]);
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers([]);
    setStep(0);
  };

  if (step < questions.length) {
    const q = questions[step];
    return (
      <section className="catalog-card p-6 sm:p-8" aria-label="困りごと診断">
        <div className="flex items-center justify-between">
          <span className="index-tab">困りごと診断</span>
          <span className="font-mono text-[11px] text-ink-soft/70">
            質問 {step + 1} / {questions.length}
          </span>
        </div>
        <h3 className="mt-4 font-display text-xl text-ink">{q.title}</h3>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {q.options.map((opt) => (
            <button
              key={opt.tag}
              type="button"
              onClick={() => choose(opt.tag)}
              className="rounded-card border border-line px-4 py-3 text-left font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
            >
              {opt.label}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={restart}
            className="mt-4 font-body text-xs text-ink-soft underline-offset-2 hover:underline"
          >
            最初からやり直す
          </button>
        )}
      </section>
    );
  }

  const placeAndTrouble = answers.slice(0, 2);
  const scored = outcomes
    .map((o) => ({
      outcome: o,
      score: o.tags.filter((t) => placeAndTrouble.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score);
  const best = scored[0].outcome;
  const others = scored.slice(1, 3).map((s) => s.outcome);
  const styleNote =
    answers[2] === "cheap"
      ? "「まずは安く試したい」あなたには、少ない予算で始められるものからがおすすめです。"
      : "「しっかり解決したい」あなたには、長く使えるかどうかまで読んでから選ぶのがおすすめです。";

  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `Nexiaryの困りごと診断、私のおすすめは「${best.label}」でした。`,
  )}&url=${encodeURIComponent("https://nexiary-phi.vercel.app/diagnosis")}`;

  return (
    <section className="catalog-card p-6 sm:p-8" aria-label="診断結果">
      <div className="flex items-center justify-between">
        <span className="index-tab">診断結果</span>
        <span className="font-mono text-[11px] text-ink-soft/70">Result</span>
      </div>
      <p className="mt-4 font-body text-sm text-ink-soft">あなたのおすすめは</p>
      <h3 className="mt-1 font-display text-2xl text-ink">{best.label}</h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-soft">{best.blurb}</p>
      <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">{styleNote}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={`/posts/${best.slug}`}
          className="rounded-card bg-stamp px-5 py-2.5 font-body text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          この記事を読む →
        </Link>
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-card border border-line px-5 py-2.5 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
        >
          結果をXでシェア
        </a>
        <button
          type="button"
          onClick={restart}
          className="px-2 py-2.5 font-body text-sm text-ink-soft underline-offset-2 hover:underline"
        >
          もう一度診断する
        </button>
      </div>
      {others.length > 0 && (
        <p className="mt-6 font-body text-xs leading-relaxed text-ink-soft">
          こちらも近いかもしれません：
          {others.map((o, i) => (
            <span key={o.slug}>
              {i > 0 && " ／ "}
              <Link href={`/posts/${o.slug}`} className="underline-offset-2 hover:text-stamp hover:underline">
                {o.label}
              </Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
