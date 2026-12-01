// 毛玉ができる3段階（毛羽立ち→絡み合い→毛玉）を示す挿絵。
// 文字はSVG内に入れず、下のHTMLラベルで説明する（文字かぶり防止）。
// MDX内で <LintFormationDiagram /> の形で使用する。
export default function LintFormationDiagram() {
  return (
    <figure className="not-prose catalog-card my-8 p-5">
      <p className="font-display text-base text-ink">毛玉ができるまで（イメージ）</p>
      <div className="mt-6 flex flex-wrap items-start justify-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true">
            <rect x="10" y="78" width="130" height="10" rx="3" fill="#4A5170" opacity="0.35" />
            <path d="M30 78 q3 -18 8 -24 M55 78 q-2 -16 3 -26 M80 78 q4 -14 9 -20 M105 78 q-3 -15 2 -24 M125 78 q3 -12 7 -17" fill="none" stroke="#356156" strokeWidth="2" opacity="0.8" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">1. 摩擦で繊維が毛羽立つ</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true">
            <rect x="10" y="78" width="130" height="10" rx="3" fill="#4A5170" opacity="0.35" />
            <path d="M40 78 q14 -26 30 -8 q12 13 -2 16 q-16 3 -12 -12 M85 78 q16 -20 26 -4 q8 12 -6 14 q-14 2 -10 -12" fill="none" stroke="#356156" strokeWidth="2" opacity="0.8" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">2. 毛羽同士が絡み合う</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true">
            <rect x="10" y="78" width="130" height="10" rx="3" fill="#4A5170" opacity="0.35" />
            <circle cx="55" cy="62" r="15" fill="#B4472B" opacity="0.55" />
            <circle cx="100" cy="66" r="11" fill="#B4472B" opacity="0.55" />
            <path d="M55 77 v1 M100 77 v1" stroke="#B4472B" strokeWidth="2" opacity="0.6" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">3. 固まって毛玉になる</span>
        </div>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[11px] text-ink-soft">
        電動毛玉取りは、この毛玉の部分だけを刃でカットします。
      </figcaption>
    </figure>
  );
}
