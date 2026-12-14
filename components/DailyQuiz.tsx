"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Quiz {
  q: string;
  choices: string[];
  answer: number;
  note: string;
  slug: string;
}

// 記事の内容から作った「今日の1問」。答えの根拠はすべて各記事に書いてある事実。
const QUIZZES: Quiz[] = [
  { q: "生ゴミの臭いを消すBOS防臭袋、1枚あたりいくらくらい？", choices: ["約5円", "約14円", "約50円"], answer: 1, note: "90枚入り1,266円で、1枚あたり約14円です。", slug: "bos-deodorizing-bag-guide" },
  { q: "ドアの「バタン」音を消す戸当たりクッション、8個入りでいくら？", choices: ["290円", "980円", "1,980円"], answer: 0, note: "和気産業のソフトクッションは8個入り290円、1個約36円です。", slug: "door-cushion-guide" },
  { q: "野菜の鮮度を保つ愛菜果、1枚あたりいくら？", choices: ["約10円", "約33円", "約100円"], answer: 1, note: "Mサイズ6枚入り198円で、1枚あたり33円です。", slug: "vegetable-freshness-bag-guide" },
  { q: "布団がずれるのを止めるクリップ、8個でいくら？", choices: ["360円", "1,200円", "2,980円"], answer: 0, note: "plusnaoの布団クリップは8個360円です。", slug: "futon-clip-guide" },
  { q: "結ばない靴ひも「キャタピー」の公式価格は？", choices: ["480円", "980円", "1,980円"], answer: 1, note: "公式価格は税込980円です。", slug: "no-tie-shoelaces-guide" },
  { q: "流せるトイレブラシの本体セット、いくらくらい？", choices: ["756円", "1,980円", "3,980円"], answer: 0, note: "本体セットは756円ほどで始められます。", slug: "flushable-toilet-brush-guide" },
  { q: "窓の結露を吸うテープ、いくらで買える？", choices: ["198円", "518円", "1,480円"], answer: 1, note: "ニトムズの結露吸水テープは518円です。", slug: "window-condensation-tape-guide" },
  { q: "換気扇の油汚れを予防するフィルター、いくら？", choices: ["528円", "1,280円", "2,480円"], answer: 0, note: "528円のフィルターで掃除の手間を減らせます。", slug: "range-hood-filter-guide" },
  { q: "首にかける集音器KHB-102、いくらから？", choices: ["1,980円", "3,890円", "9,800円"], answer: 1, note: "ケンコーのKHB-102は3,890円からです。", slug: "neckband-sound-collector-guide" },
  { q: "資格講座の受け放題「オンスク.JP」、スタンダードは月いくら？", choices: ["月980円", "月1,628円", "月4,980円"], answer: 1, note: "月1,628円（税込）で70講座以上が受け放題です。", slug: "onsuku-ukehodai-guide" },
  { q: "電気毛布を自動で切るスマートプラグ、いくらから？", choices: ["980円", "1,980円", "4,980円"], answer: 1, note: "SwitchBotプラグミニは1,980円からです。", slug: "switchbot-smart-plug-review" },
  { q: "テレビのリモコンをなくしたとき用の代替リモコン、楽天でいくらから？", choices: ["865円", "1,980円", "3,480円"], answer: 0, note: "ELPAの代替リモコンは865円からです。", slug: "tv-remote-lost-guide" },
];

const KEY = "nx_quiz";

interface Record_ {
  date: string;
  correct: boolean;
  streak: number;
}

// 今日の1問クイズ：日付で問題が決まるので、毎日来る理由になる。連続正解はブラウザに記録。
export default function DailyQuiz() {
  const [picked, setPicked] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  const today = new Date();
  const dayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  const dayNumber = Math.floor(today.getTime() / 86400000);
  const quiz = QUIZZES[dayNumber % QUIZZES.length];

  useEffect(() => {
    try {
      const rec: Record_ | null = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (rec) {
        setStreak(rec.streak);
        if (rec.date === dayKey) setPicked(rec.correct ? quiz.answer : -1);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const answer = (i: number) => {
    if (picked !== null) return;
    const correct = i === quiz.answer;
    setPicked(i);
    try {
      const prev: Record_ | null = JSON.parse(localStorage.getItem(KEY) ?? "null");
      const yesterday = new Date(today.getTime() - 86400000);
      const yKey = `${yesterday.getFullYear()}-${yesterday.getMonth() + 1}-${yesterday.getDate()}`;
      const nextStreak = correct ? (prev?.date === yKey ? prev.streak + 1 : 1) : 0;
      setStreak(nextStreak);
      localStorage.setItem(KEY, JSON.stringify({ date: dayKey, correct, streak: nextStreak }));
    } catch {}
  };

  return (
    <section className="catalog-card flex h-full flex-col p-6" aria-label="今日の1問">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-ink">今日の1問</h2>
        <span className="index-tab">Daily Quiz</span>
      </div>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink">{quiz.q}</p>
      <div className="mt-4 flex flex-col gap-2">
        {quiz.choices.map((c, i) => {
          const isAnswer = i === quiz.answer;
          const isPicked = picked === i;
          const cls =
            picked === null
              ? "border-line bg-paper text-ink hover:border-stamp hover:text-stamp"
              : isAnswer
                ? "border-stamp bg-stamp/10 text-stamp"
                : isPicked
                  ? "border-line bg-paper text-ink-soft line-through"
                  : "border-line bg-paper text-ink-soft";
          return (
            <button
              key={c}
              type="button"
              onClick={() => answer(i)}
              disabled={picked !== null}
              className={`rounded-card border px-4 py-2.5 text-left font-body text-sm transition-colors ${cls}`}
            >
              {c}
              {picked !== null && isAnswer ? " ✓" : ""}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 font-body text-sm leading-relaxed text-ink-soft">
          <p>{picked === quiz.answer ? "正解です。" : "惜しい。"} {quiz.note}</p>
          <p className="mt-2">
            <Link href={`/posts/${quiz.slug}`} className="text-stamp hover:underline">
              くわしくは記事で →
            </Link>
          </p>
          {streak > 1 && <p className="mt-2 font-mono text-[11px]">連続正解 {streak}日</p>}
        </div>
      )}
    </section>
  );
}
