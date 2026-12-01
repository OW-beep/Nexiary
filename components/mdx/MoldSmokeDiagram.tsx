// 防カビくん煙剤の煙が浴室全体（天井・換気扇の裏まで）に広がる様子を示す挿絵。
// 文字はSVG内に入れず、下のHTMLラベルとキャプションで説明する（文字かぶり防止）。
// MDX内で <MoldSmokeDiagram /> の形で使用する。
export default function MoldSmokeDiagram() {
  return (
    <figure className="not-prose catalog-card my-8 p-5">
      <p className="font-display text-base text-ink">煙が届く範囲（イメージ）</p>
      <div className="mt-6 flex justify-center">
        <svg width="340" height="190" viewBox="0 0 340 190" aria-hidden="true">
          {/* 浴室の壁・天井・床 */}
          <rect x="20" y="15" width="300" height="160" rx="6" fill="none" stroke="#4A5170" strokeWidth="2" opacity="0.6" />
          {/* 浴槽 */}
          <path d="M35 130 h85 v30 a8 8 0 0 1 -8 8 h-69 a8 8 0 0 1 -8 -8 z" fill="#4A5170" opacity="0.18" />
          {/* 換気扇（天井の隅） */}
          <rect x="272" y="22" width="40" height="24" rx="3" fill="#4A5170" opacity="0.35" />
          <path d="M280 30 l24 8 M304 30 l-24 8" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
          {/* 煙剤（中央の床） */}
          <rect x="160" y="150" width="20" height="22" rx="3" fill="#B4472B" opacity="0.85" />
          {/* 煙：立ちのぼる点 */}
          <circle cx="170" cy="128" r="4" fill="#356156" opacity="0.55" />
          <circle cx="162" cy="105" r="5" fill="#356156" opacity="0.45" />
          <circle cx="178" cy="82" r="6" fill="#356156" opacity="0.38" />
          {/* 煙：天井に沿って広がる点 */}
          <circle cx="140" cy="45" r="6" fill="#356156" opacity="0.32" />
          <circle cx="95" cy="38" r="5" fill="#356156" opacity="0.28" />
          <circle cx="55" cy="42" r="4" fill="#356156" opacity="0.24" />
          <circle cx="215" cy="40" r="6" fill="#356156" opacity="0.32" />
          <circle cx="255" cy="36" r="5" fill="#356156" opacity="0.3" />
          <circle cx="292" cy="58" r="4" fill="#356156" opacity="0.3" />
          {/* 煙：壁を伝う点 */}
          <circle cx="45" cy="80" r="4" fill="#356156" opacity="0.22" />
          <circle cx="300" cy="95" r="4" fill="#356156" opacity="0.22" />
        </svg>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[11px] text-ink-soft">
        煙は天井や換気扇の裏側まで広がります。手の届かない場所のカビ対策が狙いです（メーカー説明をもとにしたイメージ）。
      </figcaption>
    </figure>
  );
}
