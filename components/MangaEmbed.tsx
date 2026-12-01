import Image from "next/image";

interface MangaEmbedProps {
  src: string;
  title: string;
  alt: string;
  width?: number;
  height?: number;
}

// 記事内に漫画を差し込むための共通コンポーネント。
// 目録カードの世界観に合わせた額縁＋キャプション付きで、遅延読み込みにする。
export default function MangaEmbed({ src, title, alt, width = 1120, height = 2240 }: MangaEmbedProps) {
  return (
    <figure className="not-prose catalog-card my-8 overflow-hidden">
      <figcaption className="flex items-center justify-between border-b border-line bg-paper px-4 py-2.5">
        <span className="font-display text-sm text-ink">{title}</span>
        <span className="font-mono text-[11px] tracking-widest text-ink-soft">MANGA</span>
      </figcaption>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="h-auto w-full"
        sizes="(max-width: 768px) 100vw, 720px"
      />
    </figure>
  );
}
