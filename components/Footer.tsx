import Link from "next/link";
import Container from "./Container";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/diagnosis", label: "困りごと診断" },
  { href: "/shelf", label: "わたしの本棚" },
  { href: "/guides", label: "困りごと別ガイド" },
  { href: "/category", label: "カテゴリ" },
  { href: "/site-map", label: "サイトマップ" },
  { href: "/en", label: "English" },
  { href: "/log", label: "館内日誌" },
  { href: "/contact", label: "お問い合わせ" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
  { href: "/terms", label: "利用規約" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <Container className="grid gap-8 py-12 sm:grid-cols-2">
        <div>
          <p className="font-display text-xl">{siteConfig.name}</p>
          <p className="mt-2 max-w-sm font-body text-sm text-paper/70">
            {siteConfig.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
            {footerLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-sm text-paper/70 transition-colors hover:text-paper"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="mt-4 max-w-sm font-body text-xs text-paper/60 sm:text-right">
            Amazonのアソシエイトとして、{siteConfig.name}は適格販売により収入を得ています。
          </p>
          <p className="mt-2 font-mono text-xs text-paper/50">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="https://blogmura.com/profiles/11220585?p_cid=11220585"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block opacity-60 transition-opacity hover:opacity-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://blogparts.blogmura.com/parts_image/user/pv11220585.gif"
              alt="PVアクセスランキング にほんブログ村"
              width={160}
              height={87}
              className="h-auto w-24"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
