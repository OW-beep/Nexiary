// 日本語記事の目安読了時間。漢字・かなは約500字/分として概算する。
export function readingMinutes(content: string): number {
  const text = content.replace(/<[^>]+>/g, "").replace(/\s+/g, "");
  return Math.max(1, Math.round(text.length / 500));
}
