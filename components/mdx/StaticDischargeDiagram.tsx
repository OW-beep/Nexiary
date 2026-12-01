// 静電気の放電の違い（直接触ると一気に流れる／キーホルダー経由だとゆっくり流れる）を示す挿絵。
// 人物や手は描かず、溜まった電荷と流れ方だけを抽象化している。文字は下のHTMLラベルで説明する。
// MDX内で <StaticDischargeDiagram /> の形で使用する。
export default function StaticDischargeDiagram() {
  return (
    <figure className="not-prose catalog-card my-8 p-5">
      <p className="font-display text-base text-ink">静電気の逃がし方の違い（イメージ）</p>
      <div className="mt-6 flex flex-wrap items-start justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <svg width="240" height="130" viewBox="0 0 240 130" aria-hidden="true">
            {/* 体（電荷が溜まった側） */}
            <circle cx="45" cy="65" r="26" fill="#B4472B" opacity="0.12" stroke="#B4472B" strokeWidth="2" />
            <text x="45" y="72" textAnchor="middle" fontSize="18" fill="#B4472B">＋</text>
            {/* 一気に流れる放電（稲妻） */}
            <path d="M85 55 L118 55 L104 72 L132 72" fill="none" stroke="#B4472B" strokeWidth="3" strokeLinejoin="round" />
            {/* ドアノブ */}
            <rect x="160" y="40" width="55" height="50" rx="6" fill="#4A5170" opacity="0.2" stroke="#4A5170" strokeWidth="2" />
            <circle cx="176" cy="65" r="7" fill="#4A5170" opacity="0.7" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">直接触る：一気に流れて「バチッ」</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg width="240" height="130" viewBox="0 0 240 130" aria-hidden="true">
            {/* 体 */}
            <circle cx="35" cy="65" r="26" fill="#356156" opacity="0.1" stroke="#356156" strokeWidth="2" />
            <text x="35" y="72" textAnchor="middle" fontSize="18" fill="#356156">＋</text>
            {/* ゆっくり流れる（点線） */}
            <path d="M68 65 H108" stroke="#356156" strokeWidth="2" strokeDasharray="4 5" opacity="0.7" />
            {/* キーホルダー本体（ランプ付き） */}
            <rect x="112" y="45" width="34" height="40" rx="8" fill="#356156" opacity="0.85" />
            <circle cx="129" cy="58" r="4" fill="#F5C542" />
            <path d="M150 65 H172" stroke="#356156" strokeWidth="2" strokeDasharray="4 5" opacity="0.7" />
            {/* ドアノブ */}
            <rect x="178" y="40" width="48" height="50" rx="6" fill="#4A5170" opacity="0.2" stroke="#4A5170" strokeWidth="2" />
            <circle cx="192" cy="65" r="7" fill="#4A5170" opacity="0.7" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">先にタッチ：ゆっくり流れて、ランプで確認</span>
        </div>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[11px] text-ink-soft">
        静電気を「なくす」のではなく、痛くない流し方に変える道具です。
      </figcaption>
    </figure>
  );
}
