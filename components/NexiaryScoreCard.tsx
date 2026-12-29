interface ScoreBreakdown {
  total: number;
  price: number;
  performance: number;
  usability: number;
  value: number;
  uniqueness: number;
}

const ITEMS: { key: keyof Omit<ScoreBreakdown, "total">; label: string }[] = [
  { key: "price", label: "価格" },
  { key: "performance", label: "性能" },
  { key: "usability", label: "使いやすさ" },
  { key: "value", label: "コスパ" },
  { key: "uniqueness", label: "独自性" },
];

// 記事のfrontmatter（nexiaryScore）から自動で描画されるスコアカード。
// MDX本文からは直接使わず、記事ページ側で <NexiaryScoreCard score={post.frontmatter.nexiaryScore} /> として呼ぶ。
// 「実測データ」ではなく編集部の主観評価であることを、常にキャプションで明示する。
export default function NexiaryScoreCard({ score }: { score: ScoreBreakdown }) {
  // 記事冒頭に置くため、合計点だけ見せて内訳は折りたたむ
  // （スコアカード約250pxが本文・商品カードへの到達を遅らせていた対策）
  return (
    <details className="not-prose catalog-card my-4 p-4">
      <summary className="flex min-h-[44px] cursor-pointer items-center gap-3">
        <span className="index-tab">Nexiary Score</span>
        <span className="font-display text-2xl text-stamp">{score.total}</span>
        <span className="font-mono text-xs text-ink-soft">/ 100</span>
        <span className="font-body text-xs text-ink-soft">内訳を見る</span>
      </summary>
      <div className="mt-4 flex flex-col gap-2.5">
        {ITEMS.map((item) => {
          const v = score[item.key];
          return (
            <div key={item.key} className="flex items-center gap-3">
              <span className="w-24 shrink-0 font-mono text-xs text-ink-soft">{item.label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-moss" style={{ width: `${(v / 20) * 100}%` }} />
              </div>
              <span className="w-10 shrink-0 text-right font-mono text-xs text-ink-soft">{v}/20</span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 font-mono text-[11px] text-ink-soft">
        ※実測データではなく、実際に使用した運営者の主観評価です（価格・性能・使いやすさ・コスパ・独自性の5軸×20点）。判断の参考としてご利用ください。
      </p>
    </details>
  );
}
