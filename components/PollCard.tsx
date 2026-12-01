"use client";

import { useEffect, useState } from "react";
import { polls, type Poll } from "@/lib/polls";

// 投票（どっち派？）。集計は持たないので、結果はXでみんなに聞く形。
// pollId を渡すとその投票、なければ日替わりで1つ出す。
export default function PollCard({ pollId }: { pollId?: string }) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [choice, setChoice] = useState<number | null>(null);

  useEffect(() => {
    const p = pollId ? polls.find((x) => x.id === pollId) ?? polls[0] : (() => {
      const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
      const days = Math.floor(
        Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate()) / 86400000,
      );
      return polls[days % polls.length];
    })();
    setPoll(p);
    try {
      const saved = localStorage.getItem(`nx_poll_${p.id}`);
      if (saved !== null) setChoice(Number(saved));
    } catch {
      // 読めない場合は未回答として扱う
    }
  }, [pollId]);

  if (!poll) return null;

  const vote = (i: number) => {
    setChoice(i);
    try {
      localStorage.setItem(`nx_poll_${poll.id}`, String(i));
    } catch {
      // 保存できない環境でも表示は切り替える
    }
  };

  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${poll.shareText} 私は「${choice !== null ? poll.options[choice] : ""}」派でした。`,
  )}&url=${encodeURIComponent("https://nexiary-phi.vercel.app/")}`;

  return (
    <section className="catalog-card p-6" aria-label="投票">
      <div className="flex items-center justify-between">
        <span className="index-tab">どっち派？</span>
        <span className="font-mono text-[11px] text-ink-soft/70">Poll</span>
      </div>
      <h3 className="mt-3 font-display text-lg text-ink">{poll.question}</h3>
      <div className="mt-4 grid gap-2">
        {poll.options.map((opt, i) => {
          const mine = choice === i;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => vote(i)}
              aria-pressed={mine}
              className={`rounded-card border px-4 py-2.5 text-left font-body text-sm transition-colors ${
                mine
                  ? "border-stamp bg-stamp/5 font-semibold text-stamp"
                  : "border-line text-ink hover:border-stamp/60"
              }`}
            >
              {opt}
              {mine && <span className="ml-2 font-mono text-[11px]">← あなたの回答</span>}
            </button>
          );
        })}
      </div>
      {choice !== null && (
        <p className="mt-4 font-body text-xs leading-relaxed text-ink-soft">
          みんなはどっちが多いんでしょう。
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-stamp underline-offset-2 hover:underline"
          >
            Xで聞いてみる →
          </a>
        </p>
      )}
    </section>
  );
}
