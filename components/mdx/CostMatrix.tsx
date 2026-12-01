export interface CostMatrixRow {
  name: string;
  cells: string[];
  highlight?: boolean;
}

// 定量比較マトリクス。価格・内容量・単価（1回あたり／1gあたり／1ヶ月あたり）などを
// 公表スペックと実売価格から計算して並べるための表。総合評価（verdict）は数字からの
// 論理的な読み解きだけを書く（未使用製品の体感は書かない）。
// MDX内で <CostMatrix title="..." columns={[...]} rows={[...]} verdict="..." note="..." /> の形で使用する。
export default function CostMatrix({
  title,
  columns,
  rows,
  verdict,
  note,
}: {
  title: string;
  columns: string[];
  rows: CostMatrixRow[];
  verdict?: string;
  note?: string;
}) {
  return (
    <figure className="not-prose catalog-card my-8 p-5">
      <p className="font-display text-base text-ink">{title}</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              {columns.map((c) => (
                <th key={c} className="px-3 py-2 font-mono text-[11px] font-normal tracking-wide text-ink-soft">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className={`border-b border-line/60 ${row.highlight ? "bg-moss-light/40" : ""}`}>
                <th className="px-3 py-2.5 font-body text-sm font-semibold text-ink">
                  {row.name}
                  {row.highlight && <span className="ml-2 font-mono text-[10px] text-stamp">◎ 本命</span>}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={i} className="px-3 py-2.5 font-body text-sm text-ink-soft">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {verdict && (
        <p className="mt-4 font-body text-sm leading-relaxed text-ink">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-widest text-stamp">総合評価</span>
          {verdict}
        </p>
      )}
      {note && <figcaption className="mt-2 font-mono text-[11px] text-ink-soft/70">{note}</figcaption>}
    </figure>
  );
}
