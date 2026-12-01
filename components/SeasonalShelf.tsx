"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { seasonalShelves } from "@/lib/seasonal";

// 季節の特集棚。月はアクセス時点（JST）で決めるので、置きっぱなしでも切り替わる。
export default function SeasonalShelf() {
  const [month, setMonth] = useState<number | null>(null);

  useEffect(() => {
    const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    setMonth(jst.getUTCMonth());
  }, []);

  if (month === null) return null;
  const shelf = seasonalShelves[month];

  return (
    <section className="catalog-card p-6 sm:p-8" aria-label="季節の特集棚">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="index-tab">{month + 1}月の棚</span>
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
          Seasonal Shelf
        </span>
      </div>
      <h2 className="mt-3 font-display text-2xl text-ink">{shelf.title}</h2>
      <p className="mt-2 font-body text-sm text-ink-soft">{shelf.description}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {shelf.items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center justify-between gap-3 rounded-card border border-line px-4 py-3 font-body text-sm text-ink transition-colors hover:border-stamp hover:text-stamp"
            >
              {item.label}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
