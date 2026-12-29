import Link from "next/link";
import { clsx } from "clsx";

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: {
  currentPage: number;
  totalPages: number;
  basePath: string; // 例: "/posts" や "/category/ai"
}) {
  if (totalPages <= 1) return null;

  const pageHref = (page: number) => (page === 1 ? basePath : `${basePath}?page=${page}`);

  // 番号リンク（先頭・末尾・現在地±1、間は省略記号）。
  // 前へ/次へだけだと古い記事まで十数クリックかかるため、直接跳べるようにする。
  const windowPages = Array.from(
    new Set(
      [1, currentPage - 1, currentPage, currentPage + 1, totalPages].filter(
        (p) => p >= 1 && p <= totalPages
      )
    )
  ).sort((a, b) => a - b);

  const btn =
    "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-card border border-line px-3 font-mono text-sm text-ink-soft";

  return (
    <nav
      aria-label="ページネーション"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <Link
        href={pageHref(Math.max(1, currentPage - 1))}
        aria-disabled={currentPage === 1}
        className={clsx(
          btn,
          currentPage === 1
            ? "pointer-events-none opacity-40"
            : "hover:border-stamp hover:text-stamp"
        )}
      >
        ← 前へ
      </Link>
      {windowPages.map((page, i) => (
        <span key={page} className="flex items-center gap-2">
          {i > 0 && windowPages[i - 1] < page - 1 && (
            <span className="font-mono text-sm text-ink-soft">…</span>
          )}
          <Link
            href={pageHref(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={clsx(
              btn,
              page === currentPage
                ? "border-stamp bg-stamp/10 font-semibold text-stamp"
                : "hover:border-stamp hover:text-stamp"
            )}
          >
            {page}
          </Link>
        </span>
      ))}
      <Link
        href={pageHref(Math.min(totalPages, currentPage + 1))}
        aria-disabled={currentPage === totalPages}
        className={clsx(
          btn,
          currentPage === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:border-stamp hover:text-stamp"
        )}
      >
        次へ →
      </Link>
    </nav>
  );
}
