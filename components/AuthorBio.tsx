import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

// 記事末尾に共通で表示する「この記事を書いた人」。
// 既知事実（年代・分野・DiffFlow開発・ショート動画制作）のみで実在感を出し、
// 体験や実績の捏造はしない。文面の正本は siteConfig.author.profile。
export default function AuthorBio() {
  return (
    <div className="not-prose catalog-card mt-12 flex items-start gap-4 p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss-light font-display text-lg text-moss">
        N
      </div>
      <div>
        <p className="font-display text-sm text-ink">
          この記事を書いた人：{siteConfig.author.name}
        </p>
        <p className="nx-text-sm mt-1.5 font-body leading-relaxed text-ink-soft">
          {siteConfig.author.profile}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-body text-sm">
          <Link href="/about" className="text-stamp hover:underline">
            運営者について・編集方針 →
          </Link>
          <a
            href={siteConfig.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stamp hover:underline"
          >
            X（{siteConfig.twitterHandle}）→
          </a>
        </p>
      </div>
    </div>
  );
}
