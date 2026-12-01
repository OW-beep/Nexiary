// 結露の仕組み（室内の湿気が冷えたガラスで水滴になる）と、吸水テープの役割を示す挿絵。
// 文字はSVG内に入れず、下のHTMLラベルで説明する（文字かぶり防止）。
// MDX内で <CondensationDiagram /> の形で使用する。
export default function CondensationDiagram() {
  return (
    <figure className="not-prose catalog-card my-8 p-5">
      <p className="font-display text-base text-ink">結露の仕組みと、テープの役割（イメージ）</p>
      <div className="mt-6 flex flex-wrap items-start justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <svg width="240" height="150" viewBox="0 0 240 150" aria-hidden="true">
            {/* 室内側（暖かく湿った空気） */}
            <rect x="10" y="15" width="95" height="120" rx="6" fill="#B4472B" opacity="0.07" />
            <circle cx="35" cy="45" r="3" fill="#B4472B" opacity="0.5" />
            <circle cx="60" cy="70" r="3" fill="#B4472B" opacity="0.5" />
            <circle cx="40" cy="100" r="3" fill="#B4472B" opacity="0.5" />
            <circle cx="75" cy="40" r="3" fill="#B4472B" opacity="0.5" />
            <circle cx="80" cy="105" r="3" fill="#B4472B" opacity="0.5" />
            {/* ガラス */}
            <rect x="112" y="10" width="10" height="130" fill="#4A5170" opacity="0.55" />
            {/* 水滴（室内側のガラス面） */}
            <circle cx="104" cy="55" r="5" fill="#356156" opacity="0.75" />
            <circle cx="104" cy="85" r="6" fill="#356156" opacity="0.75" />
            <circle cx="104" cy="118" r="5" fill="#356156" opacity="0.75" />
            {/* 外気側（冷たい） */}
            <rect x="130" y="15" width="95" height="120" rx="6" fill="#4A5170" opacity="0.08" />
            <path d="M155 50 l10 10 M165 50 l-10 10 M180 85 l10 10 M190 85 l-10 10" stroke="#4A5170" strokeWidth="2" opacity="0.5" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">湿った空気が冷えたガラスで水滴に</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg width="240" height="150" viewBox="0 0 240 150" aria-hidden="true">
            <rect x="10" y="15" width="95" height="120" rx="6" fill="#B4472B" opacity="0.07" />
            <circle cx="40" cy="50" r="3" fill="#B4472B" opacity="0.5" />
            <circle cx="70" cy="80" r="3" fill="#B4472B" opacity="0.5" />
            {/* ガラス */}
            <rect x="112" y="10" width="10" height="130" fill="#4A5170" opacity="0.55" />
            {/* 水滴が下へ流れる */}
            <circle cx="104" cy="60" r="5" fill="#356156" opacity="0.75" />
            <path d="M104 75 v18" stroke="#356156" strokeWidth="2" opacity="0.6" />
            <circle cx="104" cy="100" r="5" fill="#356156" opacity="0.75" />
            <path d="M104 112 v10" stroke="#356156" strokeWidth="2" opacity="0.6" />
            {/* 吸水テープ（窓の下辺） */}
            <rect x="20" y="124" width="90" height="12" rx="3" fill="#356156" opacity="0.85" />
            {/* 外気側 */}
            <rect x="130" y="15" width="95" height="120" rx="6" fill="#4A5170" opacity="0.08" />
            <path d="M155 50 l10 10 M165 50 l-10 10 M180 85 l10 10 M190 85 l-10 10" stroke="#4A5170" strokeWidth="2" opacity="0.5" />
          </svg>
          <span className="font-mono text-[11px] text-ink-soft">下辺のテープが、伝う水を吸い取る</span>
        </div>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[11px] text-ink-soft">
        結露そのものを止めるのではなく、出た水の後始末を肩代わりする道具です。
      </figcaption>
    </figure>
  );
}
